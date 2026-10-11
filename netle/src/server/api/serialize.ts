export type ItemWithQuestion = {
  id: string;
  order: number;
  section: string | null;
  flagged: boolean;
  selectedIndex: number | null;
  isCorrect: boolean | null;
  answeredAt: Date | null;
  question: {
    id: string;
    stem: string;
    options: string;
    correctIndex: number;
    solution: string;
    distractors: string;
    difficulty: number;
    topic: { name: string; slug: string; subject: { name: string; slug: string } };
  };
};

export const itemInclude = {
  question: {
    include: {
      topic: {
        select: {
          name: true,
          slug: true,
          subject: { select: { name: true, slug: true } },
        },
      },
    },
  },
} as const;

/**
 * Doğru cevap ve çözüm sadece şu durumlarda istemciye gönderilir:
 * - test bitmişse, ya da
 * - pratik testte soru cevaplanmışsa.
 * Denemede (exam) sınav bitene kadar ASLA gönderilmez; isCorrect de gizlenir.
 */
export function serializeItem(
  item: ItemWithQuestion,
  opts: { finished: boolean; kind: string },
) {
  const q = item.question;
  const answered = item.answeredAt !== null;
  const show = opts.finished || (opts.kind === "practice" && answered);
  const distractors = JSON.parse(q.distractors) as string[];
  const note =
    item.selectedIndex !== null ? distractors[item.selectedIndex]?.trim() : undefined;
  return {
    id: item.id,
    order: item.order,
    section: item.section,
    flagged: item.flagged,
    questionId: q.id,
    stem: q.stem,
    options: JSON.parse(q.options) as string[],
    difficulty: q.difficulty,
    topicName: q.topic.name,
    topicSlug: q.topic.slug,
    subjectName: q.topic.subject.name,
    subjectSlug: q.topic.subject.slug,
    answered,
    selectedIndex: item.selectedIndex,
    isCorrect: show ? item.isCorrect : null,
    correctIndex: show ? q.correctIndex : null,
    solution: show ? q.solution : null,
    // Boş not ("") gönderilmesin.
    feedback: show && !item.isCorrect && note ? note : null,
  };
}
