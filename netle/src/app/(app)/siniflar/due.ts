/** "3 gün kaldı", "Bugün son gün", "2 gün gecikti" gibi teslim tarihi metni */
export function dueText(dueAt: Date | null) {
  if (!dueAt) return { text: "Süresiz", tone: "muted" as const };
  const ms = new Date(dueAt).getTime() - Date.now();
  const hours = ms / 3600000;
  if (ms < 0) {
    const late = Math.ceil(-hours / 24);
    return { text: late <= 1 ? "Süresi doldu" : `${late} gün gecikti`, tone: "bad" as const };
  }
  if (hours < 24) return { text: `Son ${Math.max(1, Math.ceil(hours))} saat`, tone: "warn" as const };
  const days = Math.ceil(hours / 24);
  return { text: `${days} gün kaldı`, tone: days <= 2 ? ("warn" as const) : ("muted" as const) };
}

export const DUE_TONE = {
  muted: "text-ink-3",
  warn: "text-warn font-bold",
  bad: "text-bad font-bold",
};
