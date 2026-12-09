import { randomInt } from "node:crypto";
import { TRPCError } from "@trpc/server";
import { z } from "zod";

import { createTRPCRouter, protectedProcedure } from "~/server/api/trpc";
import type { db as dbType } from "~/server/db";
import { aiEnabled } from "~/server/ai/questions";
import { fillTopic } from "~/server/services/question-pool";
import { buildTest, distribute } from "~/server/services/tests";
import { dayKey, startOfToday, WEAK_MIN_ANSWERS, WEAK_THRESHOLD } from "~/server/services/stats";
import { calcNet, LETTERS, percent, shuffle } from "~/lib/utils";

type DB = typeof dbType;

// Karışmaması için 0/O, 1/I gibi karakterler yok.
const CODE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

async function uniqueCode(db: DB) {
  for (let attempt = 0; attempt < 10; attempt++) {
    const code = Array.from({ length: 6 }, () => CODE_ALPHABET[randomInt(CODE_ALPHABET.length)]).join("");
    const exists = await db.classroom.findUnique({ where: { code } });
    if (!exists) return code;
  }
  throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
}

async function assertTeacher(db: DB, userId: string) {
  const u = await db.user.findUniqueOrThrow({ where: { id: userId }, select: { role: true } });
  if (u.role !== "teacher") {
    throw new TRPCError({ code: "FORBIDDEN", message: "Bu işlem için öğretmen hesabı gerekli." });
  }
}

async function ownClass(db: DB, userId: string, classroomId: string) {
  const c = await db.classroom.findFirst({ where: { id: classroomId, teacherId: userId } });
  if (!c) throw new TRPCError({ code: "NOT_FOUND" });
  return c;
}

/** Bir grup öğrencinin cevap özetleri (öğrenci ve konu bazında). */
async function answersOf(db: DB, userIds: string[], since?: Date) {
  if (userIds.length === 0) return [];
  return db.testQuestion.findMany({
    where: {
      test: { userId: { in: userIds } },
      answeredAt: since ? { gte: since } : { not: null },
    },
    orderBy: { answeredAt: "desc" },
    select: {
      isCorrect: true,
      answeredAt: true,
      test: { select: { userId: true } },
      question: {
        select: {
          topicId: true,
          topic: { select: { name: true, slug: true, subject: { select: { name: true, slug: true } } } },
        },
      },
    },
  });
}

function summarizeAttempt(items: Array<{ isCorrect: boolean | null; selectedIndex: number | null; answeredAt: Date | null }>) {
  const correct = items.filter((i) => i.isCorrect).length;
  const wrong = items.filter((i) => i.answeredAt && i.selectedIndex !== null && !i.isCorrect).length;
  return {
    total: items.length,
    answered: items.filter((i) => i.answeredAt).length,
    correct,
    wrong,
    blank: items.length - correct - wrong,
    net: calcNet(correct, wrong),
  };
}

