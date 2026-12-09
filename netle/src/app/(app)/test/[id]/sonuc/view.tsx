"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { BookMarked, Check, ChevronDown, Flag, Minus, RotateCcw, X } from "lucide-react";

import { api, type RouterOutputs } from "~/trpc/react";
import { InlineMarkdown, Markdown, QuestionBody } from "~/components/markdown";
import { ReportDialog } from "~/components/report-dialog";
import { accuracyTone, EmptyState, ProgressBar, Skeleton } from "~/components/ui";
import { MutationOverlay, useCreateMistakesTest } from "~/components/start-test";
import { cn, formatDateTime, formatNet, LETTERS } from "~/lib/utils";

type Result = RouterOutputs["test"]["result"];
type Item = Result["items"][number];

function verdict(acc: number) {
  if (acc >= 85) return "Harika iş çıkardın.";
  if (acc >= 70) return "İyi gidiyorsun.";
  if (acc >= 50) return "Fena değil, biraz daha pratikle oturacak.";
  return "Bu konulara biraz daha zaman ayırmalısın.";
}

export function ResultView({ testId }: { testId: string }) {
  const { data, error } = api.test.result.useQuery({ id: testId });
  const retry = useCreateMistakesTest();
  const [filter, setFilter] = useState<"all" | "wrong">("all");
  const [reportFor, setReportFor] = useState<string | null>(null);
  const router = useRouter();

  // Devam eden deneme sonuç sayfasında açılmasın (cevaplar sınav bitene kadar gizli).
  useEffect(() => {
    if (data?.kind === "exam" && data.status === "active") router.replace(`/deneme/${data.id}`);
  }, [data?.kind, data?.status, data?.id, router]);

  if (error) {
    return (
      <EmptyState
        title="Sonuç bulunamadı"
        action={
          <Link href="/testlerim" className="btn btn-secondary btn-sm">
            Testlerime dön
          </Link>
        }
      />
    );
  }
  if (!data) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-12 w-80" />
        <Skeleton className="h-44" />
        <Skeleton className="h-64" />
      </div>
    );
  }

  const shown = filter === "all" ? data.items : data.items.filter((i) => !i.isCorrect);
  const hasMistakes = data.wrong + data.blank > 0;

  return (
    <>
      <MutationOverlay m={retry} />

      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="eyebrow mb-2">
            {data.status === "active"
              ? "Devam eden test"
              : data.kind === "exam"
                ? "Deneme sonucu"
                : "Test sonucu"}{" "}
            ·{" "}
            {formatDateTime(data.createdAt)}
          </div>
          <h1 className="text-[28px] leading-tight font-extrabold tracking-tight sm:text-[32px]">
            {data.title}
          </h1>
        </div>
        <div className="flex flex-wrap gap-2">
          {data.status === "active" && (
            <Link href={`/test/${data.id}`} className="btn btn-secondary">
              Teste dön
            </Link>
          )}
          {data.kind === "exam" && (
            <Link href="/deneme" className="btn btn-secondary">
              Denemelerim
            </Link>
          )}
          {hasMistakes && (
            <button
              className="btn btn-primary"
              disabled={retry.isPending}
              onClick={() => retry.mutate({ testId: data.id })}
            >
              <RotateCcw className="size-4" strokeWidth={2.5} />
              Yanlışlarımın konularından yeni test
            </button>
          )}
        </div>
      </div>
      {retry.error && <p className="-mt-4 mb-4 text-sm font-medium text-bad">{retry.error.message}</p>}

      {/* ---------- Özet ---------- */}
      <section className="card grid gap-6 p-6 sm:p-8 md:grid-cols-[auto_1fr] md:gap-12">
        <div>
          <div className="text-sm font-semibold text-ink-2">Netin</div>
          <div className="text-[56px] leading-none font-extrabold tracking-tight">
            {formatNet(data.net)}
          </div>
          <div className="mt-2 text-sm text-ink-3">{data.total} soruda</div>
        </div>
        <div className="flex flex-col justify-center">
          <p className="text-lg font-bold">{verdict(data.accuracy)}</p>
          <div className="mt-4 grid grid-cols-3 gap-3">
            <div className="rounded-xl bg-ok-soft px-4 py-3">
              <div className="text-2xl font-extrabold text-ok">{data.correct}</div>
              <div className="text-sm font-semibold text-ink-2">Doğru</div>
            </div>
            <div className="rounded-xl bg-bad-soft px-4 py-3">
              <div className="text-2xl font-extrabold text-bad">{data.wrong}</div>
              <div className="text-sm font-semibold text-ink-2">Yanlış</div>
            </div>
            <div className="rounded-xl bg-paper-2 px-4 py-3">
              <div className="text-2xl font-extrabold text-ink-2">{data.blank}</div>
              <div className="text-sm font-semibold text-ink-2">Boş</div>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm text-ink-2">
            <span>
              Başarı: <b className="text-ink">%{data.accuracy}</b>
            </span>
            {data.avgTimeSec !== null && (
              <span>
                Soru başına ortalama: <b className="text-ink">{data.avgTimeSec} sn</b>
              </span>
            )}
            <span className="text-ink-3">4 yanlış 1 doğruyu götürür.</span>
          </div>
        </div>
      </section>

      {/* ---------- Deneme: bölüm netleri ---------- */}
      {data.sections.length > 0 && (
        <section className="card mt-6 overflow-hidden">
          <div className="grid grid-cols-[1fr_repeat(4,56px)] gap-2 border-b border-line bg-paper px-5 py-2.5 text-xs font-bold tracking-wide text-ink-3 uppercase sm:grid-cols-[1fr_repeat(4,72px)]">
            <span>Bölüm</span>
            <span className="text-right">D</span>
            <span className="text-right">Y</span>
            <span className="text-right">B</span>
            <span className="text-right">Net</span>
          </div>
          {data.sections.map((s) => (
            <div
              key={s.name}
              className="grid grid-cols-[1fr_repeat(4,56px)] items-center gap-2 border-b border-line px-5 py-3 last:border-b-0 sm:grid-cols-[1fr_repeat(4,72px)]"
            >
              <div>
                <div className="font-semibold">{s.name}</div>
                <div className="text-xs text-ink-3">{s.total} soru</div>
              </div>
              <span className="text-right font-bold text-ok">{s.correct}</span>
              <span className="text-right font-bold text-bad">{s.wrong}</span>
              <span className="text-right font-bold text-ink-3">{s.blank}</span>
              <span className="text-right text-lg font-extrabold">{formatNet(s.net)}</span>
            </div>
          ))}
        </section>
      )}

      {data.wrong > 0 && data.status === "finished" && (
        <Link
          href="/defter"
          className="mt-6 flex items-center gap-3 rounded-2xl border border-line bg-surface px-5 py-4 hover:border-line-2"
        >
          <BookMarked className="size-5 text-brand" />
          <span className="flex-1 text-[15px]">
            <b>{data.wrong} yanlışın</b> yanlış defterine eklendi. Üstünden geçmeyi unutma.
          </span>
          <span className="text-sm font-bold text-brand">Deftere git</span>
        </Link>
      )}

      {/* ---------- Konu bazında ---------- */}
      {data.topics.length > 1 && (
        <section className="card mt-6 p-6">
          <h2 className="mb-4 text-lg font-extrabold">Konu bazında</h2>
          <div className="divide-y divide-line">
            {[...data.topics]
              .sort((a, b) => a.accuracy - b.accuracy)
              .map((t) => {
                const tone = accuracyTone(t.accuracy);
                return (
                  <div key={t.key} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1.5 py-3 sm:grid-cols-[1fr_160px_auto]">
                    <div className="min-w-0">
                      <div className="truncate font-semibold">{t.name}</div>
                      <div className="text-xs text-ink-3">
                        {t.subjectName} · {t.correct}/{t.total} doğru
                      </div>
                    </div>
                    <ProgressBar
                      value={t.accuracy}
                      className="col-span-2 row-start-2 h-1.5 sm:col-span-1 sm:row-start-auto"
                      barClassName={tone.bar}
                    />
                    <div className={cn("w-12 text-right text-sm font-bold", tone.text)}>
                      %{t.accuracy}
                    </div>
                  </div>
                );
              })}
          </div>
        </section>
      )}

      {/* ---------- Sorular ---------- */}
      <section className="mt-8">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-extrabold">Sorular</h2>
          <div className="inline-flex rounded-xl border border-line bg-surface p-1">
            {(
              [
                ["all", "Tümü"],
                ["wrong", "Yanlış ve boşlar"],
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                onClick={() => setFilter(k)}
                className={cn(
                  "h-8 rounded-lg px-3 text-sm font-bold transition",
                  filter === k ? "bg-ink text-paper" : "text-ink-2 hover:text-ink",
                )}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        {shown.length === 0 ? (
          <EmptyState title="Yanlışın ya da boşun yok" />
        ) : (
          <div className="space-y-3">
            {shown.map((item) => (
              <ReviewItem key={item.id} item={item} onReport={() => setReportFor(item.questionId)} />
            ))}
          </div>
        )}
      </section>

      {reportFor && <ReportDialog questionId={reportFor} onClose={() => setReportFor(null)} />}
    </>
  );
}

function ReviewItem({ item, onReport }: { item: Item; onReport: () => void }) {
  const [open, setOpen] = useState(!item.isCorrect);
  const blank = item.selectedIndex === null;

  return (
    <div className="card overflow-hidden">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center gap-4 px-5 py-4 text-left hover:bg-paper"
      >
        <span
          className={cn(
            "flex size-8 shrink-0 items-center justify-center rounded-lg",
            item.isCorrect ? "bg-ok text-white" : blank ? "bg-line-2 text-ink" : "bg-bad text-white",
          )}
        >
          {item.isCorrect ? (
            <Check className="size-4" strokeWidth={3} />
          ) : blank ? (
            <Minus className="size-4" strokeWidth={3} />
          ) : (
            <X className="size-4" strokeWidth={3} />
          )}
        </span>
        <div className="min-w-0 flex-1">
          <div className="font-bold">Soru {item.order + 1}</div>
          <div className="truncate text-xs text-ink-3">{item.topicName}</div>
        </div>
        <ChevronDown className={cn("size-4 text-ink-3 transition", open && "rotate-180")} />
      </button>

      {open && (
        <div className="border-t border-line px-5 py-5">
          <QuestionBody passage={item.passage} stem={item.stem} />
          <div className="mt-4 space-y-2">
            {item.options.map((opt, i) => {
              const correct = item.correctIndex === i;
              const picked = item.selectedIndex === i;
              return (
                <div
                  key={i}
                  className={cn(
                    "flex items-center gap-3 rounded-xl border-2 px-3 py-2",
                    correct ? "border-ok bg-ok-soft" : picked ? "border-bad bg-bad-soft" : "border-line",
                  )}
                >
                  <span
                    className={cn(
                      "flex size-7 shrink-0 items-center justify-center rounded-lg text-sm font-bold",
                      correct ? "bg-ok text-white" : picked ? "bg-bad text-white" : "bg-paper-2 text-ink-2",
                    )}
                  >
                    {LETTERS[i]}
                  </span>
                  <InlineMarkdown className="font-medium">{opt}</InlineMarkdown>
                  {picked && <span className="ml-auto text-xs font-bold text-ink-3">Senin cevabın</span>}
                </div>
              );
            })}
          </div>

          {item.feedback && (
            <div className="mt-4 rounded-xl bg-marker-soft px-4 py-3 text-[15px]">
              <InlineMarkdown>{item.feedback}</InlineMarkdown>
            </div>
          )}

          {item.solution && (
            <div className="mt-4 rounded-xl bg-paper px-5 py-4">
              <div className="eyebrow mb-2">Çözüm</div>
              <Markdown>{item.solution}</Markdown>
              {item.altSolution && (
                <>
                  <div className="eyebrow mt-4 mb-2">Pratik yol</div>
                  <Markdown>{item.altSolution}</Markdown>
                </>
              )}
            </div>
          )}

          <button
            onClick={onReport}
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-3 hover:text-ink"
          >
            <Flag className="size-3.5" />
            Soruda hata var
          </button>
        </div>
      )}
    </div>
  );
}
