// Müfredatı, elle yazılmış konu anlatımlarını ve başlangıç sorularını veritabanına yükler.
// Tekrar çalıştırmak güvenli: var olan kayıtları günceller, aynı soruyu iki kez eklemez.
//   npm run db:seed

import { db } from "~/server/db";
import { backfillCodes, saveQuestion } from "~/server/services/question-pool";
import { LETTERS, shuffle } from "~/lib/utils";
import { curriculum, slugify } from "./data/curriculum";
import { lessons } from "./data/lessons";
import { seedQuestions } from "./data/questions";

// Adı değişen konular: eski adres → yeni adres. Konu (soruları ve anlatımıyla) taşınır, kopyası oluşmaz.
const RENAMED: Record<string, string> = {
  "ayt-matematik/logaritma": "ayt-matematik/ustel-ve-logaritmik-fonksiyonlar",
};

async function migrateRenamed() {
  for (const [from, to] of Object.entries(RENAMED)) {
    const [subjectSlug, fromSlug] = from.split("/") as [string, string];
    const toSlug = to.split("/")[1]!;
    const subject = await db.subject.findUnique({ where: { slug: subjectSlug } });
    if (!subject) continue;
    const old = await db.topic.findUnique({ where: { subjectId_slug: { subjectId: subject.id, slug: fromSlug } } });
    const exists = await db.topic.findUnique({ where: { subjectId_slug: { subjectId: subject.id, slug: toSlug } } });
    if (old && !exists) await db.topic.update({ where: { id: old.id }, data: { slug: toSlug } });
  }
}

async function main() {
  await migrateRenamed();
  const topicIds = new Map<string, string>();

  for (const [si, s] of curriculum.entries()) {
    const subject = await db.subject.upsert({
      where: { slug: s.slug },
      create: { slug: s.slug, name: s.name, exam: s.exam, color: s.color, order: si },
      update: { name: s.name, exam: s.exam, color: s.color, order: si },
    });

    for (const [ti, t] of s.topics.entries()) {
      const slug = slugify(t.name);
      const key = `${s.slug}/${slug}`;
      const lesson = lessons[key];
      const outcomes = (t.outcomes ?? []).join("\n");

      const topic = await db.topic.upsert({
        where: { subjectId_slug: { subjectId: subject.id, slug } },
        create: {
          subjectId: subject.id,
          slug,
          name: t.name,
          order: ti,
          outcomes,
          lesson,
          lessonDraft: false,
        },
        update: {
          name: t.name,
          order: ti,
          outcomes,
          ...(lesson ? { lesson, lessonDraft: false } : {}),
        },
      });
      topicIds.set(key, topic.id);
    }
  }

  let added = 0;
  for (const q of seedQuestions) {
    const topicId = topicIds.get(q.topic);
    if (!topicId) {
      console.warn(`Konu bulunamadı: ${q.topic}`);
      continue;
    }
    const correctOriginal = LETTERS.indexOf(q.correct);
    const order = shuffle([0, 1, 2, 3, 4]);
    const ok = await saveQuestion(
      topicId,
      {
        stem: q.stem.trim(),
        options: order.map((i) => q.options[i]!),
        correctIndex: order.indexOf(correctOriginal),
        solution: q.solution.trim(),
        distractors: order.map((i) =>
          i === correctOriginal ? "" : (q.notes?.[LETTERS[i]!] ?? ""),
        ),
        outcome: q.outcome,
        difficulty: q.difficulty,
      },
      "seed",
    );
    if (ok) added++;
  }

  const coded = await backfillCodes();
  if (coded) console.log(`${coded} soruya kod verildi.`);

  const topicCount = curriculum.reduce((a, s) => a + s.topics.length, 0);
  console.log(
    `${curriculum.length} ders, ${topicCount} konu, ${Object.keys(lessons).length} konu anlatımı yüklendi. ${added} yeni soru eklendi.`,
  );
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => void db.$disconnect());