export const classroomRouter = createTRPCRouter({
  // ===================== Öğretmen =====================

  create: protectedProcedure
    .input(z.object({ name: z.string().trim().min(2).max(60) }))
    .mutation(async ({ ctx, input }) => {
      await assertTeacher(ctx.db, ctx.session.user.id);
      const c = await ctx.db.classroom.create({
        data: { name: input.name, code: await uniqueCode(ctx.db), teacherId: ctx.session.user.id },
      });
      return { id: c.id };
    }),

  mine: protectedProcedure.query(async ({ ctx }) => {
    await assertTeacher(ctx.db, ctx.session.user.id);
    const classes = await ctx.db.classroom.findMany({
      where: { teacherId: ctx.session.user.id },
      orderBy: [{ archived: "asc" }, { createdAt: "desc" }],
      include: {
        members: { select: { userId: true } },
        assignments: { select: { id: true, dueAt: true } },
      },
    });
    const since = new Date(Date.now() - 7 * 86400000);
    const allMembers = [...new Set(classes.flatMap((c) => c.members.map((m) => m.userId)))];
    const recent = await answersOf(ctx.db, allMembers, since);
    const activeUsers = new Set(recent.map((r) => r.test.userId));

    return classes.map((c) => ({
      id: c.id,
      name: c.name,
      code: c.code,
      archived: c.archived,
      createdAt: c.createdAt,
      memberCount: c.members.length,
      activeThisWeek: c.members.filter((m) => activeUsers.has(m.userId)).length,
      assignmentCount: c.assignments.length,
      openAssignments: c.assignments.filter((a) => !a.dueAt || a.dueAt > new Date()).length,
    }));
  }),

  get: protectedProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      const c = await ownClass(ctx.db, ctx.session.user.id, input.id);
      const [members, assignments] = await Promise.all([
        ctx.db.classMember.findMany({
          where: { classroomId: c.id },
          orderBy: { joinedAt: "asc" },
          include: { user: { select: { id: true, name: true, email: true } } },
        }),
        ctx.db.assignment.findMany({
          where: { classroomId: c.id },
          orderBy: { createdAt: "desc" },
          include: {
            attempts: { select: { userId: true, status: true, items: { select: { isCorrect: true, selectedIndex: true, answeredAt: true } } } },
          },
        }),
      ]);

      const memberIds = members.map((m) => m.userId);
      const answers = await answersOf(ctx.db, memberIds);
      const today = startOfToday();
      const weekAgo = new Date(Date.now() - 7 * 86400000);

      const perUser = new Map<string, { total: number; correct: number; week: number; today: number; last: Date | null; topics: Map<string, number[]> }>();
      for (const id of memberIds) perUser.set(id, { total: 0, correct: 0, week: 0, today: 0, last: null, topics: new Map() });
      for (const a of answers) {
        const u = perUser.get(a.test.userId);
        if (!u) continue;
        u.total++;
        if (a.isCorrect) u.correct++;
        if (a.answeredAt! >= weekAgo) u.week++;
        if (a.answeredAt! >= today) u.today++;
        u.last ??= a.answeredAt;
        const arr = u.topics.get(a.question.topicId) ?? [];
        if (arr.length < 30) arr.push(a.isCorrect ? 1 : 0);
        u.topics.set(a.question.topicId, arr);
      }

      return {
        id: c.id,
        name: c.name,
        code: c.code,
        archived: c.archived,
        createdAt: c.createdAt,
        students: members.map((m) => {
          const u = perUser.get(m.userId)!;
          const weakCount = [...u.topics.values()].filter(
            (arr) => arr.length >= WEAK_MIN_ANSWERS && arr.reduce((a, b) => a + b, 0) / arr.length < WEAK_THRESHOLD,
          ).length;
          return {
            id: m.user.id,
            name: m.user.name,
            email: m.user.email,
            joinedAt: m.joinedAt,
            totalSolved: u.total,
            accuracy: u.total ? percent(u.correct, u.total) : null,
            weekSolved: u.week,
            todaySolved: u.today,
            lastActive: u.last,
            weakCount,
          };
        }),
        assignments: assignments.map((a) => {
          const finished = a.attempts.filter((t) => t.status === "finished");
          const nets = finished.map((t) => summarizeAttempt(t.items).net);
          return {
            id: a.id,
            title: a.title,
            count: a.count,
            dueAt: a.dueAt,
            createdAt: a.createdAt,
            completed: finished.length,
            started: a.attempts.length,
            avgNet: nets.length ? Math.round((nets.reduce((x, y) => x + y, 0) / nets.length) * 100) / 100 : null,
          };
        }),
      };
    }),

  /** Sınıf genelinde konu bazında başarı: öğretmen nereye ödev vereceğini görür. */
  insights: protectedProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      const c = await ownClass(ctx.db, ctx.session.user.id, input.id);
      const members = await ctx.db.classMember.findMany({ where: { classroomId: c.id }, select: { userId: true } });
      const since = new Date(Date.now() - 60 * 86400000);
      const answers = await answersOf(ctx.db, members.map((m) => m.userId), since);

      const topics = new Map<
        string,
        { topicId: string; name: string; slug: string; subjectName: string; subjectSlug: string; total: number; correct: number; users: Map<string, number[]> }
      >();
      for (const a of answers) {
        const t = a.question.topic;
        const row = topics.get(a.question.topicId) ?? {
          topicId: a.question.topicId,
          name: t.name,
          slug: t.slug,
          subjectName: t.subject.name,
          subjectSlug: t.subject.slug,
          total: 0,
          correct: 0,
          users: new Map<string, number[]>(),
        };
        row.total++;
        if (a.isCorrect) row.correct++;
        const arr = row.users.get(a.test.userId) ?? [];
        arr.push(a.isCorrect ? 1 : 0);
        row.users.set(a.test.userId, arr);
        topics.set(a.question.topicId, row);
      }

      return [...topics.values()]
        .map(({ users, ...t }) => ({
          ...t,
          accuracy: percent(t.correct, t.total),
          students: users.size,
          struggling: [...users.values()].filter(
            (arr) => arr.length >= WEAK_MIN_ANSWERS && arr.reduce((x, y) => x + y, 0) / arr.length < WEAK_THRESHOLD,
          ).length,
        }))
        .sort((a, b) => a.accuracy - b.accuracy);
    }),

  /** Son 14 günde sınıfın günlük çözdüğü soru sayısı. */
  activity: protectedProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      const c = await ownClass(ctx.db, ctx.session.user.id, input.id);
      const members = await ctx.db.classMember.findMany({ where: { classroomId: c.id }, select: { userId: true } });
      const days = 14;
      const since = new Date(startOfToday().getTime() - (days - 1) * 86400000);
      const answers = await answersOf(ctx.db, members.map((m) => m.userId), since);
      const buckets = new Map<string, { solved: number; students: Set<string> }>();
      for (let i = 0; i < days; i++) {
        buckets.set(dayKey(new Date(since.getTime() + i * 86400000 + 12 * 3600000)), { solved: 0, students: new Set() });
      }
      for (const a of answers) {
        const b = buckets.get(dayKey(a.answeredAt!));
        if (!b) continue;
        b.solved++;
        b.students.add(a.test.userId);
      }
      return [...buckets.entries()].map(([day, b]) => ({ day, solved: b.solved, students: b.students.size }));
    }),

  rename: protectedProcedure
    .input(z.object({ id: z.string(), name: z.string().trim().min(2).max(60) }))
    .mutation(async ({ ctx, input }) => {
      await ownClass(ctx.db, ctx.session.user.id, input.id);
      await ctx.db.classroom.update({ where: { id: input.id }, data: { name: input.name } });
      return { ok: true };
    }),

  setArchived: protectedProcedure
    .input(z.object({ id: z.string(), archived: z.boolean() }))
    .mutation(async ({ ctx, input }) => {
      await ownClass(ctx.db, ctx.session.user.id, input.id);
      await ctx.db.classroom.update({ where: { id: input.id }, data: { archived: input.archived } });
      return { ok: true };
    }),

  regenerateCode: protectedProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      await ownClass(ctx.db, ctx.session.user.id, input.id);
      const code = await uniqueCode(ctx.db);
      await ctx.db.classroom.update({ where: { id: input.id }, data: { code } });
      return { code };
    }),

  removeStudent: protectedProcedure
    .input(z.object({ id: z.string(), userId: z.string() }))
    .mutation(async ({ ctx, input }) => {
      await ownClass(ctx.db, ctx.session.user.id, input.id);
      await ctx.db.classMember.deleteMany({ where: { classroomId: input.id, userId: input.userId } });
      return { ok: true };
    }),

  student: protectedProcedure
    .input(z.object({ id: z.string(), userId: z.string() }))
    .query(async ({ ctx, input }) => {
      const c = await ownClass(ctx.db, ctx.session.user.id, input.id);
      const member = await ctx.db.classMember.findUnique({
        where: { classroomId_userId: { classroomId: c.id, userId: input.userId } },
        include: { user: { select: { id: true, name: true, email: true, field: true, dailyGoal: true } } },
      });
      if (!member) throw new TRPCError({ code: "NOT_FOUND" });

      const answers = await answersOf(ctx.db, [input.userId]);
      const topics = new Map<string, { name: string; subjectName: string; total: number; correct: number; recent: number[] }>();
      for (const a of answers) {
        const t = a.question.topic;
        const row = topics.get(a.question.topicId) ?? { name: t.name, subjectName: t.subject.name, total: 0, correct: 0, recent: [] };
        row.total++;
        if (a.isCorrect) row.correct++;
        if (row.recent.length < 30) row.recent.push(a.isCorrect ? 1 : 0);
        topics.set(a.question.topicId, row);
      }

      const attempts = await ctx.db.test.findMany({
        where: { userId: input.userId, assignment: { classroomId: c.id } },
        include: {
          assignment: { select: { title: true, dueAt: true } },
          items: { select: { isCorrect: true, selectedIndex: true, answeredAt: true } },
        },
        orderBy: { createdAt: "desc" },
      });

      const since = new Date(startOfToday().getTime() - 13 * 86400000);
      const activity = new Map<string, number>();
      for (let i = 0; i < 14; i++) activity.set(dayKey(new Date(since.getTime() + i * 86400000 + 12 * 3600000)), 0);
      for (const a of answers) {
        const k = dayKey(a.answeredAt!);
        if (activity.has(k)) activity.set(k, activity.get(k)! + 1);
      }

      const total = answers.length;
      const correct = answers.filter((a) => a.isCorrect).length;
      return {
        user: member.user,
        joinedAt: member.joinedAt,
        total,
        accuracy: total ? percent(correct, total) : null,
        lastActive: answers[0]?.answeredAt ?? null,
        activity: [...activity.entries()].map(([day, solved]) => ({ day, solved })),
        topics: [...topics.entries()]
          .map(([id, t]) => {
            const recentAcc = t.recent.reduce((a, b) => a + b, 0) / t.recent.length;
            return {
              id,
              name: t.name,
              subjectName: t.subjectName,
              total: t.total,
              accuracy: percent(t.correct, t.total),
              weak: t.total >= WEAK_MIN_ANSWERS && recentAcc < WEAK_THRESHOLD,
            };
          })
          .sort((a, b) => a.accuracy - b.accuracy),
        assignments: attempts.map((t) => ({
          testId: t.id,
          title: t.assignment?.title ?? t.title,
          status: t.status,
          finishedAt: t.finishedAt,
          dueAt: t.assignment?.dueAt ?? null,
          ...summarizeAttempt(t.items),
        })),
      };
    }),

  createAssignment: protectedProcedure
    .input(
      z.object({
        classroomId: z.string(),
        title: z.string().trim().min(2).max(80),
        note: z.string().max(500).optional(),
        topicIds: z.array(z.string()).min(1).max(30),
        count: z.number().int().min(3).max(40),
        dueAt: z.date().nullable(),
        sameQuestions: z.boolean(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const c = await ownClass(ctx.db, ctx.session.user.id, input.classroomId);

      const existing = await ctx.db.topic.count({ where: { id: { in: input.topicIds } } });
      if (existing !== new Set(input.topicIds).size) {
        throw new TRPCError({ code: "BAD_REQUEST", message: "Seçilen konulardan bazıları bulunamadı." });
      }
      if (input.dueAt && input.dueAt < new Date()) {
        throw new TRPCError({ code: "BAD_REQUEST", message: "Teslim tarihi geçmişte olamaz." });
      }

      let questionIds: string[] = [];
      if (input.sameQuestions) {
        const counts = distribute(input.count, input.topicIds.length);
        for (const [i, topicId] of input.topicIds.entries()) {
          const need = counts[i]!;
          if (need === 0) continue;
          let rows = await ctx.db.question.findMany({
            where: { topicId, verified: true, disabled: false },
            select: { id: true },
            take: 300,
          });
          if (rows.length < need && aiEnabled()) {
            await fillTopic(topicId, need - rows.length);
            rows = await ctx.db.question.findMany({
              where: { topicId, verified: true, disabled: false },
              select: { id: true },
              take: 300,
            });
          }
          questionIds.push(...shuffle(rows.map((r) => r.id)).slice(0, need));
        }
        // Bir konuda eksik kaldıysa diğer seçili konulardan tamamla.
        if (questionIds.length < input.count) {
          const more = await ctx.db.question.findMany({
            where: { topicId: { in: input.topicIds }, verified: true, disabled: false, id: { notIn: questionIds } },
            select: { id: true },
            take: 300,
          });
          questionIds.push(...shuffle(more.map((r) => r.id)).slice(0, input.count - questionIds.length));
        }
        if (questionIds.length < input.count) {
          throw new TRPCError({
            code: "PRECONDITION_FAILED",
            message: `Seçtiğin konularda havuzda sadece ${questionIds.length} soru var. Soru sayısını azalt ya da konu ekle.`,
          });
        }
        questionIds = shuffle(questionIds);
      }

      const a = await ctx.db.assignment.create({
        data: {
          classroomId: c.id,
          title: input.title,
          note: input.note?.trim() || null,
          topicIds: JSON.stringify(input.topicIds),
          count: input.count,
          dueAt: input.dueAt,
          sameQuestions: input.sameQuestions,
          questions: { create: questionIds.map((questionId, order) => ({ questionId, order })) },
        },
      });
      return { id: a.id };
    }),

  deleteAssignment: protectedProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      const a = await ctx.db.assignment.findFirst({
        where: { id: input.id, classroom: { teacherId: ctx.session.user.id } },
      });
      if (!a) throw new TRPCError({ code: "NOT_FOUND" });
      // Öğrencilerin çözdüğü testler silinmez, sadece ödev bağlantısı kalkar.
      await ctx.db.assignment.delete({ where: { id: a.id } });
      return { ok: true };
    }),

  assignment: protectedProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      const a = await ctx.db.assignment.findFirst({
        where: { id: input.id, classroom: { teacherId: ctx.session.user.id } },
        include: {
          classroom: { include: { members: { include: { user: { select: { id: true, name: true } } } } } },
          questions: {
            orderBy: { order: "asc" },
            include: { question: { include: { topic: { select: { name: true } } } } },
          },
          attempts: {
            include: {
              items: { select: { questionId: true, isCorrect: true, selectedIndex: true, answeredAt: true, timeSpentSec: true } },
            },
          },
        },
      });
      if (!a) throw new TRPCError({ code: "NOT_FOUND" });

      const topicIds = JSON.parse(a.topicIds) as string[];
      const topics = await ctx.db.topic.findMany({
        where: { id: { in: topicIds } },
        select: { name: true, subject: { select: { name: true } } },
      });

      const attemptByUser = new Map(a.attempts.map((t) => [t.userId, t]));
      const students = a.classroom.members.map((m) => {
        const t = attemptByUser.get(m.userId);
        const time = t?.items.reduce((x, i) => x + (i.timeSpentSec ?? 0), 0) ?? 0;
        return {
          id: m.user.id,
          name: m.user.name,
          status: !t ? "not-started" : t.status === "finished" ? "finished" : "in-progress",
          finishedAt: t?.finishedAt ?? null,
          late: !!(t?.finishedAt && a.dueAt && t.finishedAt > a.dueAt),
          minutes: t ? Math.round(time / 60) : null,
          ...(t ? summarizeAttempt(t.items) : { total: a.count, answered: 0, correct: 0, wrong: 0, blank: a.count, net: 0 }),
        };
      });

      // Herkese aynı sorular verildiyse soru bazında şık dağılımı
      const answered = a.attempts.flatMap((t) => t.items.filter((i) => i.answeredAt));
      const questions = a.questions.map((aq) => {
        const q = aq.question;
        const rows = answered.filter((i) => i.questionId === q.id);
        const dist = [0, 0, 0, 0, 0];
        let blank = 0;
        for (const r of rows) {
          if (r.selectedIndex === null) blank++;
          else dist[r.selectedIndex]!++;
        }
        const notes = JSON.parse(q.distractors) as string[];
        // En çok seçilen yanlış şık (döngü, ki TypeScript tipi doğru daraltsın)
        let topWrong: { letter: string; count: number; note: string | null } | null = null;
        for (let i = 0; i < dist.length; i++) {
          const n = dist[i]!;
          if (i === q.correctIndex || n === 0) continue;
          if (!topWrong || n > topWrong.count) topWrong = { letter: LETTERS[i]!, count: n, note: notes[i]?.trim() || null };
        }
        return {
          id: q.id,
          order: aq.order,
          stem: q.stem,
          options: JSON.parse(q.options) as string[],
          correctIndex: q.correctIndex,
          solution: q.solution,
          topicName: q.topic.name,
          responses: rows.length,
          distribution: dist,
          blank,
          accuracy: rows.length ? percent(dist[q.correctIndex]!, rows.length) : null,
          topWrong,
        };
      });

      const finished = students.filter((s) => s.status === "finished");
      return {
        id: a.id,
        classroomId: a.classroomId,
        classroomName: a.classroom.name,
        title: a.title,
        note: a.note,
        count: a.count,
        dueAt: a.dueAt,
        createdAt: a.createdAt,
        sameQuestions: a.sameQuestions,
        topics: topics.map((t) => `${t.name}`),
        subjectNames: [...new Set(topics.map((t) => t.subject.name))],
        avgNet: finished.length ? Math.round((finished.reduce((x, s) => x + s.net, 0) / finished.length) * 100) / 100 : null,
        students,
        questions: questions.sort((x, y) => (x.accuracy ?? 101) - (y.accuracy ?? 101)),
      };
    }),

  // ===================== Öğrenci =====================

  join: protectedProcedure
    .input(z.object({ code: z.string().trim().toUpperCase().length(6) }))
    .mutation(async ({ ctx, input }) => {
      const c = await ctx.db.classroom.findUnique({ where: { code: input.code } });
      if (!c || c.archived) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Bu kodla bir sınıf bulunamadı." });
      }
      if (c.teacherId === ctx.session.user.id) {
        throw new TRPCError({ code: "BAD_REQUEST", message: "Kendi sınıfına öğrenci olarak katılamazsın." });
      }
      await ctx.db.classMember.upsert({
        where: { classroomId_userId: { classroomId: c.id, userId: ctx.session.user.id } },
        create: { classroomId: c.id, userId: ctx.session.user.id },
        update: {},
      });
      return { id: c.id, name: c.name };
    }),

  leave: protectedProcedure
    .input(z.object({ classroomId: z.string() }))
    .mutation(async ({ ctx, input }) => {
      await ctx.db.classMember.deleteMany({
        where: { classroomId: input.classroomId, userId: ctx.session.user.id },
      });
      return { ok: true };
    }),

  joined: protectedProcedure.query(async ({ ctx }) => {
    const userId = ctx.session.user.id;
    const memberships = await ctx.db.classMember.findMany({
      where: { userId, classroom: { archived: false } },
      orderBy: { joinedAt: "desc" },
      include: {
        classroom: {
          include: {
            teacher: { select: { name: true } },
            members: { select: { id: true } },
            assignments: {
              orderBy: { createdAt: "desc" },
              include: {
                attempts: {
                  where: { userId },
                  include: { items: { select: { isCorrect: true, selectedIndex: true, answeredAt: true } } },
                },
              },
            },
          },
        },
      },
    });

    return memberships.map((m) => ({
      id: m.classroom.id,
      name: m.classroom.name,
      teacherName: m.classroom.teacher.name,
      memberCount: m.classroom.members.length,
      joinedAt: m.joinedAt,
      assignments: m.classroom.assignments.map((a) => {
        const t = a.attempts[0];
        return {
          id: a.id,
          title: a.title,
          note: a.note,
          count: a.count,
          dueAt: a.dueAt,
          createdAt: a.createdAt,
          testId: t?.id ?? null,
          status: !t ? "not-started" : t.status === "finished" ? "finished" : "in-progress",
          result: t ? summarizeAttempt(t.items) : null,
        };
      }),
    }));
  }),

  startAssignment: protectedProcedure
    .input(z.object({ assignmentId: z.string() }))
    .mutation(async ({ ctx, input }) => {
      const userId = ctx.session.user.id;
      const a = await ctx.db.assignment.findFirst({
        where: { id: input.assignmentId, classroom: { members: { some: { userId } } } },
        include: { questions: { orderBy: { order: "asc" } } },
      });
      if (!a) throw new TRPCError({ code: "NOT_FOUND" });

      const existing = await ctx.db.test.findFirst({ where: { assignmentId: a.id, userId } });
      if (existing) return { testId: existing.id, reused: 0 };

      if (a.sameQuestions) {
        const test = await ctx.db.test.create({
          data: {
            userId,
            title: a.title,
            mode: "assignment",
            assignmentId: a.id,
            items: { create: a.questions.map((q) => ({ questionId: q.questionId, order: q.order })) },
          },
        });
        return { testId: test.id, reused: 0 };
      }

      const result = await buildTest({
        userId,
        topicIds: JSON.parse(a.topicIds) as string[],
        count: a.count,
        mode: "assignment",
        title: a.title,
        assignmentId: a.id,
      });
      if (!result) {
        throw new TRPCError({ code: "PRECONDITION_FAILED", message: "Bu ödev için havuzda soru bulunamadı." });
      }
      return { testId: result.testId, reused: result.reused };
    }),

  /** Panelde gösterilecek bekleyen ödev sayısı */
  pending: protectedProcedure.query(async ({ ctx }) => {
    const userId = ctx.session.user.id;
    const rows = await ctx.db.assignment.findMany({
      where: {
        classroom: { archived: false, members: { some: { userId } } },
        NOT: { attempts: { some: { userId, status: "finished" } } },
      },
      orderBy: [{ dueAt: "asc" }, { createdAt: "desc" }],
      include: { classroom: { select: { name: true } } },
      take: 5,
    });
    return rows.map((a) => ({
      id: a.id,
      title: a.title,
      classroomName: a.classroom.name,
      dueAt: a.dueAt,
      count: a.count,
      overdue: !!a.dueAt && a.dueAt < new Date(),
    }));
  }),
});
