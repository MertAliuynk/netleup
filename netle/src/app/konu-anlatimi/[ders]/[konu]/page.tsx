import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";

import { Breadcrumbs } from "~/components/breadcrumbs";
import { InlineMarkdown, Markdown, QuestionBody } from "~/components/markdown";
import { subjectColor } from "~/components/subject-colors";
import { getPublicTopic } from "~/server/public-content";
import { abs, excerpt, headings, jsonLd, plainText, SITE_NAME, subjectPath, topicPath } from "~/lib/seo";
import { cn, formatDate, LETTERS } from "~/lib/utils";

// Her istekte sunucuda çizilir: build sırasında veritabanı gerekmez
export const dynamic = "force-dynamic";

type Props = { params: Promise<{ ders: string; konu: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { ders, konu } = await params;
  const data = await getPublicTopic(ders, konu);
  if (!data) return {};
  const { topic, subject } = data;
  const description = topic.lesson
    ? excerpt(topic.lesson)
    : `${subject.name} ${topic.name} konusu: kazanımlar ve sorular. ${SITE_NAME}'ta bu konudan sınırsız test çöz.`;
  const title = `${topic.name} Konu Anlatımı ve Soruları (${subject.name})`;
  return {
    title,
    description,
    alternates: { canonical: topicPath(subject.slug, topic.slug) },
    // Anlatımı olmayan ya da kontrol edilmemiş sayfalar dizine eklenmez (zayıf içerik)
    robots: topic.lesson && !topic.lessonDraft ? undefined : { index: false, follow: true },
    openGraph: {
      title,
      description,
      type: "article",
      url: topicPath(subject.slug, topic.slug),
      modifiedTime: topic.updatedAt.toISOString(),
    },
  };
}

export default async function TopicLessonPage({ params }: Props) {
  const { ders, konu } = await params;
  const data = await getPublicTopic(ders, konu);
  if (!data) notFound();
  const { subject, topic, questions, questionCount } = data;
  const url = topicPath(subject.slug, topic.slug);
  const toc = topic.lesson ? headings(topic.lesson) : [];
  const c = subjectColor(subject.color);

  const structured = [
    {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      name: `${topic.name} Konu Anlatımı`,
      description: topic.lesson ? excerpt(topic.lesson, 300) : undefined,
      url: abs(url),
      inLanguage: "tr",
      learningResourceType: "Konu anlatımı",
      educationalLevel: "Lise / YKS",
      teaches: topic.outcomes.length ? topic.outcomes : [topic.name],
      isPartOf: { "@type": "Course", name: subject.name, url: abs(subjectPath(subject.slug)) },
      dateModified: topic.updatedAt.toISOString(),
      publisher: { "@type": "Organization", name: SITE_NAME, url: abs("/") },
    },
    // Google "alıştırma soruları" işaretlemesi
    ...(questions.length
      ? [
          {
            "@context": "https://schema.org",
            "@type": "Quiz",
            name: `${topic.name} örnek sorular`,
            about: { "@type": "Thing", name: topic.name },
            educationalLevel: "Lise / YKS",
            hasPart: questions.map((q) => ({
              "@type": "Question",
              eduQuestionType: "Multiple choice",
              learningResourceType: "Practice problem",
              text: plainText(`${q.passage ?? ""} ${q.stem}`).slice(0, 1000),
              acceptedAnswer: {
                "@type": "Answer",
                position: q.correctIndex,
                text: plainText(q.options[q.correctIndex] ?? ""),
                answerExplanation: { "@type": "Comment", text: plainText(q.solution).slice(0, 1000) },
              },
              suggestedAnswer: q.options
                .map((o, i) => ({ o, i }))
                .filter(({ i }) => i !== q.correctIndex)
                .map(({ o, i }) => ({ "@type": "Answer", position: i, text: plainText(o) })),
            })),
          },
        ]
      : []),
  ];

  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Ana sayfa", href: "/" },
          { name: "Konu anlatımları", href: "/konu-anlatimi" },
          { name: subject.name, href: subjectPath(subject.slug) },
          { name: topic.name, href: url },
        ]}
      />

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_280px]">
        <article className="min-w-0">
          <header className="mb-8">
            <div className="flex items-center gap-2 text-sm font-semibold text-ink-3">
              <span className={cn("size-2 rounded-full", c.dot)} />
              {subject.name}
            </div>
            <h1 className="mt-2 text-[32px] leading-[1.15] font-extrabold tracking-tight text-balance sm:text-[42px]">
              {topic.name} konu anlatımı
            </h1>
            <p className="mt-3 text-sm text-ink-3">
              Son güncelleme: {formatDate(topic.updatedAt)}
              {questionCount > 0 && ` · Bu konuda ${questionCount} soru`}
            </p>
          </header>

          {topic.lesson ? (
            <>
              {topic.lessonDraft && (
                <p className="mb-6 rounded-xl border border-warn/30 bg-warn-soft px-4 py-3 text-sm">
                  Bu anlatım henüz bir öğretmen tarafından kontrol edilmedi.
                </p>
              )}
              <Markdown className="text-[17px]">{topic.lesson}</Markdown>
            </>
          ) : (
            <div className="rounded-2xl border border-dashed border-line-2 px-6 py-10 text-center">
              <p className="text-lg font-bold">Bu konunun anlatımı hazırlanıyor</p>
              <p className="mx-auto mt-2 max-w-md text-ink-2">
                Anlatım eklenene kadar bu konudan soru çözebilirsin. Her sorunun altında adım adım çözüm var.
              </p>
            </div>
          )}

          {topic.outcomes.length > 0 && (
            <section className="mt-12">
              <h2 className="text-2xl font-extrabold">Bu konuda neler var?</h2>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {topic.outcomes.map((o) => (
                  <li key={o} className="flex gap-2.5 text-[15px] text-ink-2">
                    <Check className="mt-1 size-4 shrink-0 text-ok" strokeWidth={3} />
                    {o}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {questions.length > 0 && (
            <section className="mt-12" id="ornek-sorular">
              <h2 className="text-2xl font-extrabold">{topic.name} örnek soruları</h2>
              <p className="mt-1 text-ink-2">Önce kendin çöz, sonra cevaba bak.</p>
              <div className="mt-5 space-y-5">
                {questions.map((q, n) => (
                  <div key={q.id} className="card px-5 py-6 sm:px-7">
                    <div className="mb-3 text-sm font-extrabold">Soru {n + 1}</div>
                    <QuestionBody passage={q.passage} stem={q.stem} />
                    <ol className="mt-4 space-y-1.5">
                      {q.options.map((o, i) => (
                        <li key={i} className="flex gap-3 text-[16px]">
                          <span className="w-6 shrink-0 font-bold text-ink-2">{LETTERS[i]})</span>
                          <InlineMarkdown>{o}</InlineMarkdown>
                        </li>
                      ))}
                    </ol>
                    {/* JavaScript gerektirmeyen açılır cevap: Google da içeriği görür */}
                    <details className="group mt-5 rounded-xl border border-line bg-paper">
                      <summary className="cursor-pointer list-none px-4 py-3 font-bold text-brand">
                        <span className="group-open:hidden">Cevabı ve çözümü göster</span>
                        <span className="hidden group-open:inline">Cevap: {LETTERS[q.correctIndex]}</span>
                      </summary>
                      <div className="border-t border-line px-4 py-4">
                        <Markdown>{q.solution}</Markdown>
                        {q.altSolution && (
                          <div className="mt-4">
                            <div className="mb-1 text-sm font-bold">Pratik yol</div>
                            <Markdown>{q.altSolution}</Markdown>
                          </div>
                        )}
                      </div>
                    </details>
                  </div>
                ))}
              </div>
            </section>
          )}

          <nav className="mt-12 grid gap-3 sm:grid-cols-2" aria-label="Diğer konular">
            {data.prev ? (
              <Link href={topicPath(subject.slug, data.prev.slug)} className="card flex items-center gap-3 px-4 py-3 hover:border-line-2">
                <ArrowLeft className="size-4 shrink-0 text-ink-3" />
                <span className="min-w-0">
                  <span className="block text-xs text-ink-3">Önceki konu</span>
                  <span className="block truncate font-semibold">{data.prev.name}</span>
                </span>
              </Link>
            ) : (
              <span />
            )}
            {data.next && (
              <Link href={topicPath(subject.slug, data.next.slug)} className="card flex items-center justify-end gap-3 px-4 py-3 text-right hover:border-line-2">
                <span className="min-w-0">
                  <span className="block text-xs text-ink-3">Sonraki konu</span>
                  <span className="block truncate font-semibold">{data.next.name}</span>
                </span>
                <ArrowRight className="size-4 shrink-0 text-ink-3" />
              </Link>
            )}
          </nav>
        </article>

        <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl bg-ink p-5 text-paper">
            <p className="text-lg font-extrabold leading-snug">{topic.name} sorularını çöz</p>
            <p className="mt-1.5 text-sm opacity-75">
              Her soruda anında geri bildirim, yanlışlarına özel açıklama ve eksik konu takibi.
            </p>
            <Link href="/kayit" className="btn btn-sm mt-4 w-full border-[#d9b300] bg-marker text-on-marker">
              Ücretsiz başla
            </Link>
            <Link href={`/dersler/${subject.slug}/${topic.slug}`} className="mt-2 block text-center text-xs font-semibold opacity-75 hover:opacity-100">
              Hesabın var mı? Konuya git
            </Link>
          </div>

          {toc.length > 1 && (
            <nav className="card p-5" aria-label="İçindekiler">
              <div className="mb-2 text-sm font-extrabold">İçindekiler</div>
              <ul className="space-y-1.5 text-sm">
                {toc.map((h) => (
                  <li key={h.id} className={h.depth === 3 ? "pl-3" : ""}>
                    <a href={`#${h.id}`} className="text-ink-2 hover:text-ink">{h.text}</a>
                  </li>
                ))}
                {questions.length > 0 && (
                  <li><a href="#ornek-sorular" className="text-ink-2 hover:text-ink">Örnek sorular</a></li>
                )}
              </ul>
            </nav>
          )}

          {data.siblings.length > 0 && (
            <nav className="card p-5" aria-label={`Diğer ${subject.name} konuları`}>
              <div className="mb-2 text-sm font-extrabold">Diğer {subject.name} konuları</div>
              <ul className="space-y-1.5 text-sm">
                {data.siblings.map((t) => (
                  <li key={t.slug}>
                    <Link href={topicPath(subject.slug, t.slug)} className="text-ink-2 hover:text-ink">{t.name}</Link>
                  </li>
                ))}
              </ul>
              <Link href={subjectPath(subject.slug)} className="mt-3 block text-sm font-bold text-brand">Tüm konular</Link>
            </nav>
          )}
        </aside>
      </div>

      {structured.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={jsonLd(s)} />
      ))}
    </>
  );
}
