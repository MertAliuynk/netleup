"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AlertTriangle, ChevronLeft, Copy, History, Trash2, X } from "lucide-react";

import { api, type RouterOutputs } from "~/trpc/react";
import { InlineMarkdown, Markdown } from "~/components/markdown";
import { EmptyState, ErrorBox, Skeleton, Spinner } from "~/components/ui";
import { cn, formatDateTime, LETTERS } from "~/lib/utils";
import { REPORT_REASON_LABEL, STATUS_LABEL, type QuestionType } from "~/lib/question-meta";
import { QuestionEditor } from "../../_components/question-editor";
import { emptyForm } from "../../_components/editor-form";

type Q = RouterOutputs["admin"]["question"];

const STATUS_CLS = {
  draft: "bg-paper-2 text-ink-2",
  published: "bg-ok-soft text-ok-dark",
  retired: "bg-bad-soft text-bad-dark",
};

export function EditQuestionView({ id }: { id: string }) {
  const router = useRouter();
  const { data, error } = api.admin.question.useQuery({ id }, { refetchOnWindowFocus: false });
  const [tab, setTab] = useState<"edit" | "stats" | "history" | "reports">("edit");
  const dupe = api.admin.duplicateQuestion.useMutation({ onSuccess: (r) => router.push(`/yonetim/sorular/${r.id}`) });
  const del = api.admin.deleteQuestion.useMutation({ onSuccess: () => router.push("/yonetim/sorular") });

  if (error) return <EmptyState title="Soru bulunamadı" />;
  if (!data) return <Skeleton className="h-[600px]" />;

  const openReports = data.reports.filter((r) => r.status === "open").length;

  return (
    <>
      <Link href="/yonetim/sorular" className="mb-3 inline-flex items-center gap-1 text-sm font-semibold text-ink-3 hover:text-ink">
        <ChevronLeft className="size-4" />
        Sorular
      </Link>
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <h1 className="font-mono text-[26px] font-extrabold tracking-tight">{data.code ?? "Kodsuz soru"}</h1>
        <span className={cn("rounded-md px-2 py-0.5 text-xs font-bold", STATUS_CLS[data.status])}>{STATUS_LABEL[data.status]}</span>
        <span className="text-sm text-ink-3">
          {data.source === "manual" ? "Elle girildi" : data.source === "seed" ? "Başlangıç sorusu" : "Yapay zekâ"} · Son
          güncelleme {formatDateTime(data.updatedAt)}
        </span>
        <span className="flex-1" />
        <button onClick={() => dupe.mutate({ id })} disabled={dupe.isPending} className="btn btn-ghost btn-sm">
          <Copy className="size-4" />
          Kopyasını oluştur
        </button>
        <button
          onClick={() => {
            if (confirm("Soru kalıcı olarak silinsin mi? (Çözülmüş sorular silinemez, emekliye ayrılır.)")) del.mutate({ id });
          }}
          className="btn btn-ghost btn-sm text-bad"
        >
          <Trash2 className="size-4" />
          Sil
        </button>
      </div>
      {(del.error ?? dupe.error) && <div className="mb-4"><ErrorBox message={(del.error ?? dupe.error)!.message} /></div>}

      <div className="mb-5 inline-flex rounded-xl border border-line bg-surface p-1">
        {(
          [
            ["edit", "Düzenle"],
            ["stats", `İstatistik · ${data.stats.attempts}`],
            ["history", `Geçmiş · ${data.revisions.length}`],
            ["reports", `Bildirimler · ${data.reports.length}`],
          ] as const
        ).map(([k, l]) => (
          <button
            key={k}
            onClick={() => setTab(k)}
            className={cn("h-9 rounded-lg px-3.5 text-sm font-bold transition", tab === k ? "bg-ink text-paper" : "text-ink-2 hover:text-ink")}
          >
            {l}
            {k === "reports" && openReports > 0 && (
              <span className="ml-1.5 rounded-full bg-bad px-1.5 text-[10px] text-white">{openReports}</span>
            )}
          </button>
        ))}
      </div>

      {data.stats.suspicious && (
        <div className="mb-5 flex gap-3 rounded-xl border border-bad/30 bg-bad-soft px-4 py-3 text-sm">
          <AlertTriangle className="mt-0.5 size-4 shrink-0 text-bad" />
          <span>
            <b>Cevap anahtarı şüpheli:</b> öğrencilerin çoğu doğru kabul edilen şık yerine başka bir şıkkı seçiyor. İstatistik
            sekmesine bak.
          </span>
        </div>
      )}

      {/* Düzenleyici her zaman bağlı kalır ki sekme değişince yazılanlar kaybolmasın */}
      <div className={tab === "edit" ? "" : "hidden"}>
        <QuestionEditor
          key={data.id}
          id={data.id}
          code={data.code}
          initial={emptyForm({
            subjectId: data.subjectId,
            topicId: data.topicId,
            type: data.type as QuestionType,
            passageMode: data.passage ? "shared" : "none",
            passage: data.passage ? { id: data.passage.id, title: data.passage.title, body: data.passage.body } : null,
            stem: data.stem,
            options: data.options,
            correctIndex: data.correctIndex,
            distractors: data.distractors,
            solution: data.solution,
            altSolution: data.altSolution ?? "",
            outcome: data.outcome ?? "",
            difficulty: data.difficulty,
            tags: data.tags,
            sourceNote: data.sourceNote ?? "",
            editorNote: data.editorNote ?? "",
            status: data.status,
          })}
        />
      </div>
      {tab === "stats" && <StatsTab q={data} />}
      {tab === "history" && <HistoryTab q={data} />}
      {tab === "reports" && <ReportsTab q={data} />}
    </>
  );
}

