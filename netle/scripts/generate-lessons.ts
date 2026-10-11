// Konu anlatımı olmayan konular için yapay zekâ ile TASLAK anlatım üretir.
// Taslaklar sitede "kontrol ediliyor" etiketiyle görünür. Kontrol ettikten sonra
// prisma/data/lessons.ts dosyasına taşıyabilir ya da veritabanında lessonDraft=false yapabilirsin.
//
//   npm run lessons:generate -- --subject tyt-matematik
//   npm run lessons:generate -- --subject tyt-fizik --limit 3

import { db } from "~/server/db";
import { aiEnabled, generateLessonDraft } from "~/server/ai/questions";

function arg(name: string) {
  const i = process.argv.indexOf(`--${name}`);
  return i >= 0 ? process.argv[i + 1] : undefined;
}

async function main() {
  if (!aiEnabled()) {
    console.error("ANTHROPIC_API_KEY ayarlı değil. .env dosyasına ekle.");
    process.exit(1);
  }

  const subjectSlug = arg("subject");
  const limit = Number(arg("limit") ?? 100);

  const topics = await db.topic.findMany({
    where: {
      lesson: null,
      ...(subjectSlug ? { subject: { slug: subjectSlug } } : {}),
    },
    include: { subject: { select: { name: true } } },
    orderBy: [{ subject: { order: "asc" } }, { order: "asc" }],
    take: limit,
  });

  for (const t of topics) {
    process.stdout.write(`… ${t.subject.name} / ${t.name} ... `);
    try {
      const lesson = await generateLessonDraft({
        subjectName: t.subject.name,
        topicName: t.name,
        outcomes: t.outcomes.split("\n").filter(Boolean),
      });
      await db.topic.update({
        where: { id: t.id },
        data: { lesson, lessonDraft: true },
      });
      console.log("tamam");
    } catch (e) {
      console.log("hata:", e instanceof Error ? e.message : e);
    }
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => void db.$disconnect());
