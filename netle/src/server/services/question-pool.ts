import { createHash } from "node:crypto";

import { Prisma } from "../../../generated/prisma";
import { db } from "~/server/db";
import {
  aiEnabled,
  generateVerifiedQuestions,
  type DraftQuestion,
} from "~/server/ai/questions";
import { shuffle } from "~/lib/utils";
import { codePrefix } from "~/lib/question-meta";

const BATCH_SIZE = 5;
const MAX_PARALLEL = 4;

export function stemHash(stem: string) {
  const normalized = stem
    .toLocaleLowerCase("tr")
    .replace(/\s+/g, " ")
    .replace(/[.,;:!?'"`]/g, "")
    .trim();
  return createHash("sha256").update(normalized).digest("hex");
}

/**
 * Elle girilen sorular için: kök + şıklar + (varsa) ortak metin birlikte.
 * Paragraf sorularında "Bu parçada asıl anlatılmak istenen..." gibi kökler tekrar ettiği için sadece kök yetmez.
 */
export function contentHash(stem: string, options: string[], passageId?: string | null) {
  return stemHash([passageId ?? "", stem, ...options].join("␟"));
}

/** Konu için sıradaki okunabilir kod: TMAT-15-0042 */
export async function nextCode(topicId: string) {
  const topic = await db.topic.findUniqueOrThrow({
    where: { id: topicId },
    select: { order: true, subject: { select: { slug: true } } },
  });
  const prefix = codePrefix(topic.subject.slug, topic.order);
  const last = await db.question.findFirst({
    where: { code: { startsWith: prefix } },
    orderBy: { code: "desc" },
    select: { code: true },
  });
  const n = last?.code ? Number(last.code.slice(prefix.length)) + 1 : 1;
  return `${prefix}${String(n).padStart(4, "0")}`;
}

/** Kodu olmayan eski sorulara kod verir (seed sonrası çalışır). */
export async function backfillCodes() {
  const rows = await db.question.findMany({
    where: { code: null },
    orderBy: { createdAt: "asc" },
    select: { id: true, topicId: true },
  });
  for (const r of rows) {
    await db.question.update({ where: { id: r.id }, data: { code: await nextCode(r.topicId) } });
  }
  return rows.length;
}

export async function saveQuestion(
  topicId: string,
  q: DraftQuestion,
  source: "ai" | "seed",
) {
  const hash = stemHash(q.stem);
  if (await db.question.findUnique({ where: { stemHash: hash }, select: { id: true } })) {
    return false;
  }
  try {
    await db.question.create({
      data: {
        topicId,
        code: await nextCode(topicId),
        stem: q.stem,
        options: JSON.stringify(q.options),
        correctIndex: q.correctIndex,
        solution: q.solution,
        distractors: JSON.stringify(q.distractors),
        outcome: q.outcome || null,
        difficulty: q.difficulty,
        source,
        stemHash: hash,
        verified: true,
      },
    });
    return true;
  } catch (e) {
    // Aynı soru zaten varsa (stemHash unique) sessizce geç.
    if (
      e instanceof Prisma.PrismaClientKnownRequestError &&
      e.code === "P2002"
    ) {
      return false;
    }
    throw e;
  }
}

async function runLimited<T>(tasks: Array<() => Promise<T>>, limit: number) {
  const results: PromiseSettledResult<T>[] = [];
  for (let i = 0; i < tasks.length; i += limit) {
    const chunk = tasks.slice(i, i + limit);
    results.push(...(await Promise.allSettled(chunk.map((t) => t()))));
  }
  return results;
}

/**
 * Konu için yeni sorular üretip doğrulanmış olanları havuza ekler.
 * Eklenen soru sayısını döner.
 */
export async function fillTopic(
  topicId: string,
  count: number,
  difficulty?: 1 | 2 | 3,
) {
  if (!aiEnabled() || count <= 0) return 0;

  const topic = await db.topic.findUniqueOrThrow({
    where: { id: topicId },
    include: { subject: true },
  });

  const [exampleRows, recentRows] = await Promise.all([
    db.question.findMany({
      where: { topicId, verified: true, disabled: false },
      orderBy: [{ source: "desc" }, { createdAt: "asc" }], // önce elle yazılmış (seed) sorular
      take: 12,
      select: { stem: true, options: true, correctIndex: true },
    }),
    db.question.findMany({
      where: { topicId },
      orderBy: { createdAt: "desc" },
      take: 30,
      select: { stem: true },
    }),
  ]);

  const examples = shuffle(exampleRows)
    .slice(0, 3)
    .map((q) => ({
      stem: q.stem,
      options: JSON.parse(q.options) as string[],
      correctIndex: q.correctIndex,
    }));
  const avoid = recentRows.map((r) =>
    r.stem.replace(/\s+/g, " ").slice(0, 160),
  );
  const outcomes = topic.outcomes
    .split("\n")
    .map((o) => o.trim())
    .filter(Boolean);

  // Doğrulamada elenenleri telafi etmek için biraz fazla iste.
  const target = Math.ceil(count * 1.3);
  const batches: number[] = [];
  for (let left = target; left > 0; left -= BATCH_SIZE) {
    batches.push(Math.min(BATCH_SIZE, left));
  }

  const results = await runLimited(
    batches.map(
      (n) => () =>
        generateVerifiedQuestions({
          subjectName: topic.subject.name,
          topicName: topic.name,
          outcomes,
          count: n,
          difficulty,
          examples,
          avoid,
        }),
    ),
    MAX_PARALLEL,
  );

  let saved = 0;
  for (const r of results) {
    if (r.status === "rejected") {
      console.error("[soru-uretimi]", topic.name, r.reason);
      continue;
    }
    for (const q of r.value.accepted) {
      if (await saveQuestion(topicId, q, "ai")) saved++;
    }
  }
  return saved;
}
