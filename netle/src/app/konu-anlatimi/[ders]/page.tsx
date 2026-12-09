import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";

import { Breadcrumbs } from "~/components/breadcrumbs";
import { getPublicSubject } from "~/server/public-content";
import { abs, jsonLd, subjectPath, topicPath } from "~/lib/seo";

// Her istekte sunucuda çizilir: build sırasında veritabanı gerekmez
export const dynamic = "force-dynamic";

type Props = { params: Promise<{ ders: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { ders } = await params;
  const s = await getPublicSubject(ders);
  if (!s) return {};
  const names = s.topics.slice(0, 6).map((t) => t.name).join(", ");
  return {
    title: `${s.name} Konuları ve Konu Anlatımı`,
    description: `${s.name} konu anlatımları ve soruları: ${names} ve diğer ${s.topics.length} konu. Formüller, çözümlü örnekler, sınırsız test.`,
    alternates: { canonical: subjectPath(s.slug) },
    openGraph: { title: `${s.name} Konu Anlatımları`, url: subjectPath(s.slug), type: "website" },
  };
}

export default async function SubjectLessonsPage({ params }: Props) {
  const { ders } = await params;
  const s = await getPublicSubject(ders);
  if (!s) notFound();

  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${s.name} konuları`,
    itemListElement: s.topics
      .filter((t) => t.indexable)
      .map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, url: abs(topicPath(s.slug, t.slug)) })),
  };

  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Ana sayfa", href: "/" },
          { name: "Konu anlatımları", href: "/konu-anlatimi" },
          { name: s.name, href: subjectPath(s.slug) },
        ]}
      />
      <h1 className="text-[34px] leading-tight font-extrabold tracking-tight sm:text-[42px]">{s.name} konuları</h1>
      <p className="mt-3 max-w-2xl text-lg text-ink-2">
        {s.exam} {s.name.replace(/^(TYT|AYT) /, "")} müfredatındaki {s.topics.length} konunun tamamı. Anlatımı hazır olan
        konuları oku, her konudan soru çöz.
      </p>

      <ol className="card mt-8 divide-y divide-line">
        {s.topics.map((t, i) => (
          <li key={t.slug} className="flex items-center gap-4 px-5 py-3.5">
            <span className="w-6 text-right text-sm font-bold text-ink-3 tabular-nums">{i + 1}</span>
            {t.hasLesson ? (
              <Link href={topicPath(s.slug, t.slug)} className="min-w-0 flex-1 font-semibold hover:underline">
                {t.name}
              </Link>
            ) : (
              <span className="min-w-0 flex-1 font-semibold text-ink-2">{t.name}</span>
            )}
            <span className="hidden text-sm text-ink-3 sm:inline">
              {t.hasLesson ? "Konu anlatımı" : "Anlatım hazırlanıyor"}
              {t.questionCount > 0 && ` · ${t.questionCount} soru`}
            </span>
            {t.hasLesson && <ArrowRight className="size-4 text-ink-3" />}
          </li>
        ))}
      </ol>

      <div className="mt-10 rounded-2xl bg-brand px-6 py-8 text-white sm:px-10">
        <h2 className="text-2xl font-extrabold">{s.name} çalışırken eksiklerini bul</h2>
        <p className="mt-2 max-w-xl text-white/80">
          Ücretsiz hesap aç, istediğin konudan test çöz. NetleUp zayıf olduğun konuları kendisi tespit edip o konulardan yeni
          sorular hazırlar.
        </p>
        <Link href="/kayit" className="btn btn-lg mt-6 border-[#d9b300] bg-marker text-on-marker">
          Ücretsiz başla
        </Link>
      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(itemList)} />
    </>
  );
}
