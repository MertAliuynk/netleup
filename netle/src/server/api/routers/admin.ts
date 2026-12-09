import { revalidatePath } from "next/cache";
import { TRPCError } from "@trpc/server";
import { z } from "zod";

import { adminProcedure, createTRPCRouter } from "~/server/api/trpc";
import type { db as dbType } from "~/server/db";
import { contentHash, nextCode, stemHash } from "~/server/services/question-pool";
import { recordMistakes } from "~/server/services/notebook";
import { slugify } from "../../../../prisma/data/curriculum";
import {
  flagsOf,
  QUESTION_TYPES,
  statusOf,
  STATUS_LABEL,
} from "~/lib/question-meta";
import { LETTERS, percent } from "~/lib/utils";
import { subjectPath, topicPath } from "~/lib/seo";

type DB = typeof dbType;

/** Herkese açık konu sayfalarını (ISR önbelleği) yeniler: panelde yapılan değişiklik hemen yansısın */
async function refreshPublic(db: DB, opts: { topicIds?: string[]; passageId?: string }) {
  const ids = new Set(opts.topicIds ?? []);
  if (opts.passageId) {
    const qs = await db.question.findMany({ where: { passageId: opts.passageId }, select: { topicId: true } });
    qs.forEach((q) => ids.add(q.topicId));
  }
  if (ids.size === 0) return;
  const topics = await db.topic.findMany({
    where: { id: { in: [...ids] } },
    select: { slug: true, subject: { select: { slug: true } } },
  });
  try {
    for (const t of topics) {
      revalidatePath(topicPath(t.subject.slug, t.slug));
      revalidatePath(subjectPath(t.subject.slug));
    }
    revalidatePath("/konu-anlatimi");
    revalidatePath("/sitemap.xml");
  } catch {
    // Next.js dışında (betiklerde) çağrılırsa önbellek yok, sorun değil
  }
}

const statusSchema = z.enum(["draft", "published", "retired"]);

const questionInput = z.object({
  id: z.string().optional(),
  topicId: z.string(),
  type: z.enum(QUESTION_TYPES.map((t) => t.id) as [string, ...string[]]),
  passageId: z.string().nullable(),
  stem: z.string().max(20000),
  options: z.array(z.string().max(4000)).length(5),
  correctIndex: z.number().int().min(0).max(4),
  solution: z.string().max(20000),
  altSolution: z.string().max(20000).nullable(),
  distractors: z.array(z.string().max(1000)).length(5),
  outcome: z.string().max(300).nullable(),
  difficulty: z.number().int().min(1).max(3),
  tags: z.array(z.string().max(40)).max(20),
  sourceNote: z.string().max(300).nullable(),
  editorNote: z.string().max(2000).nullable(),
  status: statusSchema,
});

type QuestionInput = z.infer<typeof questionInput>;

const norm = (s: string) => s.replace(/\s+/g, " ").trim().toLocaleLowerCase("tr");

/** Yayın için zorunlu kurallar. Taslak kaydı bunlara takılmaz (sadece konu zorunlu). */
function publishErrors(q: QuestionInput, hasPassage: boolean) {
  const errors: string[] = [];
  if (!q.stem.trim() && !hasPassage) errors.push("Soru kökü boş.");
  q.options.forEach((o, i) => {
    if (!o.trim()) errors.push(`${LETTERS[i]} şıkkı boş.`);
  });
  const filled = q.options.map(norm).filter(Boolean);
  if (new Set(filled).size !== filled.length) errors.push("Aynı içerikte iki şık var.");
  if (!q.solution.trim()) errors.push("Çözüm yazılmadı.");
  return errors;
}

