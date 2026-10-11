import { db } from "~/server/db";

/**
 * Yanlış (veya boş bırakılan) soruları deftere ekler.
 * Daha önce "üstünden geçildi" işaretlenmiş bir soru tekrar yanlış yapılırsa tik kaldırılır.
 */
export async function recordMistakes(
  userId: string,
  items: Array<{ questionId: string; selectedIndex: number | null }>,
) {
  for (const it of items) {
    await db.notebookEntry.upsert({
      where: { userId_questionId: { userId, questionId: it.questionId } },
      create: { userId, questionId: it.questionId, selectedIndex: it.selectedIndex },
      update: { selectedIndex: it.selectedIndex, reviewedAt: null, reviewMethod: null },
    });
  }
}

/** Defterdeki bir soru tekrar çözülüp doğru yapılırsa otomatik tiklenir. */
export async function markRetried(userId: string, questionId: string) {
  await db.notebookEntry.updateMany({
    where: { userId, questionId, reviewedAt: null },
    data: { reviewedAt: new Date(), reviewMethod: "retry" },
  });
}
