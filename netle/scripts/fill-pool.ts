// Soru havuzunu önceden doldurur. Böylece öğrenciler test oluştururken beklemez.
//
//   npm run pool:fill -- --subject tyt-matematik --min 20
//   npm run pool:fill -- --subject tyt-matematik --topic yas-problemleri --min 40
//
// --min: her konuda en az kaç doğrulanmış soru olsun (varsayılan 20)

import { db } from "~/server/db";
import { aiEnabled } from "~/server/ai/questions";
import { fillTopic } from "~/server/services/question-pool";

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
  const topicSlug = arg("topic");
  const min = Number(arg("min") ?? 20);

  const topics = await db.topic.findMany({
    where: {
      ...(subjectSlug ? { subject: { slug: subjectSlug } } : {}),
      ...(topicSlug ? { slug: topicSlug } : {}),
    },
    include: {
      subject: { select: { name: true } },
      _count: { select: { questions: { where: { verified: true, disabled: false } } } },
    },
    orderBy: [{ subject: { order: "asc" } }, { order: "asc" }],
  });

  if (topics.length === 0) {
    console.error("Eşleşen konu bulunamadı.");
    process.exit(1);
  }

  for (const t of topics) {
    const missing = min - t._count.questions;
    if (missing <= 0) {
      console.log(`✓ ${t.subject.name} / ${t.name}: ${t._count.questions} soru, yeterli`);
      continue;
    }
    process.stdout.write(`… ${t.subject.name} / ${t.name}: ${missing} soru üretiliyor... `);
    const added = await fillTopic(t.id, missing);
    console.log(`${added} soru eklendi`);
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => void db.$disconnect());
