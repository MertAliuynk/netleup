"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  Flag,
  Keyboard,
  X,
} from "lucide-react";

import { api, type RouterOutputs } from "~/trpc/react";
import { InlineMarkdown, Markdown, QuestionBody } from "~/components/markdown";
import { ReportDialog } from "~/components/report-dialog";
import { EmptyState, ProgressBar, Skeleton, Spinner } from "~/components/ui";
import { cn, DIFFICULTY_LABEL, LETTERS } from "~/lib/utils";

type Test = RouterOutputs["test"]["get"];
type Item = Test["items"][number];

// "A'yı seçtin", "B'yi seçtin" ...
const ACC: Record<string, string> = { A: "A'yı", B: "B'yi", C: "C'yi", D: "D'yi", E: "E'yi" };

/** Kayıtlı sürelerden başlar: sayfa yenilense de sayaç sıfırlanmaz */
function useElapsed(running: boolean, baseSec: number) {
  const [sec, setSec] = useState(0);
  const started = useRef(false);
  useEffect(() => {
    if (!started.current && baseSec > 0) {
      started.current = true;
      setSec(baseSec);
    }
  }, [baseSec]);
  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setSec((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [running]);
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function SolveView({ testId }: { testId: string }) {
  const router = useRouter();
  const utils = api.useUtils();
  const { data: test, error } = api.test.get.useQuery({ id: testId });

  const [index, setIndex] = useState<number | null>(null);
  const [showSolution, setShowSolution] = useState(false);
  const [reportFor, setReportFor] = useState<string | null>(null);
  const [confirmFinish, setConfirmFinish] = useState(false);
  const reusedCount = Number(useSearchParams().get("tekrar") ?? 0);
  const [showReused, setShowReused] = useState(reusedCount > 0);
  const shownAt = useRef(Date.now());

  const answer = api.test.answer.useMutation({
    onSuccess: (item) => {
      utils.test.get.setData({ id: testId }, (old) =>
        old ? { ...old, items: old.items.map((i) => (i.id === item.id ? item : i)) } : old,
      );
      setShowSolution(item.selectedIndex === null || !item.isCorrect);
    },
  });

  const finish = api.test.finish.useMutation({
    onSuccess: () => {
      void utils.stats.invalidate();
      void utils.test.invalidate();
      router.push(`/test/${testId}/sonuc`);
    },
  });

  // Bitmiş test sonuç sayfasına, deneme kendi ekranına yönlendirilir.
  useEffect(() => {
    if (test?.status === "finished") router.replace(`/test/${testId}/sonuc`);
    else if (test?.kind === "exam") router.replace(`/deneme/${testId}`);
  }, [test?.status, test?.kind, router, testId]);

  // İlk açılışta ilk cevaplanmamış soruya git.
  useEffect(() => {
    if (test && index === null) {
      const first = test.items.findIndex((i) => !i.answered);
      setIndex(first === -1 ? test.items.length - 1 : first);
    }
  }, [test, index]);

  const items = useMemo(() => test?.items ?? [], [test?.items]);
  const current: Item | undefined = index !== null ? items[index] : undefined;
  const answeredCount = items.filter((i) => i.answered).length;
  const allAnswered = items.length > 0 && answeredCount === items.length;
  const recorded = useMemo(() => items.reduce((a, i) => a + (i.timeSpentSec ?? 0), 0), [items]);
  const elapsed = useElapsed(!!test && test.status === "active", recorded);

  const goTo = useCallback(
    (i: number) => {
      setIndex(i);
      setShowSolution(false);
      shownAt.current = Date.now();
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [],
  );

  const goNext = useCallback(() => {
    if (index === null) return;
    // Önce ileride cevaplanmamış soru ara, yoksa baştan ara.
    const after = items.findIndex((it, i) => i > index && !it.answered);
    const before = items.findIndex((it) => !it.answered);
    const next = after !== -1 ? after : before;
    if (next !== -1) goTo(next);
    else if (index < items.length - 1) goTo(index + 1);
  }, [index, items, goTo]);

  const choose = useCallback(
    (selectedIndex: number | null) => {
      if (!current || current.answered || answer.isPending) return;
      answer.mutate({
        itemId: current.id,
        selectedIndex,
        timeSpentSec: Math.round((Date.now() - shownAt.current) / 1000),
      });
    },
    [current, answer],
  );

  // Klavye kısayolları
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (reportFor || confirmFinish) return;
      const tag = (e.target as HTMLElement).tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      const k = e.key.toUpperCase();
      const letterIdx = LETTERS.indexOf(k as (typeof LETTERS)[number]);
      const numIdx = ["1", "2", "3", "4", "5"].indexOf(e.key);
      if (current && !current.answered) {
        if (letterIdx !== -1) choose(letterIdx);
        else if (numIdx !== -1) choose(numIdx);
      } else if (current?.answered && (e.key === "Enter" || e.key === "ArrowRight")) {
        if (allAnswered) setConfirmFinish(true);
        else goNext();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [current, choose, goNext, allAnswered, reportFor, confirmFinish]);

  if (error) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20">
        <EmptyState
          title="Test bulunamadı"
          action={
            <Link href="/panel" className="btn btn-secondary btn-sm">
              Panele dön
            </Link>
          }
        />
      </div>
    );
  }

  if (!test || !current || index === null) {
    return (
      <div className="mx-auto max-w-3xl space-y-4 px-4 py-20">
        <Skeleton className="h-8 w-1/2" />
        <Skeleton className="h-40" />
        {[0, 1, 2, 3, 4].map((i) => (
          <Skeleton key={i} className="h-14" />
        ))}
      </div>
    );
  }

  const blankCount = items.length - answeredCount;

  return (
    <>
      {/* ---------- Üst bar ---------- */}
      <header className="sticky top-0 z-30 border-b border-line bg-surface">
        <div className="mx-auto flex h-14 max-w-6xl items-center gap-4 px-4 sm:px-6">
          <Link
            href="/panel"
            className="rounded-lg p-2 text-ink-3 hover:bg-paper-2 hover:text-ink"
            title="Testten çık (kaldığın yer kaydedilir)"
            aria-label="Testten çık"
          >
            <X className="size-5" />
          </Link>
          <div className="min-w-0 flex-1">
            <div className="truncate text-sm font-bold">{test.title}</div>
            <ProgressBar value={(answeredCount / items.length) * 100} className="mt-1 h-1.5" />
          </div>
          <div className="hidden text-sm font-bold text-ink-2 tabular-nums sm:block">{elapsed}</div>
          <button
            onClick={() => setConfirmFinish(true)}
            className="btn btn-secondary btn-sm"
          >
            Testi bitir
          </button>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[minmax(0,1fr)_240px]">
        {/* ---------- Soru ---------- */}
        <main key={current.id} className="animate-rise min-w-0">
          {showReused && (
            <div className="mb-5 flex items-start gap-3 rounded-xl border border-warn/30 bg-warn-soft px-4 py-3 text-sm">
              <span className="flex-1">
                Bu konularda yeni soru kalmadığı için daha önce çözdüğün{" "}
                <b>{reusedCount} soru</b> tekrar geldi. Yeni sorular hazırlandıkça tekrar
                gelmeyecek.
              </span>
              <button
                onClick={() => setShowReused(false)}
                className="rounded p-0.5 text-ink-3 hover:text-ink"
                aria-label="Kapat"
              >
                <X className="size-4" />
              </button>
            </div>
          )}
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <span className="text-sm font-extrabold text-ink">
              Soru {index + 1}
              <span className="font-bold text-ink-3"> / {items.length}</span>
            </span>
            <span className="chip">
              {current.subjectName} · {current.topicName}
            </span>
            <span className="chip">{DIFFICULTY_LABEL[current.difficulty]}</span>
            {current.code && (
              <span className="ml-auto font-mono text-xs text-ink-3" title="Soru kodu (hata bildirirken işe yarar)">
                {current.code}
              </span>
            )}
          </div>

          <div className="card px-5 py-6 sm:px-8 sm:py-7">
            <QuestionBody passage={current.passage} stem={current.stem} />
          </div>

          <div className="mt-4 space-y-2.5">
            {current.options.map((opt, i) => {
              const letter = LETTERS[i]!;
              const isCorrect = current.answered && current.correctIndex === i;
              const isWrongPick =
                current.answered && current.selectedIndex === i && !current.isCorrect;
              const faded = current.answered && !isCorrect && !isWrongPick;
              const pending = answer.isPending && answer.variables?.selectedIndex === i;
              return (
                <button
                  key={i}
                  disabled={current.answered || answer.isPending}
                  onClick={() => choose(i)}
                  className={cn(
                    "flex w-full items-center gap-4 rounded-2xl border-2 bg-surface px-4 py-3 text-left transition",
                    !current.answered && "border-line hover:border-line-2 hover:bg-paper active:scale-[0.995]",
                    isCorrect && "border-ok bg-ok-soft",
                    isWrongPick && "border-bad bg-bad-soft",
                    faded && "border-line opacity-55",
                    pending && "border-brand bg-brand-soft",
                  )}
                >
                  <span
                    className={cn(
                      "flex size-9 shrink-0 items-center justify-center rounded-xl text-[15px] font-extrabold",
                      isCorrect
                        ? "bg-ok text-white"
                        : isWrongPick
                          ? "bg-bad text-white"
                          : pending
                            ? "bg-brand text-white"
                            : "bg-paper-2 text-ink-2",
                    )}
                  >
                    {pending ? (
                      <Spinner />
                    ) : isCorrect ? (
                      <Check className="size-[18px]" strokeWidth={3} />
                    ) : isWrongPick ? (
                      <X className="size-[18px]" strokeWidth={3} />
                    ) : (
                      letter
                    )}
                  </span>
                  <InlineMarkdown className="text-[16.5px] font-medium">{opt}</InlineMarkdown>
                </button>
              );
            })}
          </div>

          {answer.error && (
            <p className="mt-3 text-sm font-medium text-bad">
              Cevabın kaydedilemedi. Bağlantını kontrol edip tekrar dene.
            </p>
          )}

          {/* ---------- Cevap sonrası ---------- */}
          {current.answered ? (
            <Feedback
              item={current}
              showSolution={showSolution}
              onToggleSolution={() => setShowSolution((s) => !s)}
            />
          ) : (
            <div className="mt-5 flex items-center justify-between">
              <button
                onClick={() => choose(null)}
                disabled={answer.isPending}
                className="btn btn-ghost btn-sm"
              >
                Boş bırak
              </button>
              <span className="hidden items-center gap-1.5 text-xs text-ink-3 sm:flex">
                <Keyboard className="size-3.5" />
                A–E tuşlarıyla da seçebilirsin
              </span>
            </div>
          )}

          <div className="mt-6 flex items-center justify-between gap-3 border-t border-line pt-5">
            <button
              onClick={() => index > 0 && goTo(index - 1)}
              disabled={index === 0}
              className="btn btn-ghost btn-sm"
            >
              <ArrowLeft className="size-4" />
              Önceki
            </button>
            {current.answered &&
              (allAnswered ? (
                <button onClick={() => setConfirmFinish(true)} className="btn btn-ok">
                  Sonuçları gör
                  <ArrowRight className="size-4" strokeWidth={2.5} />
                </button>
              ) : (
                <button onClick={goNext} className="btn btn-primary">
                  Sonraki soru
                  <ArrowRight className="size-4" strokeWidth={2.5} />
                </button>
              ))}
            {!current.answered && index < items.length - 1 && (
              <button onClick={() => goTo(index + 1)} className="btn btn-ghost btn-sm">
                Sonra bak
                <ArrowRight className="size-4" />
              </button>
            )}
          </div>

          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <button
              onClick={() => setReportFor(current.questionId)}
              className="inline-flex items-center gap-1.5 font-semibold text-ink-3 hover:text-ink"
            >
              <Flag className="size-3.5" />
              Soruda hata var
            </button>
            <Link
              href={`/dersler/${current.subjectSlug}/${current.topicSlug}`}
              target="_blank"
              className="inline-flex items-center gap-1.5 font-semibold text-ink-3 hover:text-ink"
            >
              <BookOpen className="size-3.5" />
              Konu anlatımı
            </Link>
          </div>
        </main>

        {/* ---------- Soru gezgini ---------- */}
        <aside className="lg:sticky lg:top-22 lg:self-start">
          <div className="card p-4">
            <div className="mb-3 flex items-center justify-between text-sm">
              <span className="font-bold">Sorular</span>
              <span className="text-ink-3">
                {answeredCount}/{items.length}
              </span>
            </div>
            <div className="grid grid-cols-8 gap-1.5 lg:grid-cols-5">
              {items.map((it, i) => (
                <button
                  key={it.id}
                  onClick={() => goTo(i)}
                  className={cn(
                    "flex aspect-square items-center justify-center rounded-lg text-xs font-bold transition",
                    !it.answered && "bg-paper-2 text-ink-2 hover:bg-line",
                    it.answered && it.isCorrect && "bg-ok text-white",
                    it.answered && !it.isCorrect && it.selectedIndex !== null && "bg-bad text-white",
                    it.answered && it.selectedIndex === null && "bg-line-2 text-ink",
                    i === index && "ring-2 ring-ink ring-offset-2",
                  )}
                  aria-label={`Soru ${i + 1}`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
            <div className="mt-4 space-y-1.5 border-t border-line pt-3 text-xs text-ink-3">
              <Legend className="bg-ok" label="Doğru" />
              <Legend className="bg-bad" label="Yanlış" />
              <Legend className="bg-line-2" label="Boş" />
              <Legend className="bg-paper-2" label="Cevaplanmadı" />
            </div>
          </div>
        </aside>
      </div>

      {reportFor && <ReportDialog questionId={reportFor} onClose={() => setReportFor(null)} />}

      {confirmFinish && (
        <div className="fixed inset-0 z-50 flex items-end justify-center px-4 pb-4 sm:items-center sm:pb-0">
          <div className="absolute inset-0 bg-black/50" onClick={() => setConfirmFinish(false)} />
          <div className="card animate-rise relative w-full max-w-sm p-6">
            <h2 className="text-lg font-extrabold">Testi bitirmek istiyor musun?</h2>
            <p className="mt-2 text-[15px] text-ink-2">
              {blankCount > 0
                ? `${blankCount} soruyu henüz cevaplamadın. Bitirirsen boş sayılacak.`
                : "Bütün soruları cevapladın. Sonuçlarını görelim."}
            </p>
            <div className="mt-6 flex justify-end gap-2">
              <button onClick={() => setConfirmFinish(false)} className="btn btn-ghost btn-sm">
                {blankCount > 0 ? "Devam et" : "Vazgeç"}
              </button>
              <button
                onClick={() => finish.mutate({ id: testId })}
                disabled={finish.isPending}
                className="btn btn-primary btn-sm"
              >
                {finish.isPending && <Spinner />}
                Bitir
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function Legend({ className, label }: { className: string; label: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className={cn("size-3 rounded", className)} />
      {label}
    </div>
  );
}

function Feedback({
  item,
  showSolution,
  onToggleSolution,
}: {
  item: Item;
  showSolution: boolean;
  onToggleSolution: () => void;
}) {
  const correctLetter = item.correctIndex !== null ? LETTERS[item.correctIndex]! : "";
  const pickedLetter = item.selectedIndex !== null ? LETTERS[item.selectedIndex]! : null;

  const headline = useMemo(() => {
    if (item.isCorrect) {
      const options = ["Doğru!", "Doğru cevap.", "Aynen öyle.", "Tam isabet."];
      return options[item.order % options.length]!;
    }
    if (pickedLetter === null) return `Boş bıraktın. Doğru cevap ${correctLetter}.`;
    return `Yanlış. Doğru cevap ${correctLetter}.`;
  }, [item.isCorrect, item.order, pickedLetter, correctLetter]);

  return (
    <div className="animate-rise mt-5 space-y-3">
      <div
        className={cn(
          "rounded-2xl border-2 px-5 py-4",
          item.isCorrect ? "border-ok/40 bg-ok-soft" : "border-bad/30 bg-bad-soft",
        )}
      >
        <div
          className={cn(
            "flex items-center gap-2 text-[17px] font-extrabold",
            item.isCorrect ? "text-ok-dark" : "text-bad-dark",
          )}
        >
          {item.isCorrect ? (
            <Check className="size-5" strokeWidth={3} />
          ) : (
            <X className="size-5" strokeWidth={3} />
          )}
          {headline}
        </div>
        {item.feedback && pickedLetter && (
          <p className="mt-2 text-[15px] leading-relaxed text-ink">
            <span className="font-bold">{ACC[pickedLetter]} seçtin.</span>{" "}
            <InlineMarkdown>{item.feedback}</InlineMarkdown>
          </p>
        )}
      </div>

      {item.solution && (
        <div className="card overflow-hidden">
          <button
            onClick={onToggleSolution}
            className="flex w-full items-center justify-between px-5 py-3.5 text-left font-bold hover:bg-paper"
          >
            Çözüm
            <ChevronDown
              className={cn("size-4 text-ink-3 transition", showSolution && "rotate-180")}
            />
          </button>
          {showSolution && (
            <div className="border-t border-line px-5 py-5">
              <Markdown>{item.solution}</Markdown>
              {item.altSolution && (
                <div className="mt-4 rounded-xl bg-marker-soft px-4 py-3">
                  <div className="eyebrow mb-1">Pratik yol</div>
                  <Markdown>{item.altSolution}</Markdown>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