function StatsTab({ q }: { q: Q }) {
  const s = q.stats;
  if (s.attempts === 0) return <EmptyState title="Bu soru henüz çözülmedi" />;
  const max = Math.max(1, ...s.distribution, s.blank);
  const answered = s.attempts - s.blank;
  return (
    <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
      <div className="space-y-3">
        {[
          ["Çözülme", String(s.attempts)],
          ["Doğru oranı", s.accuracy === null ? "–" : `%${s.accuracy}`],
          ["Boş bırakılma", `%${Math.round((s.blank / s.attempts) * 100)}`],
          ["Ortalama süre", s.avgTimeSec ? `${s.avgTimeSec} sn` : "–"],
        ].map(([l, v]) => (
          <div key={l} className="card flex items-center justify-between px-5 py-4">
            <span className="text-sm font-semibold text-ink-2">{l}</span>
            <span className="text-xl font-extrabold">{v}</span>
          </div>
        ))}
        {s.accuracy !== null && (
          <p className="text-sm text-ink-3">
            {q.difficulty === 1 && s.accuracy < 50 && "\"Kolay\" etiketli ama öğrencilerin yarısından azı doğru yapıyor. Zorluğu yükseltmeyi düşün."}
            {q.difficulty === 3 && s.accuracy > 80 && "\"Zor\" etiketli ama öğrencilerin çoğu doğru yapıyor. Zorluğu düşürmeyi düşün."}
          </p>
        )}
      </div>
      <div className="card p-6">
        <h3 className="mb-4 font-extrabold">Şık dağılımı</h3>
        <div className="space-y-3">
          {q.options.map((o, i) => {
            const n = s.distribution[i]!;
            const correct = i === q.correctIndex;
            return (
              <div key={i}>
                <div className="mb-1 flex items-center gap-2 text-sm">
                  <span className={cn("w-5 font-extrabold", correct ? "text-ok" : "text-ink-2")}>{LETTERS[i]}</span>
                  <InlineMarkdown className="min-w-0 flex-1 truncate">{o}</InlineMarkdown>
                  <span className="font-bold tabular-nums">{n}</span>
                  <span className="w-10 text-right text-ink-3">%{answered ? Math.round((n / answered) * 100) : 0}</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-paper-2">
                  <div className={cn("h-full rounded-full", correct ? "bg-ok" : "bg-line-2")} style={{ width: `${(n / max) * 100}%` }} />
                </div>
                {!correct && n > 0 && q.distractors[i] && (
                  <p className="mt-1 pl-7 text-xs text-ink-3">Not: {q.distractors[i]}</p>
                )}
              </div>
            );
          })}
          <div className="flex items-center gap-2 text-sm text-ink-3">
            <span className="w-5">–</span>
            <span className="flex-1">Boş</span>
            <span className="font-bold tabular-nums">{s.blank}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function HistoryTab({ q }: { q: Q }) {
  const [viewing, setViewing] = useState<string | null>(null);
  if (q.revisions.length === 0) return <EmptyState title="Henüz değişiklik yok">Soruyu her kaydettiğinde önceki hali burada saklanır.</EmptyState>;
  return (
    <>
      <div className="card divide-y divide-line">
        {q.revisions.map((r) => (
          <div key={r.id} className="flex flex-wrap items-center gap-3 px-5 py-3.5">
            <History className="size-4 text-ink-3" />
            <div className="min-w-0 flex-1">
              <div className="font-semibold">{r.summary}</div>
              <div className="text-xs text-ink-3">
                {formatDateTime(r.createdAt)} · {r.authorName ?? "bilinmiyor"} · bu tarihten <b>önceki</b> hal saklandı
              </div>
            </div>
            <button onClick={() => setViewing(r.id)} className="btn btn-secondary btn-sm">Önceki hali gör</button>
          </div>
        ))}
      </div>
      {viewing && <RevisionDialog id={viewing} onClose={() => setViewing(null)} />}
    </>
  );
}

function RevisionDialog({ id, onClose }: { id: string; onClose: () => void }) {
  const { data } = api.admin.revision.useQuery({ id });
  const utils = api.useUtils();
  const restore = api.admin.restoreRevision.useMutation({
    onSuccess: (r) => {
      void utils.admin.invalidate();
      if (r.regraded) alert(`Cevap anahtarı değiştiği için ${r.regraded} öğrenci cevabı yeniden puanlandı.`);
      onClose();
    },
  });
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="card animate-rise relative max-h-[88vh] w-full max-w-2xl overflow-y-auto p-6">
        <button onClick={onClose} className="absolute top-4 right-4 rounded-lg p-1.5 text-ink-3 hover:bg-paper-2" aria-label="Kapat">
          <X className="size-4" />
        </button>
        {!data ? (
          <Skeleton className="h-64" />
        ) : (
          <>
            <h2 className="text-lg font-extrabold">Önceki sürüm</h2>
            <p className="text-sm text-ink-3">{formatDateTime(data.createdAt)} öncesi · {data.summary}</p>
            <div className="mt-4 rounded-xl border border-line px-5 py-4">
              <Markdown className="prose-question">{data.stem}</Markdown>
              <div className="mt-3 space-y-1">
                {data.options.map((o, i) => (
                  <div key={i} className={cn("flex gap-2", i === data.correctIndex && "font-bold text-ok")}>
                    <span className="w-5">{LETTERS[i]})</span>
                    <InlineMarkdown>{o}</InlineMarkdown>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-4 rounded-xl bg-paper px-5 py-4">
              <div className="eyebrow mb-1">Çözüm</div>
              <Markdown className="text-[15px]">{data.solution}</Markdown>
            </div>
            {restore.error && <div className="mt-3"><ErrorBox message={restore.error.message} /></div>}
            <div className="mt-5 flex justify-end gap-2">
              <button onClick={onClose} className="btn btn-ghost btn-sm">Kapat</button>
              <button
                onClick={() => {
                  if (confirm("Soru bu sürüme döndürülsün mü? Şu anki hal de geçmişe kaydedilir.")) restore.mutate({ id });
                }}
                disabled={restore.isPending}
                className="btn btn-primary btn-sm"
              >
                {restore.isPending && <Spinner />}
                Bu sürüme dön
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function ReportsTab({ q }: { q: Q }) {
  const utils = api.useUtils();
  const [note, setNote] = useState("");
  const resolve = api.admin.resolveReports.useMutation({ onSuccess: () => void utils.admin.invalidate() });
  const open = q.reports.filter((r) => r.status === "open");
  if (q.reports.length === 0) return <EmptyState title="Bu soru için bildirim yok" />;
  return (
    <div className="space-y-4">
      {open.length > 0 && (
        <div className="card p-5">
          <div className="mb-2 font-extrabold">{open.length} açık bildirim</div>
          <input className="input" placeholder="Çözüm notu (ör. Cevap anahtarı düzeltildi)" value={note} onChange={(e) => setNote(e.target.value)} />
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              className="btn btn-primary btn-sm"
              disabled={resolve.isPending}
              onClick={() => resolve.mutate({ ids: open.map((r) => r.id), resolution: note })}
            >
              Tümünü çözüldü işaretle
            </button>
            <button
              className="btn btn-secondary btn-sm text-bad"
              disabled={resolve.isPending}
              onClick={() => resolve.mutate({ ids: open.map((r) => r.id), resolution: note || "Soru havuzdan çıkarıldı", retireQuestion: true })}
            >
              Çözüldü + soruyu emekliye ayır
            </button>
          </div>
        </div>
      )}
      <div className="card divide-y divide-line">
        {q.reports.map((r) => (
          <div key={r.id} className="px-5 py-3.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-semibold">{REPORT_REASON_LABEL[r.reason] ?? r.reason}</span>
              <span className={cn("rounded px-1.5 py-0.5 text-[11px] font-bold", r.status === "open" ? "bg-bad-soft text-bad-dark" : "bg-ok-soft text-ok-dark")}>
                {r.status === "open" ? "Açık" : "Çözüldü"}
              </span>
              <span className="text-xs text-ink-3">{r.userName} · {formatDateTime(r.createdAt)}</span>
            </div>
            {r.note && <p className="mt-1 text-sm text-ink-2">“{r.note}”</p>}
            {r.resolution && <p className="mt-1 text-xs text-ok-dark">Çözüm: {r.resolution}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
