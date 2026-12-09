import { TRPCError } from "@trpc/server";
import { z } from "zod";

import { createTRPCRouter, protectedProcedure } from "~/server/api/trpc";
import { getTopicStats, isWeak } from "~/server/services/stats";
import { percent } from "~/lib/utils";

export const contentRouter = createTRPCRouter({
  subjects: protectedProcedure.query(async ({ ctx }) => {
    const [subjects, stats] = await Promise.all([
      ctx.db.subject.findMany({
        orderBy: { order: "asc" },
        include: { topics: { select: { id: true } } },
      }),
      getTopicStats(ctx.session.user.id),
    ]);

    return subjects.map((s) => {
      let solved = 0;
      let correct = 0;
      let touched = 0;
      for (const t of s.topics) {
        const st = stats.get(t.id);
        if (!st) continue;
        touched++;
        solved += st.total;
        correct += st.correct;
      }
      return {
        id: s.id,
        slug: s.slug,
        name: s.name,
        exam: s.exam,
        color: s.color,
        topicCount: s.topics.length,
        touched,
        solved,
        accuracy: percent(correct, solved),
      };
    });
  }),

  subject: protectedProcedure
    .input(z.object({ slug: z.string() }))
    .query(async ({ ctx, input }) => {
      const subject = await ctx.db.subject.findUnique({
        where: { slug: input.slug },
        include: {
          topics: {
            orderBy: { order: "asc" },
            select: {
              id: true,
              slug: true,
              name: true,
              order: true,
              _count: {
                select: { questions: { where: { verified: true, disabled: false } } },
              },
            },
          },
        },
      });
      if (!subject) throw new TRPCError({ code: "NOT_FOUND" });

      // Anlatım metnini çekmeden hangi konularda anlatım olduğunu öğren
      const [stats, withLesson] = await Promise.all([
        getTopicStats(ctx.session.user.id),
        ctx.db.topic.findMany({ where: { subjectId: subject.id, lesson: { not: null } }, select: { id: true } }),
      ]);
      const lessonIds = new Set(withLesson.map((t) => t.id));
      return {
        id: subject.id,
        slug: subject.slug,
        name: subject.name,
        exam: subject.exam,
        color: subject.color,
        topics: subject.topics.map((t) => {
          const st = stats.get(t.id);
          return {
            id: t.id,
            slug: t.slug,
            name: t.name,
            order: t.order,
            hasLesson: lessonIds.has(t.id),
            poolSize: t._count.questions,
            solved: st?.total ?? 0,
            accuracy: st ? percent(st.correct, st.total) : null,
            weak: isWeak(st),
          };
        }),
      };
    }),

  topic: protectedProcedure
    .input(z.object({ subjectSlug: z.string(), topicSlug: z.string() }))
    .query(async ({ ctx, input }) => {
      const subject = await ctx.db.subject.findUnique({
        where: { slug: input.subjectSlug },
        include: {
          topics: {
            orderBy: { order: "asc" },
            select: { id: true, slug: true, name: true },
          },
        },
      });
      if (!subject) throw new TRPCError({ code: "NOT_FOUND" });

      const topic = await ctx.db.topic.findUnique({
        where: {
          subjectId_slug: { subjectId: subject.id, slug: input.topicSlug },
        },
      });
      if (!topic) throw new TRPCError({ code: "NOT_FOUND" });

      const idx = subject.topics.findIndex((t) => t.id === topic.id);
      const stats = await getTopicStats(ctx.session.user.id);
      const st = stats.get(topic.id);

      return {
        id: topic.id,
        slug: topic.slug,
        name: topic.name,
        lesson: topic.lesson,
        lessonDraft: topic.lessonDraft,
        outcomes: topic.outcomes
          .split("\n")
          .map((o) => o.trim())
          .filter(Boolean),
        subject: {
          slug: subject.slug,
          name: subject.name,
          exam: subject.exam,
          color: subject.color,
        },
        stat: st
          ? {
              total: st.total,
              correct: st.correct,
              wrong: st.wrong,
              blank: st.blank,
              accuracy: percent(st.correct, st.total),
              weak: isWeak(st),
            }
          : null,
        prev: subject.topics[idx - 1] ?? null,
        next: subject.topics[idx + 1] ?? null,
      };
    }),
});
