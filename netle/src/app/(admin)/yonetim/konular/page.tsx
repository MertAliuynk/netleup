"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { Plus } from "lucide-react";

import { api } from "~/trpc/react";
import { Skeleton } from "~/components/ui";
import { subjectColor } from "~/components/subject-colors";
import { cn } from "~/lib/utils";

function TopicsInner() {
  const router = useRouter();
  const params = useSearchParams();
  const tree = api.admin.tree.useQuery();
  const slug = params.get("ders") ?? tree.data?.[0]?.slug;
  const subject = tree.data?.find((s) => s.slug === slug);
  const topics = api.admin.topicsOf.useQuery({ subjectId: subject?.id ?? "" }, { enabled: !!subject });

  return (
    <>
      <h1 className="mb-2 text-[28px] font-extrabold tracking-tight">Konular</h1>
      <p className="mb-5 text-sm text-ink-3">Konu adları, kazanımlar ve konu anlatımları.</p>
      <div className="grid gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
        {/* Mobilde ders seçimi açılır liste */}
        <select
          className="input lg:hidden"
          value={slug ?? ""}
          onChange={(e) => router.replace(`/yonetim/konular?ders=${e.target.value}`)}
          aria-label="Ders"
        >
          {tree.data?.map((s) => (
            <option key={s.id} value={s.slug}>{s.name}</option>
          ))}
        </select>
        <nav className="card hidden h-fit p-2 lg:block">
          {!tree.data ? (
            <Skeleton className="h-96" />
          ) : (
            tree.data.map((s) => (
              <button
                key={s.id}
                onClick={() => router.replace(`/yonetim/konular?ders=${s.slug}`)}
                className={cn(
                  "flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm font-semibold",
                  s.slug === slug ? "bg-brand-soft text-brand-dark" : "text-ink-2 hover:bg-paper-2",
                )}
              >
                <span className={cn("size-2 rounded-full", subjectColor(s.color).dot)} />
                {s.name}
              </button>
            ))
          )}
        </nav>
        <section>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-extrabold">{subject?.name}</h2>
            {subject && (
              <Link href={`/yonetim/konular/yeni?ders=${subject.id}`} className="btn btn-secondary btn-sm">
                <Plus className="size-4" />
                Konu ekle
              </Link>
            )}
          </div>
          {!topics.data ? (
            <Skeleton className="h-96" />
          ) : (
            <div className="card divide-y divide-line">
              {topics.data.map((t) => (
                <div key={t.id} className="flex items-center gap-3 px-4 py-3 hover:bg-paper sm:gap-4 sm:px-5">
                  <span className="w-6 shrink-0 text-right text-sm font-bold text-ink-3">{t.order + 1}</span>
                  <div className="min-w-0 flex-1">
                    <Link href={`/yonetim/konular/${t.id}`} className="font-semibold hover:underline">
                      {t.name}
                    </Link>
                    <div className="mt-0.5 flex flex-wrap gap-x-3 text-xs">
                      <span className={t.hasLesson ? (t.lessonDraft ? "text-warn" : "text-ok") : "text-ink-3"}>
                        {t.hasLesson ? (t.lessonDraft ? "Anlatım taslak" : "Anlatım var") : "Anlatım yok"}
                      </span>
                      <span className="text-ink-3">{t.outcomeCount} kazanım</span>
                    </div>
                  </div>
                  <span className={cn("shrink-0 text-right text-sm font-bold", t.published === 0 && "text-warn")}>{t.published} soru</span>
                  <Link href={`/yonetim/sorular/yeni?konu=${t.id}`} className="btn btn-ghost btn-sm" title="Bu konuya soru ekle">
                    <Plus className="size-4" />
                  </Link>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </>
  );
}

export default function TopicsPage() {
  return (
    <Suspense>
      <TopicsInner />
    </Suspense>
  );
}
