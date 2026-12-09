import type { Metadata } from "next";
import Link from "next/link";

import { Breadcrumbs } from "~/components/breadcrumbs";
import { subjectColor } from "~/components/subject-colors";
import { getPublicSubjects } from "~/server/public-content";
import { cn } from "~/lib/utils";
import { subjectPath } from "~/lib/seo";

// Her istekte sunucuda çizilir: build sırasında veritabanı gerekmez
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "TYT ve AYT Konu Anlatımları",
  description:
    "TYT ve AYT'nin bütün dersleri için konu anlatımları, formüller, sık yapılan hatalar ve çözümlü örnek sorular. Her konudan sınırsız test çöz.",
  alternates: { canonical: "/konu-anlatimi" },
};

export default async function LessonsIndexPage() {
  const subjects = await getPublicSubjects();
  return (
    <>
      <Breadcrumbs items={[{ name: "Ana sayfa", href: "/" }, { name: "Konu anlatımları", href: "/konu-anlatimi" }]} />
      <h1 className="text-[34px] leading-tight font-extrabold tracking-tight sm:text-[42px]">TYT ve AYT konu anlatımları</h1>
      <p className="mt-3 max-w-2xl text-lg text-ink-2">
        Her konunun özeti, formülleri, sık yapılan hataları ve çözümlü örnekleri. Okuduktan sonra aynı konudan daha önce
        görmediğin sorularla test çöz.
      </p>

      {(["TYT", "AYT"] as const).map((exam) => (
        <section key={exam} className="mt-12">
          <h2 className="mb-4 text-2xl font-extrabold">{exam}</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {subjects
              .filter((s) => s.exam === exam)
              .map((s) => {
                const c = subjectColor(s.color);
                const withLesson = s.topics.filter((t) => t.hasLesson).length;
                return (
                  <Link key={s.slug} href={subjectPath(s.slug)} className="card group p-5 transition hover:border-line-2">
                    <div className="flex items-center gap-2">
                      <span className={cn("size-2.5 rounded-full", c.dot)} />
                      <h3 className="text-lg font-bold group-hover:underline">{s.name}</h3>
                    </div>
                    <p className="mt-1 text-sm text-ink-3">
                      {s.topics.length} konu · {withLesson} konu anlatımı
                    </p>
                    <ul className="mt-3 space-y-0.5 text-sm text-ink-2">
                      {s.topics.slice(0, 4).map((t) => (
                        <li key={t.slug} className="truncate">{t.name}</li>
                      ))}
                      {s.topics.length > 4 && <li className="text-ink-3">+{s.topics.length - 4} konu</li>}
                    </ul>
                  </Link>
                );
              })}
          </div>
        </section>
      ))}
    </>
  );
}
