"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { FileText, Flag, Plus, Search } from "lucide-react";

import { api } from "~/trpc/react";
import { InlineMarkdown } from "~/components/markdown";
import { EmptyState, ErrorBox, Skeleton } from "~/components/ui";
import { subjectColor } from "~/components/subject-colors";
import { accuracyTone } from "~/components/ui";
import { cn, DIFFICULTY_LABEL, formatDateTime } from "~/lib/utils";
import { QUESTION_TYPES, STATUS_LABEL, typeDef, type QuestionStatus } from "~/lib/question-meta";

const STATUS_CLS = {
  draft: "bg-paper-2 text-ink-2",
  published: "bg-ok-soft text-ok-dark",
  retired: "bg-bad-soft text-bad-dark",
};

export function QuestionListView() {
  const router = useRouter();
  const params = useSearchParams();
  const tree = api.admin.tree.useQuery();
  const utils = api.useUtils();

  // Filtreler adres çubuğunda tutulur: sayfa yenilense de, geri dönülse de kalır
  const get = (k: string) => params.get(k) ?? undefined;
  const filters = {
    subjectId: get("ders"),
    topicId: get("konu"),
    status: get("durum") as QuestionStatus | undefined,
    type: get("tip"),
    difficulty: get("zorluk") ? Number(get("zorluk")) : undefined,
    source: get("kaynak"),
    search: get("ara"),
    reported: get("bildirim") === "1" ? true : undefined,
    passageId: get("metin"),
    page: Number(get("sayfa") ?? 1),
  };
  const { data, isLoading } = api.admin.questions.useQuery(filters);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [search, setSearch] = useState(filters.search ?? "");

  const setStatus = api.admin.setStatus.useMutation({
    onSuccess: () => {
      setSelected(new Set());
      void utils.admin.invalidate();
    },
  });

  function setParam(patch: Record<string, string | undefined>) {
    const p = new URLSearchParams(params.toString());
    for (const [k, v] of Object.entries(patch)) {
      if (v) p.set(k, v);
      else p.delete(k);
    }
    if (!("sayfa" in patch)) p.delete("sayfa");
    router.replace(`/yonetim/sorular?${p.toString()}`);
  }

  useEffect(() => {
    const t = setTimeout(() => {
      if ((filters.search ?? "") !== search) setParam({ ara: search || undefined });
    }, 400);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  const subject = tree.data?.find((s) => s.id === filters.subjectId);
  const allOnPage = data?.rows.length ? data.rows.every((r) => selected.has(r.id)) : false;

  return (
    <>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-[28px] font-extrabold tracking-tight">Sorular</h1>
          <p className="text-sm text-ink-3">{data ? `${data.total.toLocaleString("tr-TR")} soru` : "…"}</p>
        </div>
        <Link
          href={`/yonetim/sorular/yeni${filters.topicId ? `?konu=${filters.topicId}` : ""}`}
          className="btn btn-primary"
        >
          <Plus className="size-4" strokeWidth={3} />
          Yeni soru
        </Link>
      </div>

      {/* ---------- Filtreler ---------- */}
      <div className="card mb-4 grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-8">
        <div className="relative sm:col-span-2">
          <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-ink-3" />
          <input
            className="input pl-9"
            placeholder="Kod, kök veya şık içinde ara"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select className="input" value={filters.subjectId ?? ""} onChange={(e) => setParam({ ders: e.target.value || undefined, konu: undefined })}>
          <option value="">Tüm dersler</option>
          {tree.data?.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
        <select className="input" value={filters.topicId ?? ""} disabled={!subject} onChange={(e) => setParam({ konu: e.target.value || undefined })}>
          <option value="">Tüm konular</option>
          {subject?.topics.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
        </select>
        <select className="input" value={filters.status ?? ""} onChange={(e) => setParam({ durum: e.target.value || undefined })}>
          <option value="">Tüm durumlar</option>
          {(Object.keys(STATUS_LABEL) as QuestionStatus[]).map((s) => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}
        </select>
        <select className="input" value={filters.type ?? ""} onChange={(e) => setParam({ tip: e.target.value || undefined })}>
          <option value="">Tüm tipler</option>
          {QUESTION_TYPES.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
        </select>
        <select className="input" value={filters.difficulty ?? ""} onChange={(e) => setParam({ zorluk: e.target.value || undefined })}>
          <option value="">Tüm zorluklar</option>
          {[1, 2, 3].map((d) => <option key={d} value={d}>{DIFFICULTY_LABEL[d]}</option>)}
        </select>
        <select className="input" value={filters.source ?? ""} onChange={(e) => setParam({ kaynak: e.target.value || undefined })}>
          <option value="">Tüm kaynaklar</option>
          <option value="manual">Elle girilen</option>
          <option value="ai">Yapay zekâ</option>
          <option value="seed">Başlangıç</option>
        </select>
        <label className="flex items-center gap-2 text-sm font-semibold text-ink-2 sm:col-span-2 lg:col-span-1">
          <input type="checkbox" checked={!!filters.reported} onChange={(e) => setParam({ bildirim: e.target.checked ? "1" : undefined })} className="accent-[#2756c9]" />
          Bildirimi olanlar
        </label>
      </div>

      {/* ---------- Toplu işlem ---------- */}
      {selected.size > 0 && (
        <div className="mb-3 flex flex-wrap items-center gap-2 rounded-xl border-2 border-brand bg-brand-soft px-4 py-2.5">
          <span className="text-sm font-bold">{selected.size} soru seçili</span>
          <span className="flex-1" />
          {(["published", "draft", "retired"] as const).map((s) => (
            <button
              key={s}
              onClick={() => setStatus.mutate({ ids: [...selected], status: s })}
              disabled={setStatus.isPending}
              className="btn btn-secondary btn-sm"
            >
              {s === "published" ? "Yayınla" : s === "draft" ? "Taslağa al" : "Emekliye ayır"}
            </button>
          ))}
          <button onClick={() => setSelected(new Set())} className="btn btn-ghost btn-sm">Seçimi temizle</button>
        </div>
      )}
      {setStatus.error && <div className="mb-3"><ErrorBox message={setStatus.error.message} /></div>}

      {/* ---------- Tablo ---------- */}
      {isLoading || !data ? (
        <Skeleton className="h-96" />
      ) : data.rows.length === 0 ? (
        <EmptyState
          title="Soru bulunamadı"
          action={<Link href="/yonetim/sorular/yeni" className="btn btn-primary btn-sm">Yeni soru ekle</Link>}
        />
      ) : (
        <div className="card overflow-hidden">
          <div className="hidden grid-cols-[28px_130px_minmax(0,1fr)_180px_90px_90px_80px] gap-3 border-b border-line bg-paper px-4 py-2.5 text-xs font-bold tracking-wide text-ink-3 uppercase lg:grid">
            <input
              type="checkbox"
              checked={allOnPage}
              onChange={() =>
                setSelected((prev) => {
                  const next = new Set(prev);
                  data.rows.forEach((r) => (allOnPage ? next.delete(r.id) : next.add(r.id)));
                  return next;
                })
              }
              className="accent-[#2756c9]"
              aria-label="Sayfadakilerin hepsini seç"
            />
            <span>Kod</span>
            <span>Soru</span>
            <span>Konu</span>
            <span>Durum</span>
            <span className="text-right">Başarı</span>
            <span className="text-right">Güncelleme</span>
          </div>
          <div className="divide-y divide-line">
            {data.rows.map((r) => {
              const c = subjectColor(r.color);
              const tone = accuracyTone(r.accuracy);
              return (
                <div
                  key={r.id}
                  className={cn(
                    "grid grid-cols-[28px_minmax(0,1fr)] items-start gap-x-3 gap-y-1 px-4 py-3 hover:bg-paper lg:grid-cols-[28px_130px_minmax(0,1fr)_180px_90px_90px_80px] lg:items-center",
                    selected.has(r.id) && "bg-brand-soft/50",
                  )}
                >
                  <input
                    type="checkbox"
                    checked={selected.has(r.id)}
                    onChange={() =>
                      setSelected((prev) => {
                        const next = new Set(prev);
                        if (next.has(r.id)) next.delete(r.id);
                        else next.add(r.id);
                        return next;
                      })
                    }
                    className="mt-1 accent-[#2756c9] lg:mt-0"
                    aria-label={`${r.code} seç`}
                  />
                  <Link href={`/yonetim/sorular/${r.id}`} className="font-mono text-sm font-bold hover:underline">
                    {r.code ?? "kodsuz"}
                    {r.reports > 0 && (
                      <span className="ml-1.5 inline-flex items-center gap-0.5 rounded bg-bad-soft px-1 text-[11px] text-bad-dark">
                        <Flag className="size-3" />
                        {r.reports}
                      </span>
                    )}
                  </Link>
                  <Link href={`/yonetim/sorular/${r.id}`} className="col-start-2 min-w-0 lg:col-start-auto">
                    <span className="line-clamp-2 text-[14px] text-ink">
                      {r.passageTitle && (
                        <span className="mr-1 inline-flex items-center gap-1 rounded bg-paper-2 px-1 text-[11px] font-bold text-ink-2">
                          <FileText className="size-3" />
                          {r.passageTitle}
                        </span>
                      )}
                      <InlineMarkdown>{r.stem || "(boş kök)"}</InlineMarkdown>
                    </span>
                    <span className="mt-0.5 block text-xs text-ink-3">
                      {typeDef(r.type).label} · {DIFFICULTY_LABEL[r.difficulty]}
                    </span>
                  </Link>
                  <span className="col-start-2 flex min-w-0 items-center gap-2 text-sm lg:col-start-auto">
                    <span className={cn("size-2 shrink-0 rounded-full", c.dot)} />
                    <span className="truncate">{r.topic}</span>
                  </span>
                  <span className="col-start-2 lg:col-start-auto">
                    <span className={cn("rounded-md px-2 py-0.5 text-xs font-bold", STATUS_CLS[r.status])}>{STATUS_LABEL[r.status]}</span>
                  </span>
                  <span className={cn("hidden text-right text-sm font-bold lg:block", tone.text)}>
                    {r.accuracy === null ? "–" : `%${r.accuracy}`}
                    <span className="block text-[11px] font-normal text-ink-3">{r.attempts} çözüm</span>
                  </span>
                  <span className="hidden text-right text-xs text-ink-3 lg:block">{formatDateTime(r.updatedAt)}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {data && data.pages > 1 && (
        <div className="mt-4 flex items-center justify-center gap-2">
          <button
            className="btn btn-secondary btn-sm"
            disabled={filters.page <= 1}
            onClick={() => setParam({ sayfa: String(filters.page - 1) })}
          >
            Önceki
          </button>
          <span className="text-sm text-ink-2">
            {filters.page} / {data.pages}
          </span>
          <button
            className="btn btn-secondary btn-sm"
            disabled={filters.page >= data.pages}
            onClick={() => setParam({ sayfa: String(filters.page + 1) })}
          >
            Sonraki
          </button>
        </div>
      )}
    </>
  );
}
