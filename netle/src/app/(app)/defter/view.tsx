"use client";

import Link from "next/link";
import { useState } from "react";
import { BookOpen, ChevronDown, PencilLine, Trash2 } from "lucide-react";

import { api, type RouterOutputs } from "~/trpc/react";
import { InlineMarkdown, Markdown, QuestionBody } from "~/components/markdown";
import { Skeleton } from "~/components/ui";
import { subjectColor } from "~/components/subject-colors";
import { MutationOverlay } from "~/components/start-test";
import { cn, formatDate, LETTERS } from "~/lib/utils";
import { useRouter } from "next/navigation";

type Data = RouterOutputs["notebook"]["list"];
type Entry = Data["entries"][number];
type Status = "open" | "done" | "all";

export function NotebookView() {
  const [status, setStatus] = useState<Status>("open");
  const [subject, setSubject] = useState<string | undefined>(undefined);
  const input = { status, subjectSlug: subject };
  const { data } = api.notebook.list.useQuery(input);
  const router = useRouter();
  const retry = api.notebook.retry.useMutation({
    onSuccess: (r) => router.push(`/test/${r.testId}`),
  });

  return (
    <>
      <MutationOverlay m={retry} />

      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-[28px] leading-tight font-extrabold tracking-tight sm:text-[32px]">
            Yanlış defterin
          </h1>
          <p className="mt-1 font-hand text-2xl text-pen">
            Her yanlış bir ders. Üstünden geçtikçe tikle!
          </p>
        </div>
        {data && data.counts.open > 0 && (
          <button
            className="btn btn-primary"
            disabled={retry.isPending}
            onClick={() => retry.mutate({ count: 10, subjectSlug: subject })}
          >
            <PencilLine className="size-4" strokeWidth={2.5} />
            Defterden 10 soru çöz
          </button>
        )}
      </div>
      {retry.error && <p className="-mt-4 mb-4 text-sm font-medium text-bad">{retry.error.message}</p>}

      {/* Sekmeler ve ders filtresi */}
      <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="inline-flex self-start rounded-xl border border-line bg-surface p-1">
          {(
            [
              ["open", "Bakılacaklar", data?.counts.open],
              ["done", "Üstünden geçtiklerim", data?.counts.done],
              ["all", "Hepsi", data ? data.counts.open + data.counts.done : undefined],
            ] as const
          ).map(([k, label, n]) => (
            <button
              key={k}
              onClick={() => setStatus(k)}
              className={cn(
                "h-8 rounded-lg px-3 text-sm font-bold transition",
                status === k ? "bg-ink text-paper" : "text-ink-2 hover:text-ink",
              )}
            >
              {label}
              {n !== undefined && <span className="ml-1.5 opacity-60">{n}</span>}
            </button>
          ))}
        </div>
        {data && data.subjects.length > 1 && (
          <div className="flex flex-wrap gap-1.5">
            <button
              onClick={() => setSubject(undefined)}
              className={cn("chip py-1", !subject && "border-ink text-ink")}
            >
              Tüm dersler
            </button>
            {data.subjects.map((s) => (
              <button
                key={s.slug}
                onClick={() => setSubject(s.slug === subject ? undefined : s.slug)}
                className={cn("chip py-1", s.slug === subject && "border-ink text-ink")}
              >
                <span className={cn("size-2 rounded-full", subjectColor(s.color).dot)} />
                {s.name}
                {s.open > 0 && <span className="text-ink-3">{s.open}</span>}
              </button>
            ))}
          </div>
        )}
      </div>

      {!data ? (
        <Skeleton className="h-[480px]" />
      ) : (
        <div className="notebook-paper relative overflow-hidden rounded-2xl border border-line shadow-[0_10px_30px_-18px_rgba(26,30,41,0.35)]">
          {/* Spiral delikleri */}
          <div className="pointer-events-none absolute inset-y-0 left-3 flex flex-col gap-[26px] pt-6" aria-hidden>
            {Array.from({ length: 60 }, (_, i) => (
              <span key={i} className="size-3 rounded-full border border-line-2 bg-paper shadow-[inset_0_1px_2px_rgba(0,0,0,0.15)]" />
            ))}
          </div>

          <div className="py-4 pr-4 pl-[68px] sm:pr-8">
            {data.entries.length === 0 ? (
              <EmptyPage status={status} />
            ) : (
              data.entries.map((e) => <EntryCard key={e.id} entry={e} input={input} />)
            )}
          </div>
        </div>
      )}
    </>
  );
}

function EmptyPage({ status }: { status: Status }) {
  return (
    <div className="py-16 text-center">
      <p className="font-hand text-4xl text-pen">
        {status === "done" ? "Henüz tik yok." : "Defterin tertemiz!"}
      </p>
      <p className="mx-auto mt-3 max-w-sm text-[15px] text-ink-2">
        {status === "done"
          ? "Bir sorunun üstünden geçtiğinde yanındaki kutuyu işaretle, buraya taşınsın."
          : "Testlerde yanlış yaptığın ya da boş bıraktığın sorular otomatik olarak buraya düşer."}
      </p>
      {status !== "done" && (
        <Link href="/test/olustur" className="btn btn-secondary btn-sm mt-6">
          Test çöz
        </Link>
      )}
    </div>
  );
}

