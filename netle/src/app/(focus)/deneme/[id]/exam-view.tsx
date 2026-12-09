"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Bookmark, ClipboardList, Eraser, X } from "lucide-react";

import { api } from "~/trpc/react";
import { InlineMarkdown, QuestionBody } from "~/components/markdown";
import { EmptyState, Skeleton, Spinner } from "~/components/ui";
import { cn, LETTERS } from "~/lib/utils";

function formatClock(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
}

export function ExamView({ testId }: { testId: string }) {
  const router = useRouter();
  const utils = api.useUtils();
  const { data, error } = api.exam.get.useQuery({ id: testId }, { refetchOnWindowFocus: false });

  const [index, setIndex] = useState(0);
  const [now, setNow] = useState(() => Date.now());
  const [confirmFinish, setConfirmFinish] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const clockOffset = useRef(0);
  const finishing = useRef(false);

  // Sunucu saatine göre geri sayım (bilgisayar saati yanlış olsa bile doğru çalışsın)
  useEffect(() => {
    if (data) clockOffset.current = new Date(data.serverNow).getTime() - Date.now();
  }, [data]);
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (data?.status === "finished") router.replace(`/test/${testId}/sonuc`);
  }, [data?.status, router, testId]);

  const setItem = useCallback(
    (itemId: string, patch: { selectedIndex?: number | null; flagged?: boolean }) => {
      utils.exam.get.setData({ id: testId }, (old) =>
        old
          ? {
              ...old,
              items: old.items.map((i) =>
                i.id === itemId
                  ? {
                      ...i,
                      ...patch,
                      ...(patch.selectedIndex !== undefined ? { answered: patch.selectedIndex !== null } : {}),
                    }
                  : i,
              ),
            }
          : old,
      );
    },
    [utils, testId],
  );

  const answer = api.exam.answer.useMutation({
    onMutate: (v) => setItem(v.itemId, { selectedIndex: v.selectedIndex }),
    onError: () => void utils.exam.get.invalidate({ id: testId }),
  });
  const flag = api.exam.flag.useMutation({
    onMutate: (v) => setItem(v.itemId, { flagged: v.flagged }),
  });
  const finish = api.exam.finish.useMutation({
    onSuccess: () => {
      void utils.stats.invalidate();
      void utils.exam.invalidate();
      void utils.test.invalidate();
      void utils.notebook.invalidate();
      router.push(`/test/${testId}/sonuc`);
    },
  });

  const items = useMemo(() => data?.items ?? [], [data?.items]);
  const current = items[index];
  const deadline = data ? new Date(data.deadline).getTime() : 0;
  const remaining = deadline - (now + clockOffset.current);

  // Süre dolunca otomatik bitir
  useEffect(() => {
    if (data?.status === "active" && remaining <= 0 && !finishing.current) {
      finishing.current = true;
      finish.mutate({ id: testId });
    }
  }, [remaining, data?.status, finish, testId]);

  const go = useCallback(
    (i: number) => {
      if (i < 0 || i >= items.length) return;
      setIndex(i);
      setSheetOpen(false);
      window.scrollTo({ top: 0 });
    },
    [items.length],
  );

  const choose = useCallback(
    (selectedIndex: number | null) => {
      if (!current) return;
      // Seçili şıkka tekrar tıklamak cevabı temizler
      const next = current.selectedIndex === selectedIndex ? null : selectedIndex;
      answer.mutate({ itemId: current.id, selectedIndex: next });
    },
    [current, answer],
  );

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (confirmFinish) return;
      const tag = (e.target as HTMLElement).tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      const li = LETTERS.indexOf(e.key.toUpperCase() as (typeof LETTERS)[number]);
      if (li !== -1) choose(li);
      else if (e.key === "ArrowRight") go(index + 1);
      else if (e.key === "ArrowLeft") go(index - 1);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [choose, go, index, confirmFinish]);

  if (error) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20">
        <EmptyState
          title="Deneme bulunamadı"
          action={
            <Link href="/deneme" className="btn btn-secondary btn-sm">
              Denemelere dön
            </Link>
          }
        />
      </div>
    );
  }
  if (!data || !current) {
    return (
      <div className="mx-auto max-w-3xl space-y-4 px-4 py-20">
        <Skeleton className="h-8 w-1/2" />
        <Skeleton className="h-48" />
      </div>
    );
  }

  const section = data.sections.find((s) => index >= s.start && index < s.start + s.count) ?? data.sections[0]!;
  const answeredCount = items.filter((i) => i.selectedIndex !== null).length;
  const flaggedCount = items.filter((i) => i.flagged).length;
  const lowTime = remaining < 5 * 60 * 1000;

  const sheet = (
    <OpticSheet
      section={section}
      items={items}
      index={index}
      onGo={go}
      onAnswer={(itemId, sel) => answer.mutate({ itemId, selectedIndex: sel })}
    />
  );

  return (
    <>
      {/* ---------- Üst bar ---------- */}
      <header className="sticky top-0 z-30 border-b border-line bg-surface">
        <div className="mx-auto flex h-14 max-w-7xl items-center gap-3 px-4 sm:px-6">
          <Link
            href="/deneme"
            className="rounded-lg p-2 text-ink-3 hover:bg-paper-2 hover:text-ink"
            title="Çık (süre işlemeye devam eder)"
            aria-label="Denemeden çık"
          >
            <X className="size-5" />
          </Link>
          <div className="min-w-0 flex-1 truncate text-sm font-bold">{data.title}</div>
          <div
            className={cn(
              "rounded-lg px-3 py-1.5 font-mono text-[15px] font-bold tabular-nums",
              lowTime ? "bg-bad-soft text-bad-dark" : "bg-paper-2",
            )}
            aria-live="polite"
            title="Kalan süre"
          >
            {formatClock(remaining)}
          </div>
          <button onClick={() => setConfirmFinish(true)} className="btn btn-primary btn-sm">
            Bitir
          </button>
        </div>
        {data.sections.length > 1 && (
          <div className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 pb-2 sm:px-6">
            {data.sections.map((s) => {
              const done = items.slice(s.start, s.start + s.count).filter((i) => i.selectedIndex !== null).length;
              const active = s === section;
              return (
                <button
                  key={s.name}
                  onClick={() => go(s.start)}
                  className={cn(
                    "shrink-0 rounded-lg px-3 py-1.5 text-sm font-bold whitespace-nowrap transition",
                    active ? "bg-ink text-paper" : "text-ink-2 hover:bg-paper-2",
                  )}
                >
                  {s.name}
                  <span className={cn("ml-1.5 text-xs font-semibold", active ? "opacity-70" : "text-ink-3")}>
                    {done}/{s.count}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </header>

      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[minmax(0,1fr)_300px]">
        <main key={current.id} className="animate-rise min-w-0">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="text-sm font-extrabold">
                Soru {index - section.start + 1}
                <span className="font-bold text-ink-3"> / {section.count}</span>
              </span>
              <span className="chip">{section.name}</span>
            </div>
            <button
              onClick={() => flag.mutate({ itemId: current.id, flagged: !current.flagged })}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-bold transition",
                current.flagged ? "bg-marker text-on-marker" : "text-ink-3 hover:bg-paper-2 hover:text-ink",
              )}
            >
              <Bookmark className={cn("size-4", current.flagged && "fill-current")} />
              {current.flagged ? "İşaretli" : "Sonra dön"}
            </button>
          </div>

          <div className="card px-5 py-6 sm:px-8 sm:py-7">
            <QuestionBody passage={current.passage} stem={current.stem} />
          </div>

          <div className="mt-4 space-y-2.5">
            {current.options.map((opt, i) => {
              const on = current.selectedIndex === i;
              return (
                <button
                  key={i}
                  onClick={() => choose(i)}
                  className={cn(
                    "flex w-full items-center gap-4 rounded-2xl border-2 bg-surface px-4 py-3 text-left transition",
                    on ? "border-ink" : "border-line hover:border-line-2 hover:bg-paper",
                  )}
                >
                  <span
                    className={cn(
                      "flex size-9 shrink-0 items-center justify-center rounded-full border-2 text-[15px] font-extrabold transition",
                      on ? "border-ink bg-ink text-paper" : "border-line-2 text-ink-2",
                    )}
                  >
                    {LETTERS[i]}
                  </span>
                  <InlineMarkdown className="text-[16.5px] font-medium">{opt}</InlineMarkdown>
                </button>
              );
            })}
          </div>

          <div className="mt-6 flex items-center justify-between gap-3 border-t border-line pt-5">
            <button onClick={() => go(index - 1)} disabled={index === 0} className="btn btn-ghost btn-sm">
              <ArrowLeft className="size-4" />
              Önceki
            </button>
            {current.selectedIndex !== null && (
              <button onClick={() => choose(null)} className="btn btn-ghost btn-sm">
                <Eraser className="size-4" />
                Cevabı sil
              </button>
            )}
            {index < items.length - 1 ? (
              <button onClick={() => go(index + 1)} className="btn btn-primary btn-sm">
                Sonraki
                <ArrowRight className="size-4" />
              </button>
            ) : (
              <button onClick={() => setConfirmFinish(true)} className="btn btn-ok btn-sm">
                Sınavı bitir
              </button>
            )}
          </div>

          <button
            onClick={() => setSheetOpen(true)}
            className="btn btn-secondary mt-6 w-full lg:hidden"
          >
            <ClipboardList className="size-4" />
            Cevap kâğıdı · {answeredCount}/{items.length}
          </button>
        </main>

        <aside className="hidden lg:sticky lg:top-32 lg:block lg:self-start">{sheet}</aside>
      </div>

      {sheetOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setSheetOpen(false)} />
          <div className="animate-rise absolute inset-x-0 bottom-0 max-h-[80vh] overflow-y-auto rounded-t-2xl bg-paper p-4">
            {sheet}
          </div>
        </div>
      )}

      {confirmFinish && (
        <div className="fixed inset-0 z-50 flex items-end justify-center px-4 pb-4 sm:items-center sm:pb-0">
          <div className="absolute inset-0 bg-black/50" onClick={() => setConfirmFinish(false)} />
          <div className="card animate-rise relative w-full max-w-sm p-6">
            <h2 className="text-lg font-extrabold">Sınavı bitirmek istiyor musun?</h2>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center text-sm">
              <div className="rounded-lg bg-paper-2 py-2">
                <div className="text-lg font-extrabold">{answeredCount}</div>
                <div className="text-xs text-ink-3">Cevaplı</div>
              </div>
              <div className="rounded-lg bg-paper-2 py-2">
                <div className="text-lg font-extrabold">{items.length - answeredCount}</div>
                <div className="text-xs text-ink-3">Boş</div>
              </div>
              <div className="rounded-lg bg-marker-soft py-2">
                <div className="text-lg font-extrabold">{flaggedCount}</div>
                <div className="text-xs text-ink-3">İşaretli</div>
              </div>
            </div>
            <p className="mt-4 text-sm text-ink-2">
              Bitirdikten sonra cevaplarını değiştiremezsin. Süren {formatClock(remaining)} daha var.
            </p>
            <div className="mt-6 flex justify-end gap-2">
              <button onClick={() => setConfirmFinish(false)} className="btn btn-ghost btn-sm">
                Devam et
              </button>
              <button
                onClick={() => {
                  finishing.current = true;
                  finish.mutate({ id: testId });
                }}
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

/** Gerçek sınavdaki optik form: bölümün bütün soruları, baloncuklarla. */
function OpticSheet({
  section,
  items,
  index,
  onGo,
  onAnswer,
}: {
  section: { name: string; start: number; count: number };
  items: Array<{ id: string; selectedIndex: number | null; flagged: boolean }>;
  index: number;
  onGo: (i: number) => void;
  onAnswer: (itemId: string, sel: number | null) => void;
}) {
  const rows = items.slice(section.start, section.start + section.count);
  return (
    <div className="card overflow-hidden">
      <div className="flex items-center justify-between border-b border-line bg-paper px-4 py-2.5">
        <span className="text-xs font-extrabold tracking-wide uppercase">Cevap kâğıdı</span>
        <span className="truncate pl-2 text-xs text-ink-3">{section.name}</span>
      </div>
      <div className="max-h-[calc(100vh-15rem)] overflow-y-auto px-3 py-2">
        {rows.map((it, r) => {
          const i = section.start + r;
          return (
            <div
              key={it.id}
              className={cn(
                "flex items-center gap-2 rounded-lg px-1.5 py-1",
                i === index && "bg-brand-soft",
              )}
            >
              <button
                onClick={() => onGo(i)}
                className={cn(
                  "w-8 shrink-0 rounded text-right text-xs font-bold tabular-nums hover:underline",
                  it.flagged ? "bg-marker px-1 text-on-marker" : "text-ink-2",
                )}
                title={it.flagged ? "İşaretli soru" : `Soru ${r + 1}`}
              >
                {r + 1}
              </button>
              <div className="flex gap-1.5">
                {LETTERS.map((l, li) => (
                  <button
                    key={l}
                    className="optic-bubble"
                    data-on={it.selectedIndex === li}
                    onClick={() => onAnswer(it.id, it.selectedIndex === li ? null : li)}
                    aria-label={`Soru ${r + 1} ${l} şıkkı`}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
