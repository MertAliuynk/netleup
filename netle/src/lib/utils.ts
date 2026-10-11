export const LETTERS = ["A", "B", "C", "D", "E"] as const;
export type Letter = (typeof LETTERS)[number];

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function shuffle<T>(items: readonly T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j]!, arr[i]!];
  }
  return arr;
}

/** YKS neti: her 4 yanlış 1 doğruyu götürür. */
export function calcNet(correct: number, wrong: number) {
  return Math.round((correct - wrong / 4) * 100) / 100;
}

export function formatNet(net: number) {
  return net.toLocaleString("tr-TR", { maximumFractionDigits: 2 });
}

export function percent(part: number, total: number) {
  if (total === 0) return 0;
  return Math.round((part / total) * 100);
}

const dateFmt = new Intl.DateTimeFormat("tr-TR", {
  day: "numeric",
  month: "long",
  timeZone: "Europe/Istanbul",
});
const dateTimeFmt = new Intl.DateTimeFormat("tr-TR", {
  day: "numeric",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Europe/Istanbul",
});

export function formatDate(d: Date) {
  return dateFmt.format(d);
}

export function formatDateTime(d: Date) {
  return dateTimeFmt.format(d);
}

export const DIFFICULTY_LABEL: Record<number, string> = {
  1: "Kolay",
  2: "Orta",
  3: "Zor",
};

export const FIELD_LABEL: Record<string, string> = {
  SAY: "Sayısal",
  EA: "Eşit Ağırlık",
  SOZ: "Sözel",
  DIL: "Dil",
};