/** Düzenleme öncesi/sonrası farkı insan diliyle özetler. */
function diffSummary(
  before: {
    stem: string;
    options: string;
    correctIndex: number;
    solution: string;
    altSolution: string | null;
    distractors: string;
    difficulty: number;
    topicId: string;
    passageId: string | null;
    type: string;
    verified: boolean;
    disabled: boolean;
    tags: string;
    outcome: string | null;
  },
  after: QuestionInput,
) {
  const parts: string[] = [];
  if (before.correctIndex !== after.correctIndex)
    parts.push(`Cevap anahtarı ${LETTERS[before.correctIndex]} → ${LETTERS[after.correctIndex]}`);
  if (before.stem !== after.stem) parts.push("Soru kökü");
  if (before.options !== JSON.stringify(after.options)) parts.push("Şıklar");
  if (before.solution !== after.solution || (before.altSolution ?? "") !== (after.altSolution ?? ""))
    parts.push("Çözüm");
  if (before.distractors !== JSON.stringify(after.distractors)) parts.push("Hata notları");
  if (before.difficulty !== after.difficulty) parts.push("Zorluk");
  if (before.topicId !== after.topicId) parts.push("Konu");
  if (before.passageId !== after.passageId) parts.push("Ortak metin");
  if (before.type !== after.type) parts.push("Soru tipi");
  if (before.tags !== after.tags.join(",")) parts.push("Etiketler");
  if ((before.outcome ?? "") !== (after.outcome ?? "")) parts.push("Kazanım");
  const st = statusOf(before);
  if (st !== after.status) parts.push(`Durum: ${STATUS_LABEL[st]} → ${STATUS_LABEL[after.status]}`);
  return parts.length ? parts.join(", ") : "Küçük düzenleme";
}

/** Cevap anahtarı değişince eski cevapları yeniden puanlar ve defterleri düzeltir. */
async function regrade(db: DB, questionId: string, correctIndex: number) {
  const [nowCorrect, nowWrong] = await Promise.all([
    db.testQuestion.updateMany({
      where: { questionId, selectedIndex: correctIndex },
      data: { isCorrect: true },
    }),
    db.testQuestion.updateMany({
      where: { questionId, selectedIndex: { not: null }, NOT: { selectedIndex: correctIndex } },
      data: { isCorrect: false },
    }),
  ]);

  // Artık doğru sayılan cevaplar defterden çıkar
  await db.notebookEntry.deleteMany({ where: { questionId, selectedIndex: correctIndex } });

  // Artık yanlış sayılan (ve bitmiş testlerdeki) cevaplar deftere girer
  const wrongRows = await db.testQuestion.findMany({
    where: {
      questionId,
      selectedIndex: { not: null },
      NOT: { selectedIndex: correctIndex },
      test: { status: "finished" },
    },
    select: { selectedIndex: true, test: { select: { userId: true } } },
  });
  const byUser = new Map(wrongRows.map((r) => [r.test.userId, r.selectedIndex]));
  for (const [userId, selectedIndex] of byUser) {
    await recordMistakes(userId, [{ questionId, selectedIndex }]);
  }
  return nowCorrect.count + nowWrong.count;
}

/** Geçmişte saklanan soru hali */
type Snapshot = {
  topicId: string;
  type: string;
  passageId: string | null;
  stem: string;
  options: string; // JSON
  correctIndex: number;
  solution: string;
  altSolution: string | null;
  distractors: string; // JSON
  outcome: string | null;
  difficulty: number;
  tags: string;
  sourceNote: string | null;
  editorNote: string | null;
  verified: boolean;
  disabled: boolean;
};

function snapshotOf(q: Snapshot) {
  const s: Snapshot = {
    topicId: q.topicId,
    type: q.type,
    passageId: q.passageId,
    stem: q.stem,
    options: q.options,
    correctIndex: q.correctIndex,
    solution: q.solution,
    altSolution: q.altSolution,
    distractors: q.distractors,
    outcome: q.outcome,
    difficulty: q.difficulty,
    tags: q.tags,
    sourceNote: q.sourceNote,
    editorNote: q.editorNote,
    verified: q.verified,
    disabled: q.disabled,
  };
  return JSON.stringify(s);
}

function readSnapshot(json: string) {
  return JSON.parse(json) as Snapshot;
}

async function questionStats(db: DB, questionId: string, correctIndex: number) {
  const rows = await db.testQuestion.findMany({
    where: { questionId, answeredAt: { not: null } },
    select: { selectedIndex: true, timeSpentSec: true },
  });
  const dist = [0, 0, 0, 0, 0];
  let blank = 0;
  let time = 0;
  let timed = 0;
  for (const r of rows) {
    if (r.selectedIndex === null) blank++;
    else dist[r.selectedIndex]!++;
    if (r.timeSpentSec) {
      time += r.timeSpentSec;
      timed++;
    }
  }
  const answered = rows.length - blank;
  const topWrong = dist
    .map((n, i) => ({ n, i }))
    .filter((x) => x.i !== correctIndex)
    .sort((a, b) => b.n - a.n)[0]!;
  return {
    attempts: rows.length,
    blank,
    distribution: dist,
    accuracy: answered ? percent(dist[correctIndex]!, answered) : null,
    avgTimeSec: timed ? Math.round(time / timed) : null,
    // Bir yanlış şık doğru şıktan daha çok seçiliyorsa cevap anahtarı şüpheli
    suspicious: answered >= 8 && topWrong.n > dist[correctIndex]!,
  };
}