function HandCheckbox({ checked, onClick }: { checked: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="group/cb -m-1 shrink-0 rounded-lg p-1 hover:bg-paper-2"
      aria-label={checked ? "Tiki kaldır" : "Üstünden geçtim olarak işaretle"}
      aria-pressed={checked}
    >
      <svg viewBox="0 0 32 32" className="size-8">
        {/* Elle çizilmiş kutu */}
        <path
          d="M5 6.5 C 11 5.2, 21 5.6, 27 6 C 27.4 12, 26.8 20, 27.2 26.5 C 20 27.2, 12 26.6, 5.4 27 C 4.8 20, 5.3 12, 5 6.5 Z"
          fill="none"
          className="stroke-ink-3 group-hover/cb:stroke-ink-2"
          strokeWidth={1.8}
          strokeLinejoin="round"
        />
        <path
          d="M9 16.5 L 14 22 L 25.5 7.5"
          pathLength={1}
          fill="none"
          className="pen-tick stroke-ok"
          strokeWidth={3.4}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}

function EntryCard({ entry, input }: { entry: Entry; input: { status: Status; subjectSlug?: string } }) {
  const utils = api.useUtils();
  const done = !!entry.reviewedAt;
  const [expanded, setExpanded] = useState(!done);
  const [showSolution, setShowSolution] = useState(false);
  const [editingNote, setEditingNote] = useState(false);
  const [note, setNote] = useState(entry.note ?? "");

  // Liste önbelleğini yerinde güncelle: tiklenen soru animasyonla üstü çizili kalsın, hemen kaybolmasın.
  function patch(fn: (e: Entry) => Entry | null, counts?: (c: Data["counts"]) => Data["counts"]) {
    utils.notebook.list.setData(input, (old) =>
      old
        ? {
            ...old,
            counts: counts ? counts(old.counts) : old.counts,
            entries: old.entries.flatMap((e) => {
              if (e.id !== entry.id) return [e];
              const r = fn(e);
              return r ? [r] : [];
            }),
          }
        : old,
    );
  }

  const toggle = api.notebook.toggle.useMutation({
    onMutate: ({ done: d }) => {
      patch(
        (e) => ({ ...e, reviewedAt: d ? new Date() : null, reviewMethod: d ? "manual" : null }),
        (c) => (d ? { open: c.open - 1, done: c.done + 1 } : { open: c.open + 1, done: c.done - 1 }),
      );
      if (d) setTimeout(() => setExpanded(false), 650);
      else setExpanded(true);
    },
  });
  const saveNote = api.notebook.setNote.useMutation({
    onMutate: ({ note: n }) => patch((e) => ({ ...e, note: n.trim() || null })),
  });
  const remove = api.notebook.remove.useMutation({
    onMutate: () => patch(() => null, (c) => (done ? { ...c, done: c.done - 1 } : { ...c, open: c.open - 1 })),
  });

  return (
    <article className={cn("relative border-b border-dashed border-notebook-line py-6 last:border-b-0", done && "is-done")}>
      <div className="flex items-start gap-3">
        <HandCheckbox checked={done} onClick={() => toggle.mutate({ id: entry.id, done: !done })} />
        <div className="min-w-0 flex-1 pt-0.5">
          <div className="flex flex-wrap items-baseline gap-x-2">
            <span className="relative inline-block">
              <span className={cn("font-hand text-[27px] leading-none text-pen transition-opacity", done && "opacity-60")}>
                {entry.topicName}
              </span>
              <svg
                className="pointer-events-none absolute -inset-x-1 top-1/2 h-4 w-[calc(100%+8px)] -translate-y-1/3 overflow-visible"
                viewBox="0 0 100 20"
                preserveAspectRatio="none"
                aria-hidden
              >
                <path
                  d="M1 12 C 18 8, 32 15, 50 10.5 S 82 8, 99 11.5"
                  pathLength={1}
                  fill="none"
                  className="pen-strike"
                  strokeWidth={2.6}
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </span>
            <span className="text-sm text-ink-3">
              {entry.subjectName} · {formatDate(entry.createdAt)}
            </span>
          </div>
        </div>

        {done && (
          <span
            className={cn(
              "animate-stamp pointer-events-none absolute top-5 right-0 rounded-lg border-[2.5px] px-2 py-0.5 font-hand text-2xl leading-none",
              entry.reviewMethod === "retry" ? "border-brand text-brand" : "border-ok text-ok",
            )}
          >
            {entry.reviewMethod === "retry" ? "Tekrarda doğru!" : "Tamam!"}
          </span>
        )}
      </div>

      {done && !expanded ? (
        <button
          onClick={() => setExpanded(true)}
          className="mt-2 ml-11 inline-flex items-center gap-1 text-sm font-semibold text-ink-3 hover:text-ink"
        >
          Soruyu göster
          <ChevronDown className="size-3.5" />
        </button>
      ) : (
        <div className={cn("mt-3 ml-11 transition-opacity", done && "opacity-70")}>
          <QuestionBody passage={entry.passage} stem={entry.stem} />

          <div className="mt-4 space-y-1.5">
            {entry.options.map((opt, i) => {
              const picked = entry.selectedIndex === i;
              const correct = entry.correctIndex === i;
              return (
                <div key={i} className="flex items-center gap-3 py-0.5">
                  <span className="relative flex size-8 shrink-0 items-center justify-center text-[15px] font-bold">
                    {LETTERS[i]}
                    {picked && (
                      <svg viewBox="0 0 40 40" className="absolute -inset-1 size-10" aria-hidden>
                        <path
                          d="M20 4 C 31 3.5, 37 11, 36 20 C 35 30, 27 36.5, 18.5 36 C 9 35.5, 3.5 28, 4.5 19 C 5.5 10.5, 12 5, 22 5.5"
                          fill="none"
                          className="stroke-bad"
                          strokeWidth={2.2}
                          strokeLinecap="round"
                        />
                      </svg>
                    )}
                    {correct && (
                      <svg viewBox="0 0 24 24" className="absolute -right-2.5 -bottom-1 size-5" aria-hidden>
                        <path d="M3 13 L 9 19 L 21 5" fill="none" className="stroke-ok" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </span>
                  <InlineMarkdown className={cn("text-[16px]", correct && "font-semibold")}>{opt}</InlineMarkdown>
                  {picked && <span className="font-hand text-xl text-bad">senin cevabın</span>}
                  {correct && <span className="font-hand text-xl text-ok">doğrusu</span>}
                </div>
              );
            })}
            {entry.selectedIndex === null && (
              <p className="font-hand text-xl text-ink-3">Bu soruyu boş bırakmıştın.</p>
            )}
          </div>

          {entry.feedback && (
            <p className="mt-3 font-hand text-[22px] leading-snug text-bad-dark">
              ← <InlineMarkdown>{entry.feedback}</InlineMarkdown>
            </p>
          )}

          {/* Kişisel not: yapışkan not kâğıdı */}
          {(entry.note ?? editingNote) && (
            <div className="mt-4 max-w-md -rotate-1 rounded-sm bg-marker-soft px-4 py-3 shadow-[2px_3px_0_rgba(0,0,0,0.06)]">
              {editingNote ? (
                <>
                  <textarea
                    autoFocus
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    maxLength={1000}
                    rows={3}
                    placeholder="Bu soruda neye dikkat etmeliydin?"
                    className="w-full resize-none bg-transparent font-hand text-[22px] leading-snug outline-none placeholder:text-ink-3"
                  />
                  <div className="mt-1 flex justify-end gap-2">
                    <button onClick={() => setEditingNote(false)} className="text-sm font-semibold text-ink-3 hover:text-ink">
                      Vazgeç
                    </button>
                    <button
                      onClick={() => {
                        saveNote.mutate({ id: entry.id, note });
                        setEditingNote(false);
                      }}
                      className="text-sm font-bold text-brand"
                    >
                      Kaydet
                    </button>
                  </div>
                </>
              ) : (
                <button onClick={() => setEditingNote(true)} className="w-full text-left font-hand text-[22px] leading-snug">
                  {entry.note}
                </button>
              )}
            </div>
          )}

          {showSolution && (
            <div className="mt-4 rounded-xl border border-line bg-surface px-5 py-4">
              <div className="eyebrow mb-2">Çözüm</div>
              <Markdown>{entry.solution}</Markdown>
            </div>
          )}

          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-semibold">
            <button onClick={() => setShowSolution((s) => !s)} className="text-brand hover:underline">
              {showSolution ? "Çözümü gizle" : "Çözümü göster"}
            </button>
            {!entry.note && !editingNote && (
              <button onClick={() => setEditingNote(true)} className="text-ink-2 hover:text-ink">
                Not ekle
              </button>
            )}
            <Link
              href={`/dersler/${entry.subjectSlug}/${entry.topicSlug}`}
              className="inline-flex items-center gap-1 text-ink-2 hover:text-ink"
            >
              <BookOpen className="size-3.5" />
              Konuyu çalış
            </Link>
            <button
              onClick={() => {
                if (confirm("Bu soruyu defterden çıkarmak istiyor musun?")) remove.mutate({ id: entry.id });
              }}
              className="ml-auto inline-flex items-center gap-1 text-ink-3 hover:text-bad"
              title="Defterden çıkar"
            >
              <Trash2 className="size-3.5" />
            </button>
          </div>
        </div>
      )}
    </article>
  );
}
