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

const OVERWRITE = process.argv.includes("--uzerine-yaz");
let lessonsWritten = 0;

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

      const existing = await db.topic.findUnique({
        where: { subjectId_slug: { subjectId: subject.id, slug } },
      });
      if (!existing) {
        const created = await db.topic.create({
          data: { subjectId: subject.id, slug, name: t.name, order: ti, outcomes, lesson, lessonDraft: false },
        });
        if (lesson) lessonsWritten++;
        topicIds.set(key, created.id);
        continue;
      }
      // Panelden yapılan düzenlemeler korunur: sadece boş alanlar doldurulur.
      // --uzerine-yaz verilirse dosyadaki ad, sıra, kazanım ve anlatım veritabanına yazılır.
      const data: { name?: string; order?: number; outcomes?: string; lesson?: string; lessonDraft?: boolean } = {};
      if (OVERWRITE) Object.assign(data, { name: t.name, order: ti, outcomes });
      else if (!existing.outcomes.trim() && outcomes) data.outcomes = outcomes;
      if (lesson && (OVERWRITE || !existing.lesson)) {
        data.lesson = lesson;
        data.lessonDraft = false;
        lessonsWritten++;
      }
      if (Object.keys(data).length) await db.topic.update({ where: { id: existing.id }, data });
      topicIds.set(key, existing.id);
    }
  }

  // Başlangıç soruları sadece ilk kurulumda eklenir. Panelden düzenlenmiş bir başlangıç sorusunun
  // eski hali sonraki seed'de tekrar eklenmesin.
  const alreadySeeded = (await db.question.count({ where: { source: "seed" } })) > 0;
  let added = 0;
  for (const q of alreadySeeded ? [] : seedQuestions) {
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
    `${curriculum.length} ders, ${topicCount} konu. ${lessonsWritten} konu anlatımı yazıldı` +
      (OVERWRITE ? " (üzerine yazma açık)" : " (dolu olanlara dokunulmadı)") +
      `. ${added} yeni soru eklendi.`,
  );
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => void db.$disconnect());
