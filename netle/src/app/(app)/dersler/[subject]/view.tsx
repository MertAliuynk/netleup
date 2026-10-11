"use client";

import Link from "next/link";
import { ChevronLeft } from "lucide-react";

import { api } from "~/trpc/react";
import { accuracyTone, EmptyState, PageHeader, Skeleton } from "~/components/ui";
import { subjectColor } from "~/components/subject-colors";
import { StartTopicTestButton } from "~/components/start-test";
import { cn } from "~/lib/utils";

export function SubjectView({ slug }: { slug: string }) {
  const { data, error } = api.content.subject.useQuery({ slug });

  if (error) {
    return (
      <EmptyState
        title="Ders bulunamadı"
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
      <div className="space-y-3">
        <Skeleton className="mb-8 h-14 w-64" />
        {Array.from({ length: 8 }, (_, i) => (
          <Skeleton key={i} className="h-[72px]" />
        ))}
      </div>
    );
  }

  const c = subjectColor(data.color);
  const solvedTopics = data.topics.filter((t) => t.solved > 0).length;

  return (
    <>
      <Link
        href="/dersler"
        className="mb-4 inline-flex items-center gap-1 text-sm font-semibold text-ink-3 hover:text-ink"
      >
        <ChevronLeft className="size-4" />
        Dersler
      </Link>
      <PageHeader
        eyebrow={
          <span className="flex items-center gap-2">
            <span className={cn("size-2 rounded-full", c.dot)} />
            {data.exam}
          </span>
        }
        title={data.name}
        description={`${data.topics.length} konu · ${solvedTopics} konuda soru çözdün`}
        actions={
          <Link href={`/test/olustur?ders=${data.slug}`} className="btn btn-primary">
            Karma test oluştur
          </Link>
        }
      />

      <div className="card divide-y divide-line">
        {data.topics.map((t, i) => {
          const tone = accuracyTone(t.accuracy);
          return (
            <div
              key={t.id}
              className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:gap-5"
            >
              <div className="flex min-w-0 flex-1 items-center gap-4">
                <span className="w-6 shrink-0 text-right text-sm font-bold text-ink-3 tabular-nums">
                  {i + 1}
                </span>
                <div className="min-w-0">
                  <Link
                    href={`/dersler/${data.slug}/${t.slug}`}
                    className="font-semibold hover:underline"
                  >
                    {t.name}
                  </Link>
                  <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-3">
                    {t.hasLesson ? <span>Konu anlatımı var</span> : <span>Anlatım hazırlanıyor</span>}
                    {t.solved > 0 && <span>{t.solved} soru çözüldü</span>}
                    {t.weak && (
                      <span className="rounded-md bg-bad-soft px-1.5 py-0.5 font-bold text-bad">
                        Eksik konu
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 pl-10 sm:pl-0">
                <div className={cn("w-14 text-sm font-bold sm:text-right", tone.text)}>
                  {t.accuracy === null ? "–" : `%${t.accuracy}`}
                </div>
                {t.hasLesson && (
                  <Link
                    href={`/dersler/${data.slug}/${t.slug}`}
                    className="btn btn-ghost btn-sm"
                  >
                    Oku
                  </Link>
                )}
                <StartTopicTestButton topicId={t.id} count={10} className="btn-secondary btn-sm">
                  10 soru çöz
                </StartTopicTestButton>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
