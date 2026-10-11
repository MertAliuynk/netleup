import { TRPCError } from "@trpc/server";
import { z } from "zod";

import { createTRPCRouter, protectedProcedure } from "~/server/api/trpc";
import { itemInclude, serializeItem } from "~/server/api/serialize";
import {
  buildExam,
  examDeadline,
  finishExam,
  isExpired,
  poolSizes,
} from "~/server/services/exams";
import { AYT_BY_FIELD, EXAMS, examQuestionCount, getExam } from "~/lib/exams";
import { calcNet } from "~/lib/utils";

export const examRouter = createTRPCRouter({
  /** Bütün deneme türleri ve havuzda yeterli soru olup olmadığı. */
  catalog: protectedProcedure.query(async ({ ctx }) => {
    const subjects = [
      ...new Set(EXAMS.flatMap((e) => e.sections.flatMap((s) => s.parts.map((p) => p.subject)))),
    ];
    const [pools, user, active] = await Promise.all([
      poolSizes(subjects),
      ctx.db.user.findUniqueOrThrow({ where: { id: ctx.session.user.id } }),
      ctx.db.test.findFirst({
        where: { userId: ctx.session.user.id, kind: "exam", status: "active" },
        orderBy: { createdAt: "desc" },
      }),
    ]);

    // Aynı ders bir denemede iki bölümde geçebilir (AYT Tarih gibi); ihtiyaçları topla.
    const exams = EXAMS.map((e) => {
      const need = new Map<string, number>();
      for (const s of e.sections) for (const p of s.parts) need.set(p.subject, (need.get(p.subject) ?? 0) + p.count);
      const parts = [...need.entries()].map(([slug, n]) => ({
        subject: slug,
        name: pools.get(slug)?.name ?? slug,
        need: n,
        available: pools.get(slug)?.available ?? 0,
      }));
      return {
        id: e.id,
        name: e.name,
        short: e.short,
        description: e.description,
        durationMin: e.durationMin,
        kind: e.kind,
        questionCount: examQuestionCount(e),
        sections: e.sections.map((s) => ({
          name: s.name,
          count: s.parts.reduce((a, p) => a + p.count, 0),
        })),
        parts,
        ready: parts.every((p) => p.available >= p.need),
      };
    });

    return {
      exams,
      recommendedAyt: AYT_BY_FIELD[user.field] ?? null,
      active: active
        ? {
            id: active.id,
            title: active.title,
            deadline: examDeadline(active),
            expired: isExpired(active),
          }
        : null,
    };
  }),

  start: protectedProcedure
    .input(z.object({ examId: z.string() }))
    .mutation(async ({ ctx, input }) => {
      const exam = getExam(input.examId);
      if (!exam) throw new TRPCError({ code: "NOT_FOUND" });

      // Yarım kalmış bir deneme varsa önce o bitirilmeli (süresi dolduysa otomatik bitir).
      const active = await ctx.db.test.findFirst({
        where: { userId: ctx.session.user.id, kind: "exam", status: "active" },
      });
      if (active) {
        if (isExpired(active)) await finishExam(active.id);
        else
          throw new TRPCError({
            code: "CONFLICT",
            message: "Devam eden bir denemen var. Önce onu bitir.",
          });
      }

      const testId = await buildExam(ctx.session.user.id, exam);
      return { testId };
    }),

  get: protectedProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      let test = await ctx.db.test.findFirst({
        where: { id: input.id, userId: ctx.session.user.id, kind: "exam" },
        include: { items: { orderBy: { order: "asc" }, include: itemInclude } },
      });
      if (!test) throw new TRPCError({ code: "NOT_FOUND" });

      if (test.status === "active" && isExpired(test)) {
        await finishExam(test.id);
        test = { ...test, status: "finished" };
      }

      const opts = { finished: test.status === "finished", kind: "exam" };
      const items = test.items.map((i) => serializeItem(i, opts));
      const sections: Array<{ name: string; start: number; count: number }> = [];
      items.forEach((it, idx) => {
        const last = sections[sections.length - 1];
        if (last?.name === it.section) last.count++;
        else sections.push({ name: it.section ?? "", start: idx, count: 1 });
      });

      return {
        id: test.id,
        title: test.title,
        status: test.status,
        examType: test.examType,
        deadline: examDeadline(test),
        serverNow: new Date(),
        sections,
        items,
      };
    }),

  /** Denemede cevap değiştirilebilir; doğru/yanlış bilgisi geri dönmez. */
  answer: protectedProcedure
    .input(
      z.object({
        itemId: z.string(),
        selectedIndex: z.number().int().min(0).max(4).nullable(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const item = await ctx.db.testQuestion.findFirst({
        where: { id: input.itemId, test: { userId: ctx.session.user.id, kind: "exam" } },
        include: {
          question: { select: { correctIndex: true } },
          test: { select: { id: true, status: true, createdAt: true, durationSec: true } },
        },
      });
      if (!item) throw new TRPCError({ code: "NOT_FOUND" });
      if (item.test.status !== "active") {
        throw new TRPCError({ code: "PRECONDITION_FAILED", message: "Deneme bitti." });
      }
      if (isExpired(item.test)) {
        await finishExam(item.test.id);
        throw new TRPCError({ code: "PRECONDITION_FAILED", message: "Süre doldu." });
      }

      const cleared = input.selectedIndex === null;
      await ctx.db.testQuestion.update({
        where: { id: item.id },
        data: {
          selectedIndex: input.selectedIndex,
          isCorrect: cleared ? null : input.selectedIndex === item.question.correctIndex,
          answeredAt: cleared ? null : new Date(),
        },
      });
      return { id: item.id, selectedIndex: input.selectedIndex };
    }),

  flag: protectedProcedure
    .input(z.object({ itemId: z.string(), flagged: z.boolean() }))
    .mutation(async ({ ctx, input }) => {
      const res = await ctx.db.testQuestion.updateMany({
        where: {
          id: input.itemId,
          test: { userId: ctx.session.user.id, kind: "exam", status: "active" },
        },
        data: { flagged: input.flagged },
      });
      return { ok: res.count > 0 };
    }),

  finish: protectedProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      const test = await ctx.db.test.findFirst({
        where: { id: input.id, userId: ctx.session.user.id, kind: "exam" },
      });
      if (!test) throw new TRPCError({ code: "NOT_FOUND" });
      await finishExam(test.id);
      return { id: test.id };
    }),

  /** Bitmiş denemeler: bölüm netleri ve toplam net (gelişim grafiği için). */
  history: protectedProcedure.query(async ({ ctx }) => {
    const tests = await ctx.db.test.findMany({
      where: { userId: ctx.session.user.id, kind: "exam", status: "finished" },
      orderBy: { createdAt: "asc" },
      take: 100,
      include: {
        items: { select: { section: true, isCorrect: true, selectedIndex: true } },
      },
    });
    return tests.map((t) => {
      const sections = new Map<string, { correct: number; wrong: number; total: number }>();
      for (const i of t.items) {
        const key = i.section ?? "";
        const s = sections.get(key) ?? { correct: 0, wrong: 0, total: 0 };
        s.total++;
        if (i.isCorrect) s.correct++;
        else if (i.selectedIndex !== null) s.wrong++;
        sections.set(key, s);
      }
      const correct = t.items.filter((i) => i.isCorrect).length;
      const wrong = t.items.filter((i) => !i.isCorrect && i.selectedIndex !== null).length;
      return {
        id: t.id,
        title: t.title,
        examType: t.examType,
        createdAt: t.createdAt,
        total: t.items.length,
        correct,
        wrong,
        net: calcNet(correct, wrong),
        sections: [...sections.entries()].map(([name, s]) => ({
          name,
          total: s.total,
          net: calcNet(s.correct, s.wrong),
        })),
      };
    });
  }),
});
