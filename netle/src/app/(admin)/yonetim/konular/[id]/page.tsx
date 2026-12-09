"use client";

import Link from "next/link";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { ChevronLeft, Plus } from "lucide-react";

import { api } from "~/trpc/react";
import { Markdown } from "~/components/markdown";
import { ErrorBox, Skeleton, Spinner } from "~/components/ui";
import { cn } from "~/lib/utils";
import { RichEditorProvider, RichTextarea, Toolbar } from "../../_components/rich-editor";
import { defaultGroup } from "~/lib/formula-palette";

const LESSON_SKELETON = `Bu konunun özünü iki üç cümleyle anlat. (Bu paragraf Google'da açıklama olarak görünür.)

## Temel kavramlar

> [!TANIM]
> Tanımı buraya yaz.

## Kurallar

> [!FORMÜL]
> $$ $$

## Sık yapılan hatalar

> [!DİKKAT]
> Öğrencilerin en çok yanıldığı nokta.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> Soru metni.

> [!ÇÖZÜM]
> Adım adım çözüm.

> [!İPUCU]
> Sınavda zaman kazandıran kısa yol.

## Özet

> [!ÖZET]
> - Birinci madde
> - İkinci madde
`;

function TopicEditInner() {
  const { id } = useParams<{ id: string }>();
  const isNew = id === "yeni";
  const params = useSearchParams();
  const router = useRouter();
  const utils = api.useUtils();
  const { data } = api.admin.topic.useQuery({ id }, { enabled: !isNew });
  const [name, setName] = useState("");
  const [order, setOrder] = useState(0);
  const [outcomes, setOutcomes] = useState("");
  const [lesson, setLesson] = useState("");
  const [draft, setDraft] = useState(false);
  const [saved, setSaved] = useState(false);
  const subjectId = data?.subjectId ?? params.get("ders") ?? "";

  useEffect(() => {
    if (!data) return;
    setName(data.name);
    setOrder(data.order);
    setOutcomes(data.outcomes);
    setLesson(data.lesson ?? "");
    setDraft(data.lessonDraft);
  }, [data]);

  const save = api.admin.saveTopic.useMutation({
    onSuccess: (r) => {
      void utils.admin.invalidate();
      void utils.content.invalidate();
      setSaved(true);
      if (isNew) router.replace(`/yonetim/konular/${r.id}`);
    },
  });

  if (!isNew && !data) return <Skeleton className="h-96" />;
  const touch = () => setSaved(false);

  return (
    <RichEditorProvider>
      <Link
        href={data ? `/yonetim/konular?ders=${data.subject.slug}` : "/yonetim/konular"}
        className="mb-3 inline-flex items-center gap-1 text-sm font-semibold text-ink-3 hover:text-ink"
      >
        <ChevronLeft className="size-4" />
        {data?.subject.name ?? "Konular"}
      </Link>
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <h1 className="flex-1 text-[28px] font-extrabold tracking-tight">{isNew ? "Yeni konu" : name}</h1>
        {data && (
          <>
            <span className="text-sm text-ink-3">{data.published} yayında / {data.questionCount} soru</span>
            <Link href={`/yonetim/sorular?konu=${data.id}&ders=${data.subjectId}`} className="btn btn-ghost btn-sm">Sorularını gör</Link>
            <Link href={`/yonetim/sorular/yeni?konu=${data.id}`} className="btn btn-secondary btn-sm">
              <Plus className="size-4" />
              Soru ekle
            </Link>
          </>
        )}
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="space-y-4">
          <div className="card grid gap-4 p-5 sm:grid-cols-[1fr_120px]">
            <div>
              <label className="label" htmlFor="n">Konu adı</label>
              <input id="n" className="input" value={name} onChange={(e) => { setName(e.target.value); touch(); }} />
            </div>
            <div>
              <label className="label" htmlFor="o">Sıra</label>
              <input id="o" type="number" min={1} className="input" value={order + 1} onChange={(e) => { setOrder(Math.max(0, Number(e.target.value) - 1)); touch(); }} />
            </div>
            <div className="sm:col-span-2">
              <label className="label" htmlFor="out">Kazanımlar <span className="font-normal text-ink-3">(her satıra bir tane)</span></label>
              <textarea
                id="out"
                className="input h-36 resize-y py-2.5"
                value={outcomes}
                onChange={(e) => { setOutcomes(e.target.value); touch(); }}
                placeholder={"Yaş farkının zamanla değişmemesi\nKat ilişkisi kurulan yaş problemleri"}
              />
              <p className="mt-1 text-xs text-ink-3">Soru editöründe kazanım seçerken ve yapay zekâ ile soru üretirken kullanılır.</p>
            </div>
          </div>

          <Toolbar paletteGroup={defaultGroup(data?.subject.slug, data?.slug)} />
          <div className="card p-5">
            <div className="mb-2 flex items-center justify-between">
              <span className="label mb-0">Konu anlatımı</span>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => {
                  if (lesson.trim() && !confirm("Mevcut anlatımın sonuna iskelet eklensin mi?")) return;
                  setLesson((l) => (l.trim() ? `${l.trim()}\n\n${LESSON_SKELETON}` : LESSON_SKELETON));
                  touch();
                }}
              >
                Anlatım iskeleti ekle
              </button>
            </div>
            <RichTextarea id="lesson" value={lesson} onChange={(v) => { setLesson(v); touch(); }} rows={20} placeholder={"## Temel fikir\n\n..."} />
            <p className="mt-1 text-xs text-ink-3">
              İpucu: Başlıklar için ## kullan. Tanım, dikkat, örnek gibi kutucuklar ve formül/grafik için araç çubuğunu kullan.
              Herkese açık sayfada ilk paragraf Google açıklaması olarak kullanılır; konuyu iki üç cümlede özetlesin.
            </p>
            <label className="mt-3 flex items-center gap-2 text-sm">
              <input type="checkbox" checked={draft} onChange={(e) => { setDraft(e.target.checked); touch(); }} className="accent-[#2756c9]" />
              Taslak (öğrenciye &quot;henüz kontrol edilmedi&quot; uyarısıyla gösterilir)
            </label>
          </div>
          {save.error && <ErrorBox message={save.error.message} />}
          <div className="flex items-center gap-3">
            <button
              className="btn btn-primary"
              disabled={save.isPending || name.trim().length < 2 || !subjectId}
              onClick={() =>
                save.mutate({
                  id: isNew ? undefined : id,
                  subjectId,
                  name,
                  order,
                  outcomes: outcomes.split("\n").map((o) => o.trim()).filter(Boolean),
                  lesson: lesson || null,
                  lessonDraft: draft,
                })
              }
            >
              {save.isPending && <Spinner />}
              Kaydet
            </button>
            {saved && <span className="text-sm font-semibold text-ok-dark">Kaydedildi.</span>}
          </div>
        </div>

        <aside className="xl:sticky xl:top-20 xl:max-h-[calc(100vh-6rem)] xl:self-start xl:overflow-y-auto">
          <div className="eyebrow mb-2">Öğrenci önizlemesi</div>
          <div className={cn("card px-7 py-7", !lesson.trim() && "text-ink-3")}>
            {lesson.trim() ? <Markdown>{lesson}</Markdown> : "Anlatım burada görünecek."}
          </div>
        </aside>
      </div>
    </RichEditorProvider>
  );
}

export default function TopicEditPage() {
  return (
    <Suspense>
      <TopicEditInner />
    </Suspense>
  );
}
