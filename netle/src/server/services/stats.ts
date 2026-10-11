import { db } from "~/server/db";

const dayKeyFmt = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Europe/Istanbul",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

/** İstanbul saatine göre "YYYY-MM-DD". */
export function dayKey(d: Date) {
  return dayKeyFmt.format(d);
}

/** İstanbul'da bugünün başlangıcı (UTC+3, yaz saati yok). */
export function startOfToday() {
  return new Date(`${dayKey(new Date())}T00:00:00+03:00`);
}

export type TopicStat = {
  topicId: string;
  total: number;
  correct: number;
  wrong: number;
  blank: number;
  /** Son 30 cevaba göre doğruluk oranı (0-1). Eksik tespiti bunu kullanır. */
  recentAccuracy: number;
  lastAnsweredAt: Date | null;
};

const RECENT_WINDOW = 30;
export const WEAK_MIN_ANSWERS = 4;
export const WEAK_THRESHOLD = 0.6;

export async function getTopicStats(userId: string) {
  const rows = await db.testQuestion.findMany({
    where: { test: { userId }, answeredAt: { not: null } },
    orderBy: { answeredAt: "desc" },
    select: {
      isCorrect: true,
      selectedIndex: true,
      answeredAt: true,
      question: { select: { topicId: true } },
    },
  });

  const map = new Map<string, TopicStat & { recent: number[] }>();
  for (const r of rows) {
    const id = r.question.topicId;
    let s = map.get(id);
    if (!s) {
      s = {
        topicId: id,
        total: 0,
        correct: 0,
        wrong: 0,
        blank: 0,
        recentAccuracy: 0,
        lastAnsweredAt: r.answeredAt,
        recent: [],
      };
      map.set(id, s);
    }
    s.total++;
    if (r.selectedIndex === null) s.blank++;
    else if (r.isCorrect) s.correct++;
    else s.wrong++;
    if (s.recent.length < RECENT_WINDOW) s.recent.push(r.isCorrect ? 1 : 0);
  }

  const result = new Map<string, TopicStat>();
  for (const [id, { recent, ...s }] of map) {
    s.recentAccuracy = recent.reduce((a, b) => a + b, 0) / recent.length;
    result.set(id, s);
  }
  return result;
}

export function isWeak(s: TopicStat | undefined) {
  return (
    !!s && s.total >= WEAK_MIN_ANSWERS && s.recentAccuracy < WEAK_THRESHOLD
  );
}

export async function getWeakTopics(userId: string, limit = 8) {
  const stats = await getTopicStats(userId);
  const weak = [...stats.values()]
    .filter(isWeak)
    .sort((a, b) => a.recentAccuracy - b.recentAccuracy)
    .slice(0, limit);
  if (weak.length === 0) return [];

  const topics = await db.topic.findMany({
    where: { id: { in: weak.map((w) => w.topicId) } },
    include: { subject: { select: { name: true, slug: true, color: true } } },
  });
  const byId = new Map(topics.map((t) => [t.id, t]));
  return weak.flatMap((w) => {
    const t = byId.get(w.topicId);
    return t ? [{ ...w, topic: t }] : [];
  });
}

export async function getActivity(userId: string, days: number) {
  const since = new Date(startOfToday().getTime() - (days - 1) * 86400000);
  const rows = await db.testQuestion.findMany({
    where: { test: { userId }, answeredAt: { gte: since } },
    select: { answeredAt: true, isCorrect: true },
  });

  const buckets = new Map<string, { solved: number; correct: number }>();
  for (let i = 0; i < days; i++) {
    const d = new Date(since.getTime() + i * 86400000 + 12 * 3600000);
    buckets.set(dayKey(d), { solved: 0, correct: 0 });
  }
  for (const r of rows) {
    const b = buckets.get(dayKey(r.answeredAt!));
    if (!b) continue;
    b.solved++;
    if (r.isCorrect) b.correct++;
  }
  return [...buckets.entries()].map(([day, v]) => ({ day, ...v }));
}

/** Bugün (veya bugün henüz çözmediyse dünden geriye) üst üste soru çözülen gün sayısı. */
export async function getStreak(userId: string) {
  const rows = await db.testQuestion.findMany({
    where: { test: { userId }, answeredAt: { not: null } },
    select: { answeredAt: true },
    orderBy: { answeredAt: "desc" },
    take: 5000,
  });
  const days = new Set(rows.map((r) => dayKey(r.answeredAt!)));
  let streak = 0;
  let cursor = new Date();
  if (!days.has(dayKey(cursor))) cursor = new Date(cursor.getTime() - 86400000);
  while (days.has(dayKey(cursor))) {
    streak++;
    cursor = new Date(cursor.getTime() - 86400000);
  }
  return streak;
}
