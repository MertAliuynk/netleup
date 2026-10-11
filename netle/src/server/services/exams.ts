import { TRPCError } from "@trpc/server";

import { db } from "~/server/db";
import { allocateByWeight, type ExamDef } from "~/lib/exams";
import { shuffle } from "~/lib/utils";
import { pickUnseen } from "~/server/services/tests";
import { recordMistakes } from "~/server/services/notebook";

// Süre dolduktan sonra ağ gecikmesi için tanınan pay.
const GRACE_MS = 15_000;

export function examDeadline(test: { createdAt: Date; durationSec: number | null }) {
  return new Date(test.createdAt.getTime() + (test.durationSec ?? 0) * 1000);
}

export function isExpired(test: { createdAt: Date; durationSec: number | null }) {
  return Date.now() > examDeadline(test).getTime() + GRACE_MS;
}

/** Her ders için havuzdaki kullanılabilir soru sayısı. */
export async function poolSizes(subjectSlugs: string[]) {
  const subjects = await db.subject.findMany({
    where: { slug: { in: subjectSlugs } },
    select: {
      slug: true,
      name: true,
      topics: {
        select: {
          _count: { select: { questions: { where: { verified: true, disabled: false } } } },
        },
      },
    },
  });
  return new Map(
    subjects.map((s) => [
      s.slug,
      { name: s.name, available: s.topics.reduce((a, t) => a + t._count.questions, 0) },
    ]),
  );
}

/** Bir dersten, konu ağırlıklarına göre `count` soru seçer. */
async function pickForPart(
  userId: string,
  subjectSlug: string,
  count: number,
  exclude: Set<string>,
) {
  const subject = await db.subject.findUnique({
    where: { slug: subjectSlug },
    include: { topics: { orderBy: { order: "asc" }, select: { id: true, slug: true, order: true } } },
  });
  if (!subject) return { ids: [] as string[], missing: count };

  const allocation = allocateByWeight(subject.slug, subject.topics, count);
  const picked: Array<{ id: string; order: number }> = [];

  // 1) Her konudan ağırlığı kadar, öğrencinin görmediği soru
  for (const [topic, n] of allocation) {
    if (n === 0) continue;
    const ids = (await pickUnseen(userId, topic.id, n + exclude.size)).filter((id) => !exclude.has(id));
    for (const id of ids.slice(0, n)) {
      picked.push({ id, order: topic.order });
      exclude.add(id);
    }
  }

  // 2) Eksik kalırsa aynı dersin diğer konularından görülmemiş sorular, 3) yine eksikse görülmüş sorular
  for (const onlyUnseen of [true, false]) {
    const need = count - picked.length;
    if (need <= 0) break;
    const rows = await db.question.findMany({
      where: {
        topic: { subjectId: subject.id },
        verified: true,
        disabled: false,
        id: { notIn: [...exclude] },
        ...(onlyUnseen ? { testItems: { none: { test: { userId } } } } : {}),
      },
      select: { id: true, topic: { select: { order: true } } },
      take: 500,
    });
    for (const r of shuffle(rows).slice(0, need)) {
      picked.push({ id: r.id, order: r.topic.order });
      exclude.add(r.id);
    }
  }

  // Gerçek sınavlardaki gibi konular müfredat sırasına yakın gelsin.
  picked.sort((a, b) => a.order - b.order);
  return { ids: picked.map((p) => p.id), missing: count - picked.length };
}

export async function buildExam(userId: string, exam: ExamDef) {
  const exclude = new Set<string>();
  const items: Array<{ questionId: string; section: string }> = [];
  const missing: string[] = [];

  for (const section of exam.sections) {
    for (const part of section.parts) {
      const r = await pickForPart(userId, part.subject, part.count, exclude);
      if (r.missing > 0) missing.push(`${part.subject}: ${part.count - r.missing}/${part.count}`);
      items.push(...r.ids.map((questionId) => ({ questionId, section: section.name })));
    }
  }

  if (missing.length) {
    throw new TRPCError({
      code: "PRECONDITION_FAILED",
      message: `Bu deneme için havuzda yeterli soru yok (${missing.join(", ")}).`,
    });
  }

  const test = await db.test.create({
    data: {
      userId,
      title: exam.name,
      mode: "exam",
      kind: "exam",
      examType: exam.id,
      durationSec: exam.durationMin * 60,
      items: {
        create: items.map((it, order) => ({ ...it, order })),
      },
    },
  });
  return test.id;
}

/** Denemeyi bitirir: boşları işaretler, yanlışları deftere ekler. */
export async function finishExam(testId: string) {
  const test = await db.test.findUniqueOrThrow({
    where: { id: testId },
    include: { items: true },
  });
  if (test.status === "finished") return;

  const now = new Date();
  await db.$transaction([
    // Cevaplanmayan sorular boş sayılır (istatistiklere boş olarak girer).
    db.testQuestion.updateMany({
      where: { testId, answeredAt: null },
      data: { answeredAt: now, isCorrect: false, selectedIndex: null },
    }),
    db.test.update({
      where: { id: testId },
      data: { status: "finished", finishedAt: now },
    }),
  ]);

  const wrong = test.items.filter((i) => i.selectedIndex !== null && i.isCorrect === false);
  await recordMistakes(
    test.userId,
    wrong.map((i) => ({ questionId: i.questionId, selectedIndex: i.selectedIndex })),
  );
}
