"use client";

import Link from "next/link";
import { AlertTriangle, ArrowRight, Flag, Plus } from "lucide-react";

import { api } from "~/trpc/react";
import { InlineMarkdown } from "~/components/markdown";
import { Skeleton } from "~/components/ui";
import { subjectColor } from "~/components/subject-colors";
import { cn, formatDateTime } from "~/lib/utils";
import { STATUS_LABEL } from "~/lib/question-meta";

export default function AdminHome() {
  const { data } = api.admin.overview.useQuery();
  if (!data) return <Skeleton className="h-96" />;
  const maxPub = Math.max(1, ...data.subjects.map((s) => s.published));

  return (
    <>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <h1 className="text-[28px] font-extrabold tracking-tight">Genel bakış</h1>
        <Link href="/yonetim/sorular/yeni" className="btn btn-primary">
          <Plus className="size-4" strokeWidth={3} />
          Yeni soru
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {(
          [
            ["published", "Yayında", "text-ok"],
            ["draft", "Taslak", "text-ink"],
            ["retired", "Emekli", "text-ink-3"],
          ] as const
        ).map(([k, l, cls]) => (
          <Link key={k} href={`/yonetim/sorular?durum=${k}`} className="card p-5 hover:border-line-2">
            <div className="text-sm font-semibold text-ink-2">{l}</div>
            <div className={cn("mt-2 text-[28px] font-extrabold", cls)}>{data.counts[k].toLocaleString("tr-TR")}</div>
          </Link>
        ))}
        <Link href="/yonetim/bildirimler" className={cn("card p-5 hover:border-line-2", data.openReports > 0 && "border-bad/40")}>
          <div className="flex items-center gap-1.5 text-sm font-semibold text-ink-2">
            <Flag className="size-3.5" />
            Açık bildirim
          </div>
          <div className={cn("mt-2 text-[28px] font-extrabold", data.openReports > 0 ? "text-bad" : "text-ink-3")}>
            {data.openReports}
          </div>
        </Link>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_420px]">
        <section className="card p-6">
          <h2 className="text-lg font-extrabold">Derslere göre yayındaki soru</h2>
          <p className="mb-4 text-sm text-ink-3">Hiç sorusu olmayan konular, deneme sınavlarını engeller.</p>
          <div className="space-y-2.5">
            {data.subjects.map((s) => (
              <Link key={s.slug} href={`/yonetim/konular?ders=${s.slug}`} className="group flex items-center gap-3">
                <span className={cn("size-2.5 shrink-0 rounded-full", subjectColor(s.color).dot)} />
                <span className="w-28 shrink-0 truncate text-sm font-semibold group-hover:underline sm:w-44">{s.name}</span>
                <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-paper-2">
                  <div className={cn("h-full rounded-full", subjectColor(s.color).bar)} style={{ width: `${(s.published / maxPub) * 100}%` }} />
                </div>
                <span className="w-12 text-right text-sm font-bold tabular-nums">{s.published}</span>
                <span className={cn("hidden w-28 text-right text-xs sm:inline", s.emptyTopics ? "font-semibold text-warn" : "text-ink-3")}>
                  {s.emptyTopics ? `${s.emptyTopics}/${s.topicCount} konu boş` : "tüm konular dolu"}
                </span>
              </Link>
            ))}
          </div>
        </section>

        <div className="space-y-6">
          <section className="card p-6">
            <h2 className="flex items-center gap-2 text-lg font-extrabold">
              <AlertTriangle className="size-4 text-bad" />
              Şüpheli cevap anahtarı
            </h2>
            <p className="mb-3 text-sm text-ink-3">Öğrencilerin çoğunun başka bir şıkkı seçtiği sorular.</p>
            {data.suspicious.length === 0 ? (
              <p className="text-sm text-ink-3">Şu an şüpheli soru yok.</p>
            ) : (
              <div className="divide-y divide-line">
                {data.suspicious.map((q) => (
                  <Link key={q.id} href={`/yonetim/sorular/${q.id}`} className="block py-2.5 hover:bg-paper">
                    <div className="flex justify-between text-sm">
                      <span className="font-mono font-bold">{q.code}</span>
                      <span className="text-bad">%{q.correctPct} doğru · {q.total} cevap</span>
                    </div>
                    <div className="truncate text-xs text-ink-3"><InlineMarkdown>{q.stem}</InlineMarkdown></div>
                  </Link>
                ))}
              </div>
            )}
          </section>

          <section className="card p-6">
            <h2 className="mb-3 text-lg font-extrabold">Son düzenlenenler</h2>
            <div className="divide-y divide-line">
              {data.recent.map((q) => (
                <Link key={q.id} href={`/yonetim/sorular/${q.id}`} className="flex items-center gap-3 py-2.5 hover:bg-paper">
                  <div className="min-w-0 flex-1">
                    <div className="flex gap-2 text-sm">
                      <span className="font-mono font-bold">{q.code}</span>
                      <span className="text-ink-3">{STATUS_LABEL[q.status]}</span>
                    </div>
                    <div className="truncate text-xs text-ink-3">{q.topic.name} · {formatDateTime(q.updatedAt)}</div>
                  </div>
                  <ArrowRight className="size-4 text-ink-3" />
                </Link>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
