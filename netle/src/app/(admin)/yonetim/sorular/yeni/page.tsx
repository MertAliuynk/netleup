import Link from "next/link";
import { ChevronLeft } from "lucide-react";

import { db } from "~/server/db";
import { QUESTION_TYPES, type QuestionType } from "~/lib/question-meta";
import { QuestionEditor } from "../../_components/question-editor";
import { emptyForm } from "../../_components/editor-form";

export const metadata = { title: "Yeni soru" };

export default async function NewQuestionPage({
  searchParams,
}: {
  searchParams: Promise<{ konu?: string; tip?: string; metin?: string; n?: string }>;
}) {
  const sp = await searchParams;
  // "Kaydet ve yeni soru" aynı ders/konu/tip/metinle devam etsin
  const topic = sp.konu ? await db.topic.findUnique({ where: { id: sp.konu }, select: { id: true, subjectId: true } }) : null;
  const passage = sp.metin ? await db.passage.findUnique({ where: { id: sp.metin } }) : null;
  const type = QUESTION_TYPES.some((t) => t.id === sp.tip) ? (sp.tip as QuestionType) : "standard";

  const initial = emptyForm({
    subjectId: topic?.subjectId ?? passage?.subjectId ?? "",
    topicId: topic?.id ?? "",
    type,
    passageMode: passage ? "shared" : "none",
    passage: passage ? { id: passage.id, title: passage.title, body: passage.body } : null,
    stem: QUESTION_TYPES.find((t) => t.id === type)?.stem ?? "",
    options: [...(QUESTION_TYPES.find((t) => t.id === type)?.options ?? ["", "", "", "", ""])],
  });

  return (
    <>
      <Link href="/yonetim/sorular" className="mb-3 inline-flex items-center gap-1 text-sm font-semibold text-ink-3 hover:text-ink">
        <ChevronLeft className="size-4" />
        Sorular
      </Link>
      <h1 className="mb-5 text-[28px] font-extrabold tracking-tight">Yeni soru</h1>
      <QuestionEditor key={sp.n ?? "new"} initial={initial} />
    </>
  );
}
