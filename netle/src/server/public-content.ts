import "server-only";

import { cache } from "react";

import { db } from "~/server/db";

// Herkese açık (SEO) sayfaların verisi. Sadece yayındaki sorular ve kontrol edilmiş içerik kullanılır.

const published = { verified: true, disabled: false } as const;

export const getPublicSubjects = cache(async () => {
  const subjects = await db.subject.findMany({
    orderBy: { order: "asc" },
    include: {
      topics: {
        orderBy: { order: "asc" },
        select: {
          slug: true,
          id: true,
          name: true,
          lessonDraft: true,
          updatedAt: true,
          _count: { select: { questions: { where: published } } },
        },
      },
    },
  });
  const withLesson = new Set(
    (await db.topic.findMany({ where: { lesson: { not: null } }, select: { id: true } })).map((t) => t.id),
  );
  return subjects.map((s) => ({
    slug: s.slug,
    name: s.name,
    exam: s.exam,
    color: s.color,
    topics: s.topics.map((t) => ({
      slug: t.slug,
      name: t.name,
      hasLesson: withLesson.has(t.id),
      // Taslak (kontrol edilmemiş) anlatımlar dizine eklenmez
      indexable: withLesson.has(t.id) && !t.lessonDraft,
      questionCount: t._count.questions,
      updatedAt: t.updatedAt,
    })),
  }));
});

export const getPublicSubject = cache(async (slug: string) => {
  const all = await getPublicSubjects();
  return all.find((s) => s.slug === slug) ?? null;
});

export const getPublicTopic = cache(async (subjectSlug: string, topicSlug: string) => {
  const subject = await db.subject.findUnique({
    where: { slug: subjectSlug },
    include: { topics: { orderBy: { order: "asc" }, select: { id: true, slug: true, name: true } } },
  });
  if (!subject) return null;
  const topic = await db.topic.findUnique({
    where: { subjectId_slug: { subjectId: subject.id, slug: topicSlug } },
  });
  if (!topic) return null;

  // Örnek sorular: önce editörün elle girdikleri, sonra başlangıç soruları, en son yapay zekâ; en fazla 3
  const SOURCE_RANK: Record<string, number> = { manual: 0, seed: 1, ai: 2 };
  const candidates = await db.question.findMany({
    where: { topicId: topic.id, ...published, solution: { not: "" } },
    orderBy: { createdAt: "asc" },
    take: 30,
    include: { passage: { select: { body: true } } },
  });
  const questions = candidates
    .sort((a, b) => (SOURCE_RANK[a.source] ?? 3) - (SOURCE_RANK[b.source] ?? 3))
    .slice(0, 3);
  const questionCount = await db.question.count({ where: { topicId: topic.id, ...published } });
  const lessonIds = new Set(
    (await db.topic.findMany({ where: { subjectId: subject.id, lesson: { not: null } }, select: { id: true } })).map((t) => t.id),
  );

  const idx = subject.topics.findIndex((t) => t.slug === topic.slug);
  return {
    subject: { slug: subject.slug, name: subject.name, exam: subject.exam, color: subject.color },
    topic: {
      slug: topic.slug,
      name: topic.name,
      lesson: topic.lesson,
      lessonDraft: topic.lessonDraft,
      outcomes: topic.outcomes.split("\n").map((o) => o.trim()).filter(Boolean),
      updatedAt: topic.updatedAt,
    },
    questionCount,
    questions: questions.map((q) => ({
      id: q.id,
      code: q.code,
      passage: q.passage?.body ?? null,
      stem: q.stem,
      options: JSON.parse(q.options) as string[],
      correctIndex: q.correctIndex,
      solution: q.solution,
      altSolution: q.altSolution,
    })),
    prev: idx > 0 ? subject.topics[idx - 1]! : null,
    next: idx >= 0 && idx < subject.topics.length - 1 ? subject.topics[idx + 1]! : null,
    siblings: subject.topics.filter((t) => t.slug !== topic.slug && lessonIds.has(t.id)).slice(0, 12),
  };
});
