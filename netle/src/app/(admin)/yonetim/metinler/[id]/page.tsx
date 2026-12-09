"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronLeft, Plus, Trash2 } from "lucide-react";

import { api } from "~/trpc/react";
import { InlineMarkdown, Markdown } from "~/components/markdown";
import { ErrorBox, Skeleton, Spinner } from "~/components/ui";
import { STATUS_LABEL } from "~/lib/question-meta";
import { RichEditorProvider, RichTextarea, Toolbar } from "../../_components/rich-editor";

export default function PassageEditPage() {
  const { id } = useParams<{ id: string }>();
  const isNew = id === "yeni";
  const router = useRouter();
  const utils = api.useUtils();
  const tree = api.admin.tree.useQuery();
  const { data } = api.admin.passage.useQuery({ id }, { enabled: !isNew });
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [subjectId, setSubjectId] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (data) {
      setTitle(data.title);
      setBody(data.body);
      setSubjectId(data.subjectId ?? "");
    }
  }, [data]);

  const save = api.admin.savePassage.useMutation({
    onSuccess: (r) => {
      void utils.admin.invalidate();
      setSaved(true);
      if (isNew) router.replace(`/yonetim/metinler/${r.id}`);
    },
  });
  const del = api.admin.deletePassage.useMutation({ onSuccess: () => router.push("/yonetim/metinler") });

  if (!isNew && !data) return <Skeleton className="h-96" />;

  return (
    <RichEditorProvider>
      <Link href="/yonetim/metinler" className="mb-3 inline-flex items-center gap-1 text-sm font-semibold text-ink-3 hover:text-ink">
        <ChevronLeft className="size-4" />
        Ortak metinler
      </Link>
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <h1 className="flex-1 text-[28px] font-extrabold tracking-tight">{isNew ? "Yeni ortak metin" : title}</h1>
        {!isNew && (
          <>
            <Link href={`/yonetim/sorular/yeni?metin=${id}&tip=paragraph`} className="btn btn-secondary btn-sm">
              <Plus className="size-4" />
              Bu metne soru ekle
            </Link>
            <button
              onClick={() => confirm("Metin silinsin mi?") && del.mutate({ id })}
              className="btn btn-ghost btn-sm text-bad"
            >
              <Trash2 className="size-4" />
              Sil
            </button>
          </>
        )}
      </div>
      {del.error && <div className="mb-4"><ErrorBox message={del.error.message} /></div>}

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_520px]">
        <div className="space-y-4">
          <div className="card grid gap-4 p-5 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="t">Kısa başlık <span className="font-normal text-ink-3">(öğrenci görmez)</span></label>
              <input id="t" className="input" value={title} onChange={(e) => { setTitle(e.target.value); setSaved(false); }} />
            </div>
            <div>
              <label className="label" htmlFor="s">Ders</label>
              <select id="s" className="input" value={subjectId} onChange={(e) => { setSubjectId(e.target.value); setSaved(false); }}>
                <option value="">Belirtilmedi</option>
                {tree.data?.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
            </div>
          </div>
          <Toolbar />
          <div className="card p-5">
            <RichTextarea
              id="body"
              label="Metin"
              value={body}
              onChange={(v) => { setBody(v); setSaved(false); }}
              rows={14}
              placeholder="Paragraf, şiir, tablo… Numaralı cümleler için {I} {II}, boşluk için [[ ]]."
            />
          </div>
          {save.error && <ErrorBox message={save.error.message} />}
          <div className="flex items-center gap-3">
            <button
              className="btn btn-primary"
              disabled={save.isPending || title.trim().length < 2 || body.trim().length < 10}
              onClick={() => save.mutate({ id: isNew ? undefined : id, title, body, subjectId: subjectId || null })}
            >
              {save.isPending && <Spinner />}
              Kaydet
            </button>
            {saved && <span className="text-sm font-semibold text-ok-dark">Kaydedildi. Bağlı sorularda da güncellendi.</span>}
          </div>

          {data && data.questions.length > 0 && (
            <section className="card p-5">
              <h2 className="mb-3 font-extrabold">Bu metne bağlı sorular ({data.questions.length})</h2>
              <div className="divide-y divide-line">
                {data.questions.map((q, i) => (
                  <Link key={q.id} href={`/yonetim/sorular/${q.id}`} className="flex gap-3 py-2.5 text-sm hover:bg-paper">
                    <span className="w-5 font-bold text-ink-3">{i + 1}.</span>
                    <span className="font-mono font-bold">{q.code}</span>
                    <span className="min-w-0 flex-1 truncate text-ink-2"><InlineMarkdown>{q.stem}</InlineMarkdown></span>
                    <span className="text-xs text-ink-3">{STATUS_LABEL[q.status]}</span>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>

        <aside className="xl:sticky xl:top-20 xl:self-start">
          <div className="eyebrow mb-2">Önizleme</div>
          <div className="card px-6 py-5">
            {body.trim() ? <Markdown className="prose-question">{body}</Markdown> : <p className="text-ink-3">Metin burada görünecek.</p>}
          </div>
        </aside>
      </div>
    </RichEditorProvider>
  );
}
