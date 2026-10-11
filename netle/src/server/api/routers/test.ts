import { TRPCError } from "@trpc/server";
import { z } from "zod";

import { createTRPCRouter, protectedProcedure } from "~/server/api/trpc";
import { buildTest } from "~/server/services/tests";
import { getWeakTopics, startOfToday } from "~/server/services/stats";
import { aiEnabled } from "~/server/ai/questions";
import { calcNet, percent } from "~/lib/utils";
import type { db as dbType } from "~/server/db";
import { itemInclude, serializeItem } from "~/server/api/serialize";
import { markRetried, recordMistakes } from "~/server/services/notebook";
import { finishExam } from "~/server/services/exams";

const DAILY_TEST_LIMIT = 40;

const difficultySchema = z.union([z.literal(1), z.literal(2), z.literal(3)]);

async function assertDailyLimit(db: typeof dbType, userId: string) {
  const today = await db.test.count({
    where: { userId, createdAt: { gte: startOfToday() } },
  });
  if (today >= DAILY_TEST_LIMIT) {
    throw new TRPCError({
      code: "TOO_MANY_REQUESTS",
      message: `Bugün için test oluşturma sınırına (${DAILY_TEST_LIMIT}) ulaştın. Yarın devam edebilirsin.`,
    });
  }
}

function noQuestionsError() {
  return new TRPCError({
    code: "PRECONDITION_FAILED",
    message: aiEnabled()
      ? "Şu an bu konular için soru hazırlanamadı. Biraz sonra tekrar dene."
      : "Bu konular için havuzda henüz soru yok. Soru üretimi için ANTHROPIC_API_KEY ayarlanmalı.",
  });
}

async function makeTitle(db: typeof dbType, topicIds: string[]) {
  const topics = await db.topic.findMany({
    where: { id: { in: topicIds } },
    include: { subject: { select: { name: true } } },
  });
  if (topics.length === 1) return topics[0]!.name;
  const subjects = [...new Set(topics.map((t) => t.subject.name))];
  if (subjects.length === 1) return `${subjects[0]} · ${topics.length} konu`;
  return `Karma test · ${topics.length} konu`;
}


