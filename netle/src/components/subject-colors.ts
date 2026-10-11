// Ders renkleri. Tailwind'in sınıfları bulabilmesi için tam sınıf adları burada yazılı.
const palette = {
  blue: { dot: "bg-[#2756c9] dark:bg-[#5b89f5]", soft: "bg-[#e8eefc] dark:bg-[#1b2744]", text: "text-[#1b3f9c] dark:text-[#a9c1ff]", bar: "bg-[#2756c9] dark:bg-[#5b89f5]" },
  teal: { dot: "bg-[#0f8b80] dark:bg-[#2bb5a8]", soft: "bg-[#ddf3f0] dark:bg-[#11302d]", text: "text-[#0a6b62] dark:text-[#7fdcd2]", bar: "bg-[#0f8b80] dark:bg-[#2bb5a8]" },
  red: { dot: "bg-[#d1453b] dark:bg-[#ec6a60]", soft: "bg-[#fbe6e3] dark:bg-[#3a1b19]", text: "text-[#a3322a] dark:text-[#ffaaa3]", bar: "bg-[#d1453b] dark:bg-[#ec6a60]" },
  orange: { dot: "bg-[#e0731f] dark:bg-[#f0913f]", soft: "bg-[#fdeedd] dark:bg-[#3a2513]", text: "text-[#a8520f] dark:text-[#ffc08a]", bar: "bg-[#e0731f] dark:bg-[#f0913f]" },
  purple: { dot: "bg-[#7a4fc6] dark:bg-[#9d77e6]", soft: "bg-[#efe8fa] dark:bg-[#271d3d]", text: "text-[#5b37a0] dark:text-[#cbb5ff]", bar: "bg-[#7a4fc6] dark:bg-[#9d77e6]" },
  green: { dot: "bg-[#2f9a52] dark:bg-[#47c06f]", soft: "bg-[#e1f3e7] dark:bg-[#15301e]", text: "text-[#1f7139] dark:text-[#8fe0aa]", bar: "bg-[#2f9a52] dark:bg-[#47c06f]" },
  amber: { dot: "bg-[#c48a0c] dark:bg-[#e2a92b]", soft: "bg-[#fbf0d4] dark:bg-[#33270d]", text: "text-[#8a6008] dark:text-[#f5d27c]", bar: "bg-[#c48a0c] dark:bg-[#e2a92b]" },
  lime: { dot: "bg-[#6a9a1f] dark:bg-[#8ec03c]", soft: "bg-[#edf5dc] dark:bg-[#232f12]", text: "text-[#4c7213] dark:text-[#c3e58a]", bar: "bg-[#6a9a1f] dark:bg-[#8ec03c]" },
  pink: { dot: "bg-[#c8457f] dark:bg-[#e46a9e]", soft: "bg-[#fae6ef] dark:bg-[#381a28]", text: "text-[#97305e] dark:text-[#ffa8cc]", bar: "bg-[#c8457f] dark:bg-[#e46a9e]" },
  slate: { dot: "bg-[#5b6578] dark:bg-[#8a94a8]", soft: "bg-[#eceef2] dark:bg-[#23262e]", text: "text-[#414a5a] dark:text-[#c3c9d6]", bar: "bg-[#5b6578] dark:bg-[#8a94a8]" },
} as const;

export type SubjectColor = keyof typeof palette;

export function subjectColor(color: string) {
  return palette[color as SubjectColor] ?? palette.slate;
}
