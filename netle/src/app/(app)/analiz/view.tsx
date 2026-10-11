"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

import { api } from "~/trpc/react";
import { accuracyTone, EmptyState, PageHeader, ProgressBar, Skeleton } from "~/components/ui";
import { subjectColor } from "~/components/subject-colors";
import { StartTopicTestButton, StartWeakTestButton } from "~/components/start-test";
import { cn, formatDate, formatNet } from "~/lib/utils";

export function AnalysisView() {
  const { data } = api.stats.analysis.useQuery();
  const [open, setOpen] = useState<Set<string>>(new Set());

  if (!data) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-14 w-60" />
        <div className="grid gap-4 sm:grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-28" />
          ))}
        </div>
        <Skeleton className="h-60" />
      </div>
    );
  }

  if (data.total === 0) {
    return (
      <>
        <PageHeader title="Analiz" />
        <EmptyState
          title="Analiz için henüz veri yok"
          action={
            <Link href="/test/olustur" className="btn btn-primary btn-sm">
              Test oluştur
            </Link>
          }
        >
          Soru çözdükçe ders ve konu bazında başarı oranların, eksik konuların ve günlük
          çalışma grafiğin burada görünecek.
        </EmptyState>
      </>
    );
  }

  const maxDay = Math.max(1, ...data.activity.map((a) => a.solved));
  const activeDays = data.activity.filter((a) => a.solved > 0).length;
  const anyWeak = data.subjects.some((s) => s.weakCount > 0);

  function toggle(id: string) {
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <>
      <PageHeader
        title="Analiz"
        description="Ders ve konu bazında nerede olduğunu gör."
        actions={
          anyWeak && (
            <StartWeakTestButton count={20} className="btn-primary">
              Eksiklerimden test
            </StartWeakTestButton>
          )
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ["Çözülen soru", data.total.toLocaleString("tr-TR"), null],
          ["Toplam net", formatNet(data.net), null],
          ["Başarı oranı", `%${data.accuracy}`, accuracyTone(data.accuracy).text],
          ["D / Y / B", `${data.correct} / ${data.wrong} / ${data.blank}`, null],
        ].map(([label, value, cls]) => (
          <div key={label} className="card p-5">
            <div className="text-sm font-semibold text-ink-2">{label}</div>
            <div className={cn("mt-2 text-[26px] font-extrabold tracking-tight", cls)}>{value}</div>
          </div>
        ))}
      </div>

      <section className="card mt-6 p-6">
        <div className="flex items-baseline justify-between">
          <h2 className="text-lg font-extrabold">Son 30 gün</h2>
          <span className="text-sm text-ink-3">{activeDays} gün çalıştın</span>
        </div>
        <div className="mt-5 flex h-36 items-end gap-[3px] sm:gap-1">
          {data.activity.map((a) => (
            <div key={a.day} className="group relative flex h-full flex-1 items-end">
              <div
                className={cn("w-full rounded-sm", a.solved ? "bg-brand" : "bg-paper-2")}
                style={{ height: a.solved ? `${Math.max(6, (a.solved / maxDay) * 100)}%` : 4 }}
              />
              <div className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 hidden -translate-x-1/2 rounded-lg bg-ink px-2.5 py-1.5 text-xs whitespace-nowrap text-paper group-hover:block">
                {formatDate(new Date(`${a.day}T12:00:00+03:00`))}: {a.solved} soru, {a.correct} doğru
              </div>
            </div>
          ))}
        </div>
        <div className="mt-2 flex justify-between text-xs text-ink-3">
          <span>{formatDate(new Date(`${data.activity[0]!.day}T12:00:00+03:00`))}</span>
          <span>Bugün</span>
        </div>
      </section>

      <section className="mt-8">
        <h2 className="mb-4 text-lg font-extrabold">Dersler</h2>
        <div className="space-y-3">
          {data.subjects.map((s) => {
            const c = subjectColor(s.color);
            const tone = accuracyTone(s.accuracy);
            const isOpen = open.has(s.id);
            const touched = s.topics.filter((t) => t.total > 0);
            return (
              <div key={s.id} className="card overflow-hidden">
                <button
                  onClick={() => toggle(s.id)}
                  className="grid w-full grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 px-5 py-4 text-left hover:bg-paper sm:grid-cols-[1fr_200px_auto_20px]"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className={cn("size-2.5 shrink-0 rounded-full", c.dot)} />
                    <div className="min-w-0">
                      <div className="truncate font-bold">{s.name}</div>
                      <div className="text-xs text-ink-3">
                        {s.total} soru · {touched.length} konu
                        {s.weakCount > 0 && (
                          <span className="font-bold text-bad"> · {s.weakCount} eksik konu</span>
                        )}
                      </div>
                    </div>
                  </div>
                  <ProgressBar
                    value={s.accuracy}
                    className="col-span-2 row-start-2 h-1.5 sm:col-span-1 sm:row-start-auto"
                    barClassName={tone.bar}
                  />
                  <div className={cn("w-12 text-right font-bold", tone.text)}>%{s.accuracy}</div>
                  <ChevronDown
                    className={cn("hidden size-4 text-ink-3 transition sm:block", isOpen && "rotate-180")}
                  />
                </button>

                {isOpen && (
                  <div className="border-t border-line">
                    {touched
                      .sort((a, b) => (a.accuracy ?? 0) - (b.accuracy ?? 0))
                      .map((t) => {
                        const tt = accuracyTone(t.accuracy);
                        return (
                          <div
                            key={t.id}
                            className="flex items-center gap-4 border-b border-line px-5 py-3 last:border-b-0"
                          >
                            <div className="min-w-0 flex-1">
                              <Link
                                href={`/dersler/${s.slug}/${t.slug}`}
                                className="font-semibold hover:underline"
                              >
                                {t.name}
                              </Link>
                              <div className="text-xs text-ink-3">
                                {t.correct} doğru, {t.wrong} yanlış · {t.total} soru
                                {t.weak && <span className="font-bold text-bad"> · eksik</span>}
                              </div>
                            </div>
                            <div className={cn("text-sm font-bold", tt.text)}>%{t.accuracy}</div>
                            <StartTopicTestButton
                              topicId={t.id}
                              count={10}
                              className="btn-secondary btn-sm"
                            >
                              Çalış
                            </StartTopicTestButton>
                          </div>
                        );
                      })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