export const adminRouter = createTRPCRouter({
  // ===================== Genel bakış =====================

  overview: adminProcedure.query(async ({ ctx }) => {
    const [byStatus, openReports, subjects, recent] = await Promise.all([
      ctx.db.question.groupBy({ by: ["verified", "disabled"], _count: true }),
      ctx.db.questionReport.count({ where: { status: "open" } }),
      ctx.db.subject.findMany({
        orderBy: { order: "asc" },
        select: {
          slug: true,
          name: true,
          color: true,
          topics: {
            select: {
              _count: { select: { questions: { where: { verified: true, disabled: false } } } },
            },
          },
        },
      }),
      ctx.db.question.findMany({
        orderBy: { updatedAt: "desc" },
        take: 8,
        select: { id: true, code: true, stem: true, updatedAt: true, verified: true, disabled: true, topic: { select: { name: true } } },
      }),
    ]);

    const counts = { draft: 0, published: 0, retired: 0 };
    for (const g of byStatus) counts[statusOf(g)] += g._count;

    // Şüpheli sorular: en az 8 cevap ve bir yanlış şık doğrudan çok seçilmiş
    const answered = await ctx.db.testQuestion.groupBy({
      by: ["questionId", "selectedIndex"],
      where: { answeredAt: { not: null }, selectedIndex: { not: null } },
      _count: true,
    });
    const per = new Map<string, number[]>();
    for (const a of answered) {
      const arr = per.get(a.questionId) ?? [0, 0, 0, 0, 0];
      arr[a.selectedIndex!] = a._count;
      per.set(a.questionId, arr);
    }
    const candidates = [...per.entries()].filter(([, d]) => d.reduce((x, y) => x + y, 0) >= 8);
    const qs = candidates.length
      ? await ctx.db.question.findMany({
          where: { id: { in: candidates.map(([id]) => id) }, disabled: false },
          select: { id: true, code: true, stem: true, correctIndex: true, topic: { select: { name: true } } },
        })
      : [];
    const suspicious = qs
      .map((q) => {
        const d = per.get(q.id)!;
        const wrongMax = Math.max(...d.filter((_, i) => i !== q.correctIndex));
        return { ...q, total: d.reduce((x, y) => x + y, 0), correctPct: percent(d[q.correctIndex]!, d.reduce((x, y) => x + y, 0)), wrongMax, correct: d[q.correctIndex]! };
      })
      .filter((q) => q.wrongMax > q.correct)
      .slice(0, 10);

    return {
      counts,
      openReports,
      subjects: subjects.map((s) => ({
        slug: s.slug,
        name: s.name,
        color: s.color,
        published: s.topics.reduce((a, t) => a + t._count.questions, 0),
        emptyTopics: s.topics.filter((t) => t._count.questions === 0).length,
        topicCount: s.topics.length,
      })),
      recent: recent.map((q) => ({ ...q, status: statusOf(q), stem: q.stem.slice(0, 140) })),
      suspicious: suspicious.map((q) => ({ id: q.id, code: q.code, stem: q.stem.slice(0, 140), topic: q.topic.name, total: q.total, correctPct: q.correctPct })),
    };
  }),

  /** Ders → konu ağacı (editörde seçim için) */
  tree: adminProcedure.query(async ({ ctx }) => {
    const subjects = await ctx.db.subject.findMany({
      orderBy: { order: "asc" },
      include: {
        topics: {
          orderBy: { order: "asc" },
          select: { id: true, name: true, slug: true, outcomes: true, order: true },
        },
      },
    });
    return subjects.map((s) => ({
      id: s.id,
      slug: s.slug,
      name: s.name,
      exam: s.exam,
      color: s.color,
      topics: s.topics.map((t) => ({
        ...t,
        outcomes: t.outcomes.split("\n").map((o) => o.trim()).filter(Boolean),
      })),
    }));
  }),

  // ===================== Sorular =====================

  questions: adminProcedure
    .input(
      z.object({
        subjectId: z.string().optional(),
        topicId: z.string().optional(),
        status: statusSchema.optional(),
        type: z.string().optional(),
        difficulty: z.number().int().min(1).max(3).optional(),
        source: z.string().optional(),
        search: z.string().max(100).optional(),
        reported: z.boolean().optional(),
        passageId: z.string().optional(),
        page: z.number().int().min(1).default(1),
      }),
    )
    .query(async ({ ctx, input }) => {
      const PAGE = 30;
      const s = input.search?.trim();
      const where = {
        ...(input.topicId ? { topicId: input.topicId } : input.subjectId ? { topic: { subjectId: input.subjectId } } : {}),
        ...(input.status === "draft" ? { verified: false, disabled: false } : {}),
        ...(input.status === "published" ? { verified: true, disabled: false } : {}),
        ...(input.status === "retired" ? { disabled: true } : {}),
        ...(input.type ? { type: input.type } : {}),
        ...(input.difficulty ? { difficulty: input.difficulty } : {}),
        ...(input.source ? { source: input.source } : {}),
        ...(input.passageId ? { passageId: input.passageId } : {}),
        ...(input.reported ? { reports: { some: { status: "open" } } } : {}),
        ...(s
          ? {
              OR: [
                { code: { contains: s.toUpperCase() } },
                { stem: { contains: s, mode: "insensitive" as const } },
                { options: { contains: s, mode: "insensitive" as const } },
              ],
            }
          : {}),
      };
      const [total, rows] = await Promise.all([
        ctx.db.question.count({ where }),
        ctx.db.question.findMany({
          where,
          orderBy: { updatedAt: "desc" },
          skip: (input.page - 1) * PAGE,
          take: PAGE,
          select: {
            id: true,
            code: true,
            type: true,
            stem: true,
            difficulty: true,
            source: true,
            verified: true,
            disabled: true,
            updatedAt: true,
            correctIndex: true,
            passage: { select: { title: true } },
            topic: { select: { name: true, subject: { select: { name: true, color: true } } } },
            _count: { select: { reports: { where: { status: "open" } } } },
          },
        }),
      ]);

      const ids = rows.map((r) => r.id);
      const [answered, correct] = ids.length
        ? await Promise.all([
            ctx.db.testQuestion.groupBy({
              by: ["questionId"],
              where: { questionId: { in: ids }, answeredAt: { not: null } },
              _count: true,
            }),
            ctx.db.testQuestion.groupBy({
              by: ["questionId"],
              where: { questionId: { in: ids }, isCorrect: true },
              _count: true,
            }),
          ])
        : [[], []];
      const aMap = new Map(answered.map((a) => [a.questionId, a._count]));
      const cMap = new Map(correct.map((a) => [a.questionId, a._count]));

      return {
        total,
        pages: Math.max(1, Math.ceil(total / PAGE)),
        rows: rows.map((r) => {
          const attempts = aMap.get(r.id) ?? 0;
          return {
            id: r.id,
            code: r.code,
            type: r.type,
            stem: r.stem.replace(/\s+/g, " ").slice(0, 160),
            passageTitle: r.passage?.title ?? null,
            difficulty: r.difficulty,
            source: r.source,
            status: statusOf(r),
            updatedAt: r.updatedAt,
            topic: r.topic.name,
            subject: r.topic.subject.name,
            color: r.topic.subject.color,
            reports: r._count.reports,
            attempts,
            accuracy: attempts ? percent(cMap.get(r.id) ?? 0, attempts) : null,
          };
        }),
      };
    }),

  question: adminProcedure.input(z.object({ id: z.string() })).query(async ({ ctx, input }) => {
    const q = await ctx.db.question.findUnique({
      where: { id: input.id },
      include: {
        topic: { select: { id: true, name: true, subjectId: true } },
        passage: true,
        reports: {
          orderBy: { createdAt: "desc" },
          include: { user: { select: { name: true } } },
        },
        revisions: { orderBy: { createdAt: "desc" }, take: 50 },
      },
    });
    if (!q) throw new TRPCError({ code: "NOT_FOUND" });
    return {
      id: q.id,
      code: q.code,
      topicId: q.topicId,
      subjectId: q.topic.subjectId,
      type: q.type,
      passageId: q.passageId,
      passage: q.passage,
      stem: q.stem,
      options: JSON.parse(q.options) as string[],
      correctIndex: q.correctIndex,
      solution: q.solution,
      altSolution: q.altSolution,
      distractors: JSON.parse(q.distractors) as string[],
      outcome: q.outcome,
      difficulty: q.difficulty,
      tags: q.tags ? q.tags.split(",").filter(Boolean) : [],
      source: q.source,
      sourceNote: q.sourceNote,
      editorNote: q.editorNote,
      status: statusOf(q),
      createdAt: q.createdAt,
      updatedAt: q.updatedAt,
      stats: await questionStats(ctx.db, q.id, q.correctIndex),
      reports: q.reports.map((r) => ({
        id: r.id,
        reason: r.reason,
        note: r.note,
        status: r.status,
        resolution: r.resolution,
        userName: r.user.name,
        createdAt: r.createdAt,
      })),
      revisions: q.revisions.map((r) => ({
        id: r.id,
        summary: r.summary,
        authorName: r.authorName,
        createdAt: r.createdAt,
      })),
    };
  }),

  /** Kaydetmeden önce aynı/benzer soru var mı? */
  checkDuplicate: adminProcedure
    .input(
      z.object({
        id: z.string().optional(),
        stem: z.string(),
        options: z.array(z.string()).length(5),
        passageId: z.string().nullable(),
      }),
    )
    .query(async ({ ctx, input }) => {
      const stem = input.stem.trim();
      if (stem.length < 15) return [];
      const hashes = [contentHash(stem, input.options, input.passageId), stemHash(stem)];
      const exact = await ctx.db.question.findMany({
        where: { stemHash: { in: hashes }, ...(input.id ? { NOT: { id: input.id } } : {}) },
        select: { id: true, code: true, stem: true },
        take: 5,
      });
      // Benzer: kökün ortasından 40 karakterlik bir parça geçen sorular (paragraf köklerini hariç tut)
      const snippet = stem.replace(/\s+/g, " ").slice(Math.floor(stem.length / 3), Math.floor(stem.length / 3) + 40);
      const similar =
        snippet.length >= 30 && !input.passageId
          ? await ctx.db.question.findMany({
              where: {
                stem: { contains: snippet, mode: "insensitive" as const },
                id: { notIn: [...exact.map((e) => e.id), ...(input.id ? [input.id] : [])] },
              },
              select: { id: true, code: true, stem: true },
              take: 5,
            })
          : [];
      return [
        ...exact.map((e) => ({ ...e, stem: e.stem.slice(0, 120), exact: true })),
        ...similar.map((e) => ({ ...e, stem: e.stem.slice(0, 120), exact: false })),
      ];
    }),

  saveQuestion: adminProcedure.input(questionInput).mutation(async ({ ctx, input }) => {
    const topic = await ctx.db.topic.findUnique({ where: { id: input.topicId } });
    if (!topic) throw new TRPCError({ code: "BAD_REQUEST", message: "Konu seçilmedi." });

    if (input.status !== "draft") {
      const errors = publishErrors(input, !!input.passageId);
      if (errors.length) {
        throw new TRPCError({ code: "BAD_REQUEST", message: `Yayınlanamaz: ${errors.join(" ")}` });
      }
    }

    const options = input.options.map((o) => o.trim());
    const hash = contentHash(input.stem.trim(), options, input.passageId);
    const clash = await ctx.db.question.findFirst({
      where: { stemHash: hash, ...(input.id ? { NOT: { id: input.id } } : {}) },
      select: { code: true },
    });
    if (clash) {
      throw new TRPCError({
        code: "CONFLICT",
        message: `Bu soru zaten var (${clash.code ?? "kodsuz"}).`,
      });
    }

    const data = {
      topicId: input.topicId,
      type: input.type,
      passageId: input.passageId,
      stem: input.stem.trim(),
      options: JSON.stringify(options),
      correctIndex: input.correctIndex,
      solution: input.solution.trim(),
      altSolution: input.altSolution?.trim() || null,
      distractors: JSON.stringify(
        input.distractors.map((d, i) => (i === input.correctIndex ? "" : d.trim())),
      ),
      outcome: input.outcome?.trim() || null,
      difficulty: input.difficulty,
      tags: input.tags.join(","),
      sourceNote: input.sourceNote?.trim() || null,
      editorNote: input.editorNote?.trim() || null,
      stemHash: hash,
      ...flagsOf(input.status),
    };

    if (!input.id) {
      const created = await ctx.db.question.create({
        data: {
          ...data,
          code: await nextCode(input.topicId),
          source: "manual",
          createdById: ctx.admin.id,
        },
      });
      await refreshPublic(ctx.db, { topicIds: [input.topicId] });
      return { id: created.id, code: created.code, regraded: 0 };
    }

    const before = await ctx.db.question.findUnique({ where: { id: input.id } });
    if (!before) throw new TRPCError({ code: "NOT_FOUND" });

    await ctx.db.questionRevision.create({
      data: {
        questionId: before.id,
        snapshot: snapshotOf(before),
        summary: diffSummary(before, { ...input, options }),
        authorId: ctx.admin.id,
        authorName: ctx.admin.name,
      },
    });

    // Konu değiştiyse kod yeni konuya göre yenilenir
    const code = before.topicId !== input.topicId ? await nextCode(input.topicId) : before.code;
    await ctx.db.question.update({ where: { id: before.id }, data: { ...data, code } });

    const regraded =
      before.correctIndex !== input.correctIndex ? await regrade(ctx.db, before.id, input.correctIndex) : 0;
    await refreshPublic(ctx.db, { topicIds: [before.topicId, input.topicId] });
    return { id: before.id, code, regraded };
  }),

  setStatus: adminProcedure
    .input(z.object({ ids: z.array(z.string()).min(1).max(200), status: statusSchema }))
    .mutation(async ({ ctx, input }) => {
      if (input.status === "published") {
        // Toplu yayında da kurallar geçerli
        const rows = await ctx.db.question.findMany({ where: { id: { in: input.ids } } });
        const bad = rows.filter((q) => {
          const opts = JSON.parse(q.options) as string[];
          return !q.solution.trim() || opts.some((o) => !o.trim()) || (!q.stem.trim() && !q.passageId);
        });
        if (bad.length) {
          throw new TRPCError({
            code: "BAD_REQUEST",
            message: `Eksik bilgisi olan ${bad.length} soru yayınlanamaz: ${bad.map((b) => b.code).join(", ")}`,
          });
        }
      }
      const rows = await ctx.db.question.findMany({ where: { id: { in: input.ids } } });
      for (const q of rows) {
        const st = statusOf(q);
        if (st === input.status) continue;
        await ctx.db.questionRevision.create({
          data: {
            questionId: q.id,
            snapshot: snapshotOf(q),
            summary: `Durum: ${STATUS_LABEL[st]} → ${STATUS_LABEL[input.status]}`,
            authorId: ctx.admin.id,
            authorName: ctx.admin.name,
          },
        });
        await ctx.db.question.update({ where: { id: q.id }, data: flagsOf(input.status) });
      }
      await refreshPublic(ctx.db, { topicIds: rows.map((r) => r.topicId) });
      return { count: rows.length };
    }),

  duplicateQuestion: adminProcedure.input(z.object({ id: z.string() })).mutation(async ({ ctx, input }) => {
    const q = await ctx.db.question.findUnique({ where: { id: input.id } });
    if (!q) throw new TRPCError({ code: "NOT_FOUND" });
    const stem = `${q.stem}\n\n(kopya)`;
    const copy = await ctx.db.question.create({
      data: {
        topicId: q.topicId,
        type: q.type,
        passageId: q.passageId,
        stem,
        options: q.options,
        correctIndex: q.correctIndex,
        solution: q.solution,
        altSolution: q.altSolution,
        distractors: q.distractors,
        outcome: q.outcome,
        difficulty: q.difficulty,
        tags: q.tags,
        source: "manual",
        sourceNote: q.sourceNote,
        stemHash: contentHash(stem, JSON.parse(q.options) as string[], q.passageId),
        code: await nextCode(q.topicId),
        verified: false,
        createdById: ctx.admin.id,
      },
    });
    return { id: copy.id };
  }),

  /** Hiç çözülmemiş soru silinebilir; çözülmüş soru sadece emekliye ayrılır (öğrenci sonuçları bozulmasın). */
  deleteQuestion: adminProcedure.input(z.object({ id: z.string() })).mutation(async ({ ctx, input }) => {
    const used = await ctx.db.testQuestion.count({ where: { questionId: input.id } });
    if (used > 0) {
      throw new TRPCError({
        code: "PRECONDITION_FAILED",
        message: `Bu soru ${used} kez çözülmüş, silinemez. Emekliye ayırabilirsin.`,
      });
    }
    await ctx.db.question.delete({ where: { id: input.id } });
    return { ok: true };
  }),

  revision: adminProcedure.input(z.object({ id: z.string() })).query(async ({ ctx, input }) => {
    const r = await ctx.db.questionRevision.findUnique({ where: { id: input.id } });
    if (!r) throw new TRPCError({ code: "NOT_FOUND" });
    const s = readSnapshot(r.snapshot);
    return {
      id: r.id,
      summary: r.summary,
      createdAt: r.createdAt,
      authorName: r.authorName,
      stem: s.stem,
      options: JSON.parse(s.options) as string[],
      correctIndex: s.correctIndex,
      solution: s.solution,
    };
  }),

  restoreRevision: adminProcedure.input(z.object({ id: z.string() })).mutation(async ({ ctx, input }) => {
    const r = await ctx.db.questionRevision.findUnique({ where: { id: input.id } });
    if (!r) throw new TRPCError({ code: "NOT_FOUND" });
    const current = await ctx.db.question.findUniqueOrThrow({ where: { id: r.questionId } });
    const s = readSnapshot(r.snapshot);
    const hash = contentHash(s.stem, JSON.parse(s.options) as string[], s.passageId);
    const clash = await ctx.db.question.findFirst({
      where: { stemHash: hash, NOT: { id: current.id } },
      select: { code: true },
    });
    if (clash) {
      throw new TRPCError({ code: "CONFLICT", message: `Bu sürüm ${clash.code ?? "başka bir soru"} ile aynı; geri alınamaz.` });
    }

    await ctx.db.questionRevision.create({
      data: {
        questionId: current.id,
        snapshot: snapshotOf(current),
        summary: `Geri alındı: ${r.createdAt.toLocaleString("tr-TR")} tarihli sürüme dönüldü`,
        authorId: ctx.admin.id,
        authorName: ctx.admin.name,
      },
    });
    // Eski anlık görüntülerde olmayabilecek alanlar için varsayılanlar
    await ctx.db.question.update({
      where: { id: current.id },
      data: {
        ...s,
        type: s.type ?? "standard",
        tags: s.tags ?? "",
        stemHash: hash,
      },
    });
    const regraded =
      current.correctIndex !== s.correctIndex ? await regrade(ctx.db, current.id, s.correctIndex) : 0;
    await refreshPublic(ctx.db, { topicIds: [current.topicId, s.topicId] });
    return { regraded };
  }),

  // ===================== Ortak metinler =====================

  passages: adminProcedure
    .input(z.object({ search: z.string().optional(), subjectId: z.string().optional() }))
    .query(async ({ ctx, input }) => {
      const rows = await ctx.db.passage.findMany({
        where: {
          ...(input.subjectId ? { subjectId: input.subjectId } : {}),
          ...(input.search ? { OR: [{ title: { contains: input.search, mode: "insensitive" as const } }, { body: { contains: input.search, mode: "insensitive" as const } }] } : {}),
        },
        orderBy: { updatedAt: "desc" },
        take: 100,
        include: { _count: { select: { questions: true } } },
      });
      return rows.map((p) => ({
        id: p.id,
        title: p.title,
        excerpt: p.body.replace(/\s+/g, " ").slice(0, 180),
        subjectId: p.subjectId,
        questionCount: p._count.questions,
        updatedAt: p.updatedAt,
      }));
    }),

  passage: adminProcedure.input(z.object({ id: z.string() })).query(async ({ ctx, input }) => {
    const p = await ctx.db.passage.findUnique({
      where: { id: input.id },
      include: {
        questions: {
          orderBy: { createdAt: "asc" },
          select: { id: true, code: true, stem: true, verified: true, disabled: true },
        },
      },
    });
    if (!p) throw new TRPCError({ code: "NOT_FOUND" });
    return {
      ...p,
      questions: p.questions.map((q) => ({ id: q.id, code: q.code, stem: q.stem.slice(0, 140), status: statusOf(q) })),
    };
  }),

  savePassage: adminProcedure
    .input(
      z.object({
        id: z.string().optional(),
        title: z.string().trim().min(2).max(120),
        body: z.string().trim().min(10).max(30000),
        subjectId: z.string().nullable(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const data = { title: input.title, body: input.body, subjectId: input.subjectId };
      const p = input.id
        ? await ctx.db.passage.update({ where: { id: input.id }, data })
        : await ctx.db.passage.create({ data });
      await refreshPublic(ctx.db, { passageId: p.id });
      return { id: p.id };
    }),

  deletePassage: adminProcedure.input(z.object({ id: z.string() })).mutation(async ({ ctx, input }) => {
    const n = await ctx.db.question.count({ where: { passageId: input.id } });
    if (n > 0) {
      throw new TRPCError({
        code: "PRECONDITION_FAILED",
        message: `Bu metne bağlı ${n} soru var. Önce soruları başka metne taşı ya da sil.`,
      });
    }
    await ctx.db.passage.delete({ where: { id: input.id } });
    return { ok: true };
  }),

  // ===================== Bildirimler =====================

  reports: adminProcedure
    .input(z.object({ status: z.enum(["open", "resolved"]).default("open") }))
    .query(async ({ ctx, input }) => {
      const rows = await ctx.db.questionReport.findMany({
        where: { status: input.status },
        orderBy: { createdAt: "desc" },
        take: 200,
        include: {
          user: { select: { name: true } },
          question: {
            select: { id: true, code: true, stem: true, verified: true, disabled: true, topic: { select: { name: true } } },
          },
        },
      });
      return rows.map((r) => ({
        id: r.id,
        reason: r.reason,
        note: r.note,
        resolution: r.resolution,
        createdAt: r.createdAt,
        resolvedAt: r.resolvedAt,
        userName: r.user.name,
        question: {
          id: r.question.id,
          code: r.question.code,
          stem: r.question.stem.replace(/\s+/g, " ").slice(0, 160),
          topic: r.question.topic.name,
          status: statusOf(r.question),
        },
      }));
    }),

  resolveReports: adminProcedure
    .input(
      z.object({
        ids: z.array(z.string()).min(1),
        resolution: z.string().max(500),
        retireQuestion: z.boolean().default(false),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const reports = await ctx.db.questionReport.findMany({ where: { id: { in: input.ids } } });
      await ctx.db.questionReport.updateMany({
        where: { id: { in: input.ids } },
        data: { status: "resolved", resolution: input.resolution.trim() || null, resolvedAt: new Date() },
      });
      if (input.retireQuestion) {
        const qIds = [...new Set(reports.map((r) => r.questionId))];
        await ctx.db.question.updateMany({ where: { id: { in: qIds } }, data: { disabled: true } });
      }
      return { ok: true };
    }),

  // ===================== Konular =====================

  topic: adminProcedure.input(z.object({ id: z.string() })).query(async ({ ctx, input }) => {
    const t = await ctx.db.topic.findUnique({
      where: { id: input.id },
      include: {
        subject: { select: { id: true, name: true, slug: true } },
        _count: { select: { questions: true } },
      },
    });
    if (!t) throw new TRPCError({ code: "NOT_FOUND" });
    const published = await ctx.db.question.count({ where: { topicId: t.id, verified: true, disabled: false } });
    return { ...t, questionCount: t._count.questions, published };
  }),

  topicsOf: adminProcedure.input(z.object({ subjectId: z.string() })).query(async ({ ctx, input }) => {
    const topics = await ctx.db.topic.findMany({
      where: { subjectId: input.subjectId },
      orderBy: { order: "asc" },
      select: {
        id: true,
        name: true,
        slug: true,
        order: true,
        lesson: true,
        lessonDraft: true,
        outcomes: true,
        _count: { select: { questions: { where: { verified: true, disabled: false } } } },
      },
    });
    return topics.map((t) => ({
      id: t.id,
      name: t.name,
      slug: t.slug,
      order: t.order,
      hasLesson: !!t.lesson,
      lessonDraft: t.lessonDraft,
      outcomeCount: t.outcomes.split("\n").filter((o) => o.trim()).length,
      published: t._count.questions,
    }));
  }),

  saveTopic: adminProcedure
    .input(
      z.object({
        id: z.string().optional(),
        subjectId: z.string(),
        name: z.string().trim().min(2).max(100),
        order: z.number().int().min(0).max(999),
        outcomes: z.array(z.string().trim().max(300)).max(60),
        lesson: z.string().max(100000).nullable(),
        lessonDraft: z.boolean(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const data = {
        name: input.name,
        order: input.order,
        outcomes: input.outcomes.filter(Boolean).join("\n"),
        lesson: input.lesson?.trim() || null,
        lessonDraft: input.lessonDraft,
      };
      if (input.id) {
        await ctx.db.topic.update({ where: { id: input.id }, data });
        await refreshPublic(ctx.db, { topicIds: [input.id] });
        return { id: input.id };
      }
      let slug = slugify(input.name);
      for (let i = 2; await ctx.db.topic.findUnique({ where: { subjectId_slug: { subjectId: input.subjectId, slug } } }); i++) {
        slug = `${slugify(input.name)}-${i}`;
      }
      const t = await ctx.db.topic.create({ data: { ...data, subjectId: input.subjectId, slug } });
      await refreshPublic(ctx.db, { topicIds: [t.id] });
      return { id: t.id };
    }),
});
