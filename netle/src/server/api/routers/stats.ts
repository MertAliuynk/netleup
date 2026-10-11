import { createTRPCRouter, protectedProcedure } from "~/server/api/trpc";
import {
  getActivity,
  getStreak,
  getTopicStats,
  getWeakTopics,
  isWeak,
  startOfToday,
} from "~/server/services/stats";
import { calcNet, percent } from "~/lib/utils";

export const statsRouter = createTRPCRouter({
  dashboard: protectedProcedure.query(async ({ ctx }) => {
    const userId = ctx.session.user.id;
    const [notebookOpen, user, todayRows, streak, activity, weak, stats, recentTests] =
      await Promise.all([
        ctx.db.notebookEntry.count({ where: { userId, reviewedAt: null } }),
        ctx.db.user.findUniqueOrThrow({ where: { id: userId } }),
        ctx.db.testQuestion.findMany({
          where: { test: { userId }, answeredAt: { gte: startOfToday() } },
          select: { isCorrect: true },
        }),
        getStreak(userId),
        getActivity(userId, 7),
        getWeakTopics(userId, 5),
        getTopicStats(userId),
        ctx.db.test.findMany({
          where: { userId },
          orderBy: { createdAt: "desc" },
          take: 5,
          include: {
            items: { select: { isCorrect: true, selectedIndex: true, answeredAt: true } },
          },
        }),
      ]);

    let total = 0;
    let correct = 0;
    for (const s of stats.values()) {
      total += s.total;
      correct += s.correct;
    }

    return {
      name: user.name,
      notebookOpen,
      dailyGoal: user.dailyGoal,
      todaySolved: todayRows.length,
      todayCorrect: todayRows.filter((r) => r.isCorrect).length,
      streak,
      totalSolved: total,
      accuracy: percent(correct, total),
      activity,
      weak: weak.map((w) => ({
        topicId: w.topicId,
        name: w.topic.name,
        slug: w.topic.slug,
        subjectName: w.topic.subject.name,
        subjectSlug: w.topic.subject.slug,
        color: w.topic.subject.color,
        accuracy: Math.round(w.recentAccuracy * 100),
        total: w.total,
      })),
      recentTests: recentTests.map((t) => {
        const c = t.items.filter((i) => i.isCorrect).length;
        const w = t.items.filter(
          (i) => i.answeredAt && i.selectedIndex !== null && !i.isCorrect,
        ).length;
        return {
          id: t.id,
          title: t.title,
          status: t.status,
          createdAt: t.createdAt,
          total: t.items.length,
          answered: t.items.filter((i) => i.answeredAt).length,
          net: calcNet(c, w),
        };
      }),
    };
  }),

  analysis: protectedProcedure.query(async ({ ctx }) => {
    const userId = ctx.session.user.id;
    const [subjects, stats, activity] = await Promise.all([
      ctx.db.subject.findMany({
        orderBy: { order: "asc" },
        include: {
          topics: {
            orderBy: { order: "asc" },
            select: { id: true, name: true, slug: true },
          },
        },
      }),
      getTopicStats(userId),
      getActivity(userId, 30),
    ]);

    let total = 0;
    let correct = 0;
    let wrong = 0;
    for (const s of stats.values()) {
      total += s.total;
      correct += s.correct;
      wrong += s.wrong;
    }

    const subjectRows = subjects
      .map((s) => {
        const topics = s.topics.map((t) => {
          const st = stats.get(t.id);
          return {
            id: t.id,
            name: t.name,
            slug: t.slug,
            total: st?.total ?? 0,
            correct: st?.correct ?? 0,
            wrong: st?.wrong ?? 0,
            accuracy: st ? percent(st.correct, st.total) : null,
            recentAccuracy: st ? Math.round(st.recentAccuracy * 100) : null,
            weak: isWeak(st),
          };
        });
        const sTotal = topics.reduce((a, t) => a + t.total, 0);
        const sCorrect = topics.reduce((a, t) => a + t.correct, 0);
        return {
          id: s.id,
          slug: s.slug,
          name: s.name,
          exam: s.exam,
          color: s.color,
          total: sTotal,
          accuracy: percent(sCorrect, sTotal),
          weakCount: topics.filter((t) => t.weak).length,
          topics,
        };
      })
      .filter((s) => s.total > 0);

    return {
      total,
      correct,
      wrong,
      blank: total - correct - wrong,
      accuracy: percent(correct, total),
      net: calcNet(correct, wrong),
      activity,
      subjects: subjectRows,
    };
  }),
});
