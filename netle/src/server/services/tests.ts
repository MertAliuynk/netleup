import { db } from "~/server/db";
import { aiEnabled } from "~/server/ai/questions";
import { fillTopic } from "~/server/services/question-pool";
import { shuffle } from "~/lib/utils";

type BuildInput = {
  userId: string;
  topicIds: string[];
  count: number;
  difficulty?: 1 | 2 | 3;
  mode: "topic" | "custom" | "weak" | "assignment";
  title: string;
  assignmentId?: string;
};

export function distribute(total: number, buckets: number) {
  const base = Math.floor(total / buckets);
  const extra = total % buckets;
  const order = shuffle([...Array(buckets).keys()]);
  const counts = Array<number>(buckets).fill(base);
  for (let i = 0; i < extra; i++) counts[order[i]!]!++;
  return counts;
}

export async function pickUnseen(
  userId: string,
  topicId: string,
  need: number,
  difficulty?: number,
) {
  const rows = await db.question.findMany({
    where: {
      topicId,
      verified: true,
      disabled: false,
      ...(difficulty ? { difficulty } : {}),
      testItems: { none: { test: { userId } } },
    },
    select: { id: true },
    take: 300,
  });
  return shuffle(rows.map((r) => r.id)).slice(0, need);
}

/** Havuzda yeni soru kalmadıysa kullanıcının en uzun süredir görmediği sorular. */
export async function pickSeen(
  userId: string,
  topicId: string,
  need: number,
  exclude: string[],
) {
  const rows = await db.testQuestion.findMany({
    where: {
      test: { userId },
      question: { topicId, disabled: false },
      questionId: { notIn: exclude },
    },
    orderBy: { answeredAt: "asc" },
    select: { questionId: true },
    take: need * 3,
  });
  return [...new Set(rows.map((r) => r.questionId))].slice(0, need);
}

export async function buildTest(input: BuildInput) {
  const counts = distribute(input.count, input.topicIds.length);
  const picked: string[] = [];
  let generated = 0;
  let reused = 0;

  await Promise.all(
    input.topicIds.map(async (topicId, i) => {
      const need = counts[i]!;
      if (need === 0) return;

      let ids = await pickUnseen(input.userId, topicId, need, input.difficulty);

      if (ids.length < need && aiEnabled()) {
        const added = await fillTopic(
          topicId,
          need - ids.length,
          input.difficulty,
        );
        generated += added;
        ids = await pickUnseen(input.userId, topicId, need, input.difficulty);
      }

      if (ids.length < need && input.difficulty) {
        // Seçilen zorlukta yeterli soru yoksa diğer zorluklardan tamamla.
        const more = (
          await pickUnseen(input.userId, topicId, need)
        ).filter((id) => !ids.includes(id));
        ids.push(...more.slice(0, need - ids.length));
      }

      if (ids.length < need) {
        const seen = await pickSeen(input.userId, topicId, need - ids.length, ids);
        reused += seen.length;
        ids.push(...seen);
      }

      picked.push(...ids);
    }),
  );

  if (picked.length === 0) return null;

  const order = shuffle(picked);
  const test = await db.test.create({
    data: {
      userId: input.userId,
      title: input.title,
      mode: input.mode,
      assignmentId: input.assignmentId,
      items: {
        create: order.map((questionId, idx) => ({ questionId, order: idx })),
      },
    },
  });

  return {
    testId: test.id,
    questionCount: order.length,
    generated,
    reused,
  };
}
