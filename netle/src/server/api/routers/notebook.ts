import { TRPCError } from "@trpc/server";
import { z } from "zod";

import { createTRPCRouter, protectedProcedure } from "~/server/api/trpc";
import { shuffle } from "~/lib/utils";

export const notebookRouter = createTRPCRouter({
  list: protectedProcedure
    .input(
      z.object({
        status: z.enum(["open", "done", "all"]).default("open"),
        subjectSlug: z.string().optional(),
      }),
    )
    .query(async ({ ctx, input }) => {
      const userId = ctx.session.user.id;
      const where = {
        userId,
        ...(input.status === "open" ? { reviewedAt: null } : {}),
        ...(input.status === "done" ? { reviewedAt: { not: null } } : {}),
        ...(input.subjectSlug
          ? { question: { topic: { subject: { slug: input.subjectSlug } } } }
          : {}),
      };

      const [entries, all] = await Promise.all([
        ctx.db.notebookEntry.findMany({
          where,
          orderBy: [{ reviewedAt: "asc" }, { createdAt: "desc" }],
          take: 200,
          include: {
            question: {
              include: {
                passage: { select: { body: true } },
                topic: {
                  select: {
                    name: true,
                    slug: true,
                    subject: { select: { name: true, slug: true, color: true } },
                  },
                },
              },
            },
          },
        }),
        // Ders filtresi ve sayaçlar için tüm kayıtlar (hafif)
        ctx.db.notebookEntry.findMany({
          where: { userId },
          select: {
            reviewedAt: true,
            question: {
              select: { topic: { select: { subject: { select: { slug: true, name: true, color: true } } } } },
            },
          },
        }),
      ]);

      const subjects = new Map<string, { slug: string; name: string; color: string; open: number; done: number }>();
      for (const e of all) {
        const s = e.question.topic.subject;
        const row = subjects.get(s.slug) ?? { ...s, open: 0, done: 0 };
        if (e.reviewedAt) row.done++;
        else row.open++;
        subjects.set(s.slug, row);
      }

      return {
        counts: {
          open: all.filter((e) => !e.reviewedAt).length,
          done: all.filter((e) => e.reviewedAt).length,
        },
        subjects: [...subjects.values()].sort((a, b) => b.open - a.open),
        entries: entries.map((e) => {
          const q = e.question;
          const distractors = JSON.parse(q.distractors) as string[];
          return {
            id: e.id,
            questionId: q.id,
            createdAt: e.createdAt,
            reviewedAt: e.reviewedAt,
            reviewMethod: e.reviewMethod,
            note: e.note,
            selectedIndex: e.selectedIndex,
            code: q.code,
            passage: q.passage?.body ?? null,
            stem: q.stem,
            options: JSON.parse(q.options) as string[],
            correctIndex: q.correctIndex,
            solution: q.solution,
            feedback:
              e.selectedIndex !== null ? distractors[e.selectedIndex]?.trim() || null : null,
            topicName: q.topic.name,
            topicSlug: q.topic.slug,
            subjectName: q.topic.subject.name,
            subjectSlug: q.topic.subject.slug,
            color: q.topic.subject.color,
          };
        }),
      };
    }),

  toggle: protectedProcedure
    .input(z.object({ id: z.string(), done: z.boolean() }))
    .mutation(async ({ ctx, input }) => {
      await ctx.db.notebookEntry.updateMany({
        where: { id: input.id, userId: ctx.session.user.id },
        data: input.done
          ? { reviewedAt: new Date(), reviewMethod: "manual" }
          : { reviewedAt: null, reviewMethod: null },
      });
      return { ok: true };
    }),

  setNote: protectedProcedure
    .input(z.object({ id: z.string(), note: z.string().max(1000) }))
    .mutation(async ({ ctx, input }) => {
      await ctx.db.notebookEntry.updateMany({
        where: { id: input.id, userId: ctx.session.user.id },
        data: { note: input.note.trim() || null },
      });
      return { ok: true };
    }),

  remove: protectedProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      await ctx.db.notebookEntry.deleteMany({
        where: { id: input.id, userId: ctx.session.user.id },
      });
      return { ok: true };
    }),

  /** Defterdeki (tiklenmemiş) sorulardan tekrar testi. Bu sorular bilerek tekrar gösterilir. */
  retry: protectedProcedure
    .input(
      z.object({
        count: z.number().int().min(3).max(40),
        subjectSlug: z.string().optional(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const entries = await ctx.db.notebookEntry.findMany({
        where: {
          userId: ctx.session.user.id,
          reviewedAt: null,
          question: {
            disabled: false,
            ...(input.subjectSlug ? { topic: { subject: { slug: input.subjectSlug } } } : {}),
          },
        },
        select: { questionId: true },
      });
      if (entries.length === 0) {
        throw new TRPCError({
          code: "PRECONDITION_FAILED",
          message: "Defterinde tekrar edilecek soru yok.",
        });
      }
      const ids = shuffle(entries.map((e) => e.questionId)).slice(0, input.count);
      const test = await ctx.db.test.create({
        data: {
          userId: ctx.session.user.id,
          title: "Yanlış defteri tekrarı",
          mode: "notebook",
          items: { create: ids.map((questionId, order) => ({ questionId, order })) },
        },
      });
      return { testId: test.id, questionCount: ids.length, generated: 0, reused: 0 };
    }),
});
