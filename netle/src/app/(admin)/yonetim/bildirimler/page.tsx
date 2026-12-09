"use client";

import Link from "next/link";
import { useState } from "react";

import { api } from "~/trpc/react";
import { InlineMarkdown } from "~/components/markdown";
import { EmptyState, Skeleton } from "~/components/ui";
import { cn, formatDateTime } from "~/lib/utils";
import { REPORT_REASON_LABEL } from "~/lib/question-meta";

export default function ReportsPage() {
  const [status, setStatus] = useState<"open" | "resolved">("open");
  const { data } = api.admin.reports.useQuery({ status });
  const utils = api.useUtils();
  const resolve = api.admin.resolveReports.useMutation({ onSuccess: () => void utils.admin.invalidate() });

  // Aynı soruya gelen bildirimleri grupla
  const groups = new Map<string, NonNullable<typeof data>>();
  for (const r of data ?? []) {
    const g = groups.get(r.question.id) ?? [];
    g.push(r);
    groups.set(r.question.id, g);
  }

  return (
    <>
      <h1 className="mb-2 text-[28px] font-extrabold tracking-tight">Bildirimler</h1>
      <p className="mb-5 text-sm text-ink-3">
        Öğrencilerin &quot;Soruda hata var&quot; bildirimleri. 3 farklı öğrenci bildirirse soru otomatik olarak havuzdan çıkar.
      </p>
      <div className="mb-4 inline-flex rounded-xl border border-line bg-surface p-1">
        {(
          [
            ["open", "Açık"],
            ["resolved", "Çözülen"],
          ] as const
        ).map(([k, l]) => (
          <button
            key={k}
            onClick={() => setStatus(k)}
            className={cn("h-8 rounded-lg px-3 text-sm font-bold", status === k ? "bg-ink text-paper" : "text-ink-2")}
          >
            {l}
          </button>
        ))}
      </div>

      {!data ? (
        <Skeleton className="h-64" />
      ) : groups.size === 0 ? (
        <EmptyState title={status === "open" ? "Açık bildirim yok" : "Çözülen bildirim yok"} />
      ) : (
        <div className="space-y-3">
          {[...groups.entries()].map(([qid, reports]) => {
            const q = reports[0]!.question;
            return (
              <div key={qid} className="card p-5">
                <div className="flex flex-wrap items-center gap-3">
                  <Link href={`/yonetim/sorular/${q.id}`} className="font-mono text-lg font-extrabold hover:underline">
                    {q.code}
                  </Link>
                  <span className="text-sm text-ink-3">{q.topic}</span>
                  {q.status === "retired" && <span className="rounded bg-bad-soft px-1.5 py-0.5 text-xs font-bold text-bad-dark">Emekli</span>}
                  <span className="flex-1" />
                  <span className="text-sm font-bold">{reports.length} bildirim</span>
                </div>
                <p className="mt-1 line-clamp-2 text-sm text-ink-2"><InlineMarkdown>{q.stem}</InlineMarkdown></p>
                <div className="mt-3 space-y-1.5 border-t border-line pt-3">
                  {reports.map((r) => (
                    <div key={r.id} className="text-sm">
                      <b>{REPORT_REASON_LABEL[r.reason] ?? r.reason}</b>
                      <span className="text-ink-3"> · {r.userName} · {formatDateTime(r.createdAt)}</span>
                      {r.note && <span className="text-ink-2"> · “{r.note}”</span>}
                      {r.resolution && <span className="text-ok-dark"> · Çözüm: {r.resolution}</span>}
                    </div>
                  ))}
                </div>
                {status === "open" && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    <Link href={`/yonetim/sorular/${q.id}`} className="btn btn-primary btn-sm">Soruyu aç ve düzelt</Link>
                    <button
                      className="btn btn-secondary btn-sm"
                      disabled={resolve.isPending}
                      onClick={() => {
                        const note = prompt("Çözüm notu (isteğe bağlı):", "Soru incelendi, hata yok.");
                        if (note !== null) resolve.mutate({ ids: reports.map((r) => r.id), resolution: note });
                      }}
                    >
                      Hata yok, kapat
                    </button>
                    <button
                      className="btn btn-ghost btn-sm text-bad"
                      disabled={resolve.isPending}
                      onClick={() => resolve.mutate({ ids: reports.map((r) => r.id), resolution: "Soru havuzdan çıkarıldı", retireQuestion: true })}
                    >
                      Soruyu emekliye ayır
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}