export const testRouter = createTRPCRouter({
  create: protectedProcedure
    .input(
      z.object({
        topicIds: z.array(z.string()).min(1).max(40),
        count: z.number().int().min(3).max(40),
        difficulty: difficultySchema.optional(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      await assertDailyLimit(ctx.db, ctx.session.user.id);
      const result = await buildTest({
        userId: ctx.session.user.id,
        topicIds: input.topicIds,
        count: input.count,
        difficulty: input.difficulty,
        mode: input.topicIds.length === 1 ? "topic" : "custom",
        title: await makeTitle(ctx.db, input.topicIds),
      });
      if (!result) throw noQuestionsError();
      return result;
    }),

  createWeak: protectedProcedure
    .input(z.object({ count: z.number().int().min(5).max(40) }))
    .mutation(async ({ ctx, input }) => {
      await assertDailyLimit(ctx.db, ctx.session.user.id);
      const weak = await getWeakTopics(ctx.session.user.id, 5);
      if (weak.length === 0) {
        throw new TRPCError({
          code: "PRECONDITION_FAILED",
          message:
            "Henüz eksik konu tespit edilmedi. Birkaç test çözdükten sonra tekrar dene.",
        });
      }
      const result = await buildTest({
        userId: ctx.session.user.id,
        topicIds: weak.map((w) => w.topicId),
        count: input.count,
        mode: "weak",
        title: "Eksik konular testi",
      });
      if (!result) throw noQuestionsError();
      return result;
    }),

  createFromMistakes: protectedProcedure
    .input(z.object({ testId: z.string() }))
    .mutation(async ({ ctx, input }) => {
      await assertDailyLimit(ctx.db, ctx.session.user.id);
      const wrong = await ctx.db.testQuestion.findMany({
        where: {
          testId: input.testId,
          test: { userId: ctx.session.user.id },
          OR: [{ isCorrect: false }, { selectedIndex: null }],
        },
        select: { question: { select: { topicId: true } } },
      });
      const topicIds = [...new Set(wrong.map((w) => w.question.topicId))];
      if (topicIds.length === 0) {
        throw new TRPCError({
          code: "PRECONDITION_FAILED",
          message: "Bu testte yanlışın yok, tebrikler!",
        });
      }
      const result = await buildTest({
        userId: ctx.session.user.id,
        topicIds,
        count: Math.min(40, Math.max(5, wrong.length * 2)),
        mode: "weak",
        title: "Yanlışlarımın tekrarı",
      });
      if (!result) throw noQuestionsError();
      return result;
    }),

  get: protectedProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      const test = await ctx.db.test.findFirst({
        where: { id: input.id, userId: ctx.session.user.id },
        include: { items: { orderBy: { order: "asc" }, include: itemInclude } },
      });
      if (!test) throw new TRPCError({ code: "NOT_FOUND" });
      const opts = { finished: test.status === "finished", kind: test.kind };
      return {
        id: test.id,
        title: test.title,
        status: test.status,
        kind: test.kind,
        createdAt: test.createdAt,
        items: test.items.map((i) => serializeItem(i, opts)),
      };
    }),

  answer: protectedProcedure
    .input(
      z.object({
        itemId: z.string(),
        selectedIndex: z.number().int().min(0).max(4).nullable(),
        timeSpentSec: z.number().int().min(0).max(36000).optional(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const item = await ctx.db.testQuestion.findFirst({
        where: { id: input.itemId, test: { userId: ctx.session.user.id } },
        include: { ...itemInclude, test: { select: { status: true, kind: true } } },
      });
      if (!item) throw new TRPCError({ code: "NOT_FOUND" });
      // Deneme cevapları ayrı uçtan alınır; buradan cevap anahtarı sızmasın.
      if (item.test.kind !== "practice") throw new TRPCError({ code: "BAD_REQUEST" });

      if (item.answeredAt || item.test.status === "finished") {
        return serializeItem(item, { finished: item.test.status === "finished", kind: "practice" });
      }

      const isCorrect =
        input.selectedIndex === null
          ? false
          : input.selectedIndex === item.question.correctIndex;
      const updated = await ctx.db.testQuestion.update({
        where: { id: item.id },
        data: {
          selectedIndex: input.selectedIndex,
          isCorrect,
          answeredAt: new Date(),
          timeSpentSec: input.timeSpentSec,
        },
        include: itemInclude,
      });

      const userId = ctx.session.user.id;
      if (isCorrect) await markRetried(userId, item.questionId);
      else await recordMistakes(userId, [{ questionId: item.questionId, selectedIndex: input.selectedIndex }]);

      return serializeItem(updated, { finished: false, kind: "practice" });
    }),

  finish: protectedProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      const test = await ctx.db.test.findFirst({
        where: { id: input.id, userId: ctx.session.user.id },
      });
      if (!test) throw new TRPCError({ code: "NOT_FOUND" });
      if (test.kind === "exam") {
        await finishExam(test.id);
      } else if (test.status !== "finished") {
        await ctx.db.test.update({
          where: { id: test.id },
          data: { status: "finished", finishedAt: new Date() },
        });
      }
      return { id: test.id };
    }),

  remove: protectedProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      await ctx.db.test.deleteMany({
        where: { id: input.id, userId: ctx.session.user.id },
      });
      return { ok: true };
    }),

  list: protectedProcedure
    .input(z.object({ limit: z.number().int().min(1).max(100).default(50) }).optional())
    .query(async ({ ctx, input }) => {
      const tests = await ctx.db.test.findMany({
        where: { userId: ctx.session.user.id },
        orderBy: { createdAt: "desc" },
        take: input?.limit ?? 50,
        include: {
          items: { select: { isCorrect: true, selectedIndex: true, answeredAt: true } },
        },
      });
      return tests.map((t) => {
        const correct = t.items.filter((i) => i.isCorrect).length;
        const wrong = t.items.filter(
          (i) => i.answeredAt && i.selectedIndex !== null && !i.isCorrect,
        ).length;
        const total = t.items.length;
        const answered = t.items.filter((i) => i.answeredAt).length;
        return {
          id: t.id,
          title: t.title,
          mode: t.mode,
          kind: t.kind,
          status: t.status,
          createdAt: t.createdAt,
          total,
          answered,
          correct,
          wrong,
          blank: total - correct - wrong,
          net: calcNet(correct, wrong),
        };
      });
    }),

  result: protectedProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      const test = await ctx.db.test.findFirst({
        where: { id: input.id, userId: ctx.session.user.id },
        include: { items: { orderBy: { order: "asc" }, include: itemInclude } },
      });
      if (!test) throw new TRPCError({ code: "NOT_FOUND" });

      const items = test.items.map((i) =>
        serializeItem(i, { finished: test.status === "finished", kind: test.kind }),
      );
      const correct = items.filter((i) => i.isCorrect).length;
      const wrong = items.filter(
        (i) => i.answered && i.selectedIndex !== null && !i.isCorrect,
      ).length;
      const blank = items.length - correct - wrong;

      const byTopic = new Map<
        string,
        { name: string; subjectName: string; total: number; correct: number; wrong: number }
      >();
      for (const i of items) {
        const key = `${i.subjectSlug}/${i.topicSlug}`;
        const t = byTopic.get(key) ?? {
          name: i.topicName,
          subjectName: i.subjectName,
          total: 0,
          correct: 0,
          wrong: 0,
        };
        t.total++;
        if (i.isCorrect) t.correct++;
        else if (i.answered && i.selectedIndex !== null) t.wrong++;
        byTopic.set(key, t);
      }

      const timed = test.items.filter((i) => i.timeSpentSec != null);
      const totalTime = timed.reduce((a, i) => a + (i.timeSpentSec ?? 0), 0);

      // Denemelerde bölüm bazında net
      const sections: Array<{ name: string; total: number; correct: number; wrong: number; blank: number; net: number }> = [];
      for (const i of items) {
        if (!i.section) continue;
        let s = sections.find((x) => x.name === i.section);
        if (!s) {
          s = { name: i.section, total: 0, correct: 0, wrong: 0, blank: 0, net: 0 };
          sections.push(s);
        }
        s.total++;
        if (i.isCorrect) s.correct++;
        else if (i.selectedIndex !== null) s.wrong++;
        else s.blank++;
      }
      for (const s of sections) s.net = calcNet(s.correct, s.wrong);

      return {
        id: test.id,
        title: test.title,
        status: test.status,
        kind: test.kind,
        examType: test.examType,
        durationSec: test.durationSec,
        sections,
        createdAt: test.createdAt,
        finishedAt: test.finishedAt,
        total: items.length,
        correct,
        wrong,
        blank,
        net: calcNet(correct, wrong),
        accuracy: percent(correct, items.length),
        avgTimeSec: timed.length ? Math.round(totalTime / timed.length) : null,
        topics: [...byTopic.entries()].map(([key, t]) => ({
          key,
          ...t,
          accuracy: percent(t.correct, t.total),
        })),
        items,
      };
    }),
});
