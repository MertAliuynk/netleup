"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { api } from "~/trpc/react";
import { PageHeader, ProgressBar, Skeleton } from "~/components/ui";
import { subjectColor } from "~/components/subject-colors";
import { cn, percent } from "~/lib/utils";

export function SubjectsView() {
  const { data } = api.content.subjects.useQuery();

  return (
    <>
      <PageHeader
        title="Dersler"
        description="Bir ders seç, konu anlatımlarını oku ya da istediğin konudan test çöz."
      />
      {!data ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 9 }, (_, i) => (
            <Skeleton key={i} className="h-36" />
          ))}
        </div>
      ) : (
        (["TYT", "AYT"] as const).map((exam) => (
          <section key={exam} className="mb-10">
            <h2 className="eyebrow mb-3">{exam}</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {data
                .filter((s) => s.exam === exam)
                .map((s) => {
                  const c = subjectColor(s.color);
                  const coverage = percent(s.touched, s.topicCount);
                  return (
                    <Link
                      key={s.id}
                      href={`/dersler/${s.slug}`}
                      className="card group flex flex-col p-5 transition hover:border-line-2 hover:shadow-[0_6px_20px_-12px_rgba(26,30,41,0.25)]"
                    >
                      <div className="flex items-start justify-between">
                        <div
                          className={cn(
                            "flex size-10 items-center justify-center rounded-xl text-sm font-extrabold",
                            c.soft,
                            c.text,
                          )}
                        >
                          {s.name.replace(/^(TYT|AYT) /, "").slice(0, 2)}
                        </div>
                        <ArrowRight className="size-4 text-ink-3 transition group-hover:translate-x-0.5 group-hover:text-ink" />
                      </div>
                      <div className="mt-4 text-lg font-bold">{s.name}</div>
                      <div className="mt-0.5 text-sm text-ink-3">
                        {s.topicCount} konu
                        {s.solved > 0 && ` · ${s.solved} soru · %${s.accuracy} başarı`}
                      </div>
                      <div className="mt-auto pt-4">
                        <div className="mb-1.5 flex justify-between text-xs font-semibold text-ink-3">
                          <span>Çalışılan konu</span>
                          <span>
                            {s.touched}/{s.topicCount}
                          </span>
                        </div>
                        <ProgressBar value={coverage} className="h-1.5" barClassName={c.bar} />
                      </div>
                    </Link>
                  );
                })}
            </div>
          </section>
        ))
      )}
    </>
  );
}
