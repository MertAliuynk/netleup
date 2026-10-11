"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Info } from "lucide-react";

import { api } from "~/trpc/react";
import { Markdown } from "~/components/markdown";
import { accuracyTone, EmptyState, ProgressBar, Skeleton } from "~/components/ui";
import { subjectColor } from "~/components/subject-colors";
import { MutationOverlay, useCreateTest } from "~/components/start-test";
import { cn } from "~/lib/utils";

const COUNTS = [5, 10, 20];

export function TopicView({
  subjectSlug,
  topicSlug,
}: {
  subjectSlug: string;
  topicSlug: string;
}) {
  const { data, error } = api.content.topic.useQuery({ subjectSlug, topicSlug });
  const [count, setCount] = useState(10);
  const create = useCreateTest();

  if (error) {
    return (
      <EmptyState
        title="Konu bulunamadı"
        action={
          <Link href="/dersler" className="btn btn-secondary btn-sm">
            Derslere dön
          </Link>
        }
      />
    );
  }
  if (!data) {
    return (
      <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
        <div className="space-y-4">
          <Skeleton className="h-10 w-2/3" />
          <Skeleton className="h-96" />
        </div>
        <Skeleton className="h-64" />
      </div>
    );
  }

  const c = subjectColor(data.subject.color);
  const tone = accuracyTone(data.stat?.accuracy ?? null);

  return (
    <>
      <MutationOverlay m={create} />
      <nav className="mb-4 flex flex-wrap items-center gap-1 text-sm font-semibold text-ink-3">
        <Link href="/dersler" className="hover:text-ink">
          Dersler
        </Link>
        <ChevronRight className="size-3.5" />
        <Link href={`/dersler/${data.subject.slug}`} className="hover:text-ink">
          {data.subject.name}
        </Link>
      </nav>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px]">
        <article>
          <div className="mb-8">
            <div className="flex items-center gap-2">
              <span className={cn("size-2 rounded-full", c.dot)} />
              <span className="eyebrow">{data.subject.name}</span>
            </div>
            <h1 className="mt-2 text-[32px] leading-tight font-extrabold tracking-tight sm:text-[38px]">
              {data.name}
            </h1>
          </div>

          {data.lesson ? (
            <>
              {data.lessonDraft && (
                <div className="mb-6 flex gap-3 rounded-xl border border-warn/30 bg-warn-soft px-4 py-3 text-sm text-ink">
                  <Info className="mt-0.5 size-4 shrink-0 text-warn" />
                  Bu anlatım henüz bir öğretmen tarafından kontrol edilmedi. Bir hata görürsen
                  bize bildir.
                </div>
              )}
              <div className="card px-6 py-7 sm:px-9 sm:py-9">
                <Markdown>{data.lesson}</Markdown>
              </div>
            </>
          ) : (
            <div className="card px-6 py-10 text-center">
              <p className="text-lg font-bold">Bu konunun anlatımı hazırlanıyor</p>
              <p className="mx-auto mt-2 max-w-md text-ink-2">
                Anlatım eklenene kadar bu konudan test çözebilirsin. Her sorunun altında adım
                adım çözümü göreceksin.
              </p>
              {data.outcomes.length > 0 && (
                <div className="mx-auto mt-6 max-w-md text-left">
                  <div className="eyebrow mb-2">Bu konuda neler var</div>
                  <ul className="space-y-1.5 text-[15px] text-ink-2">
                    {data.outcomes.map((o) => (
                      <li key={o} className="flex gap-2">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-ink-3" />
                        {o}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          <div className="mt-8 flex justify-between gap-4">
            {data.prev ? (
              <Link
                href={`/dersler/${data.subject.slug}/${data.prev.slug}`}
                className="group flex max-w-[48%] items-center gap-2 text-sm font-semibold text-ink-2 hover:text-ink"
              >
                <ChevronLeft className="size-4 shrink-0" />
                <span className="truncate">{data.prev.name}</span>
              </Link>
            ) : (
              <span />
            )}
            {data.next && (
              <Link
                href={`/dersler/${data.subject.slug}/${data.next.slug}`}
                className="group flex max-w-[48%] items-center gap-2 text-right text-sm font-semibold text-ink-2 hover:text-ink"
              >
                <span className="truncate">{data.next.name}</span>
                <ChevronRight className="size-4 shrink-0" />
              </Link>
            )}
          </div>
        </article>

        <aside className="lg:sticky lg:top-8 lg:self-start">
          <div className="card p-5">
            <h2 className="font-extrabold">Bu konudan test çöz</h2>
            <p className="mt-1 text-sm text-ink-3">Daha önce görmediğin sorular gelir.</p>
            <div className="mt-4 grid grid-cols-3 gap-2">
              {COUNTS.map((n) => (
                <button
                  key={n}
                  onClick={() => setCount(n)}
                  className={cn(
                    "h-10 rounded-xl border-2 text-sm font-bold transition",
                    count === n
                      ? "border-brand bg-brand-soft text-brand-dark"
                      : "border-line text-ink-2 hover:border-line-2",
                  )}
                >
                  {n} soru
                </button>
              ))}
            </div>
            <button
              className="btn btn-primary mt-4 w-full"
              disabled={create.isPending}
              onClick={() => create.mutate({ topicIds: [data.id], count })}
            >
              Teste başla
            </button>
            {create.error && (
              <p className="mt-2 text-sm font-medium text-bad">{create.error.message}</p>
            )}
          </div>

          <div className="card mt-4 p-5">
            <h2 className="font-extrabold">Bu konudaki durumun</h2>
            {data.stat ? (
              <>
                <div className={cn("mt-3 text-3xl font-extrabold", tone.text)}>
                  %{data.stat.accuracy}
                </div>
                <ProgressBar value={data.stat.accuracy} className="mt-2" barClassName={tone.bar} />
                <div className="mt-4 grid grid-cols-3 gap-2 text-center text-sm">
                  <div className="rounded-lg bg-ok-soft py-2">
                    <div className="font-extrabold text-ok">{data.stat.correct}</div>
                    <div className="text-xs text-ink-2">Doğru</div>
                  </div>
                  <div className="rounded-lg bg-bad-soft py-2">
                    <div className="font-extrabold text-bad">{data.stat.wrong}</div>
                    <div className="text-xs text-ink-2">Yanlış</div>
                  </div>
                  <div className="rounded-lg bg-paper-2 py-2">
                    <div className="font-extrabold text-ink-2">{data.stat.blank}</div>
                    <div className="text-xs text-ink-2">Boş</div>
                  </div>
                </div>
                {data.stat.weak && (
                  <p className="mt-4 rounded-lg bg-bad-soft px-3 py-2 text-sm font-medium text-bad-dark">
                    Bu konu eksik konuların arasında. Anlatımı tekrar okuyup birkaç test daha
                    çözmeni öneririz.
                  </p>
                )}
              </>
            ) : (
              <p className="mt-2 text-sm text-ink-3">Bu konudan henüz soru çözmedin.</p>
            )}
          </div>
        </aside>
      </div>
    </>
  );
}
