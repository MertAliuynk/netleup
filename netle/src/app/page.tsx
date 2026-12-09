import Link from "next/link";
import { ArrowRight, Check, X } from "lucide-react";

import { Markdown } from "~/components/markdown";
import { SiteFooter, SiteHeader } from "~/components/site-header";
import { getSession } from "~/server/better-auth/server";
import { abs, jsonLd, SITE_NAME, subjectPath } from "~/lib/seo";
import { cn } from "~/lib/utils";
import { curriculum } from "../../prisma/data/curriculum";

const FAQ: Array<[string, string]> = [
  [
    "Sorular kim tarafından hazırlanıyor?",
    "Sorular editörlerimiz tarafından yazılıyor ya da yapay zekâ ile üretilip kontrol ediliyor. Yapay zekâ ile üretilen her soru, cevabı bilinmeden ayrıca çözülüyor; iki çözüm aynı şıkta buluşmazsa soru yayınlanmıyor.",
  ],
  [
    "Aynı soru tekrar karşıma çıkar mı?",
    "Hayır. Çözdüğün her soru kaydedilir ve sana tekrar gösterilmez. Bilerek tekrar etmek istediğin sorular için yanlış defteri var.",
  ],
  [
    "Eksik konularım nasıl belirleniyor?",
    "Bir konuda en az 4 soru çözdükten sonra o konudaki son 30 cevabına bakılır. Başarı oranın %60'ın altındaysa konu eksik sayılır; toparladıkça listeden çıkar.",
  ],
  [
    "Deneme sınavları gerçek formatta mı?",
    "Evet. TYT 120 soru ve 165 dakika; AYT alanına göre 180 dakika. Ders ve konu dağılımı ÖSYM formatına göre, cevaplar sınav bitince açılır ve 4 yanlış 1 doğruyu götürür.",
  ],
  [
    "Hatalı bir soruyla karşılaşırsam?",
    "Her sorunun altındaki \"Soruda hata var\" butonuyla bildirebilirsin. Bildirimler editörlerimiz tarafından incelenir; cevap anahtarı düzeltilirse eski cevabın da yeniden puanlanır.",
  ],
  ["Ücretli mi?", "Şu an ücretsiz. Kayıt olurken kredi kartı istenmez."],
];

const LESSON_SNIPPET = String.raw`> [!FORMÜL] Belirli integral
> $$\int_{a}^{b} f(x)\,dx = F(b) - F(a)$$

> [!DİKKAT]
> Eğri $x$ ekseninin altındaysa integral negatif çıkar. Alan için mutlak değer al.`;

export default async function Home() {
  const session = await getSession();
  const loggedIn = Boolean(session?.user);
  const cta = loggedIn ? "/panel" : "/kayit";
  const topicCount = curriculum.reduce((a, s) => a + s.topics.length, 0);

  const structured = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: SITE_NAME,
      url: abs("/"),
      logo: abs("/favicon.svg"),
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: SITE_NAME,
      url: abs("/"),
      inLanguage: "tr",
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    },
  ];

  return (
    <>
      <SiteHeader loggedIn={loggedIn} />
      <main className="overflow-x-clip">
        {/* ================= Giriş ================= */}
        <section className="mx-auto grid max-w-6xl items-center gap-x-16 gap-y-14 px-4 pt-12 pb-20 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:pt-20 lg:pb-28">
          <div>
            <p className="text-sm font-semibold text-ink-3">TYT · AYT · {new Date().getFullYear() + 1} YKS</p>
            <h1 className="mt-4 text-[42px] leading-[1.04] font-extrabold tracking-[-0.025em] sm:text-[58px]">
              Netini yükselt.
              <br />
              <span className="marker">Yanlışlarından</span> öğren.
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink-2">
              Konuyu oku, daha önce görmediğin sorularla test çöz. Yanlış yaptığında sadece doğru cevabı değil, hangi hatayı
              yaptığını da gör. Zorlandığın konular kendiliğinden listene düşsün.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href={cta} className="btn btn-primary btn-lg">
                {loggedIn ? "Panelime git" : "Ücretsiz başla"}
                <ArrowRight className="size-4" strokeWidth={2.5} />
              </Link>
              <Link href="/konu-anlatimi" className="btn btn-secondary btn-lg">
                Konu anlatımları
              </Link>
            </div>
            {!loggedIn && (
              <p className="mt-5 flex items-center gap-2 font-hand text-[22px] text-pen">
                <svg viewBox="0 0 40 24" className="h-5 w-8 -scale-y-100" aria-hidden>
                  <path d="M38 20 C 26 22, 10 18, 4 4 M4 4 L 3 12 M4 4 L 11 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
                30 saniyede kayıt, kredi kartı yok
              </p>
            )}
          </div>

          <AnnotatedQuestion />
        </section>

        {/* ================= Bir çalışma günü ================= */}
        <section id="nasil-calisir" className="scroll-mt-20 border-t border-line">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
            <h2 className="max-w-xl text-[32px] leading-tight font-extrabold tracking-tight sm:text-[40px]">
              Bir çalışma günü, dört adımda.
            </h2>

            <div className="mt-16 space-y-20 lg:space-y-28">
              <Step
                n="1"
                title="Konuyu oku"
                text="Her konunun özeti, formülleri, sık yapılan hataları ve çözümlü örnekleri tek sayfada. Grafikler ve formüller ders kitabındaki gibi."
                link={{ href: "/konu-anlatimi", label: "Konu anlatımlarına göz at" }}
              >
                <div className="card px-6 py-5 text-[15px]">
                  <div className="mb-3 text-xs font-semibold text-ink-3">AYT Matematik · İntegral</div>
                  <Markdown>{LESSON_SNIPPET}</Markdown>
                </div>
              </Step>

              <Step
                n="2"
                title="Soru çöz, nerede yanıldığını gör"
                text="Her yanlış şıkkın arkasında bir sebep var: işlem hatası, gözden kaçan koşul, kavram yanılgısı. Hangi şıkkı seçtiysen ona özel açıklamayı görürsün."
                flip
              >
                <NotebookPreview />
              </Step>

              <Step
                n="3"
                title="Eksiklerine odaklan"
                text="Her cevabın konu bazında kaydedilir. Başarı oranı düşen konular listene düşer; tek tıkla sadece o konulardan yeni bir test hazırlanır."
              >
                <WeakTopicsPreview />
              </Step>

              <Step
                n="4"
                title="Gerçek formatta deneme çöz"
                text="TYT 120 soru, 165 dakika. Cevaplarını optik formda işaretle, emin olmadıklarını sonra dönmek için işaretle. Sonuçta ders ders netini ve gelişimini gör."
                flip
              >
                <OpticPreview />
              </Step>
            </div>
          </div>
        </section>

        {/* ================= Öğretmenler ================= */}
        <section className="bg-[#15181f] text-white">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:py-24">
            <div>
              <p className="text-sm font-semibold text-white/50">Öğretmenler için</p>
              <h2 className="mt-3 text-[30px] leading-tight font-extrabold tracking-tight sm:text-[38px]">
                Sınıfın hangi şıkka düştüğünü gör.
              </h2>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/70">
                Sınıf oluştur, kodunu paylaş, ödev ver. Kim çözdü, kim çözmedi, sınıfın en çok zorlandığı konu hangisi ve
                yanlış şıkların arkasında hangi kavram yanılgısı var; hepsi tek ekranda.
              </p>
              <Link href={loggedIn ? "/siniflar" : "/kayit"} className="btn btn-lg mt-8 border-[#d9b300] bg-marker text-on-marker">
                Öğretmen hesabı aç
              </Link>
            </div>
            <ClassInsightPreview />
          </div>
        </section>

        {/* ================= İçindekiler ================= */}
        <section id="dersler" className="scroll-mt-20">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-24">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="text-[32px] leading-tight font-extrabold tracking-tight sm:text-[40px]">İçindekiler</h2>
              <p className="text-ink-3">
                {curriculum.length} ders · {topicCount} konu
              </p>
            </div>
            <div className="mt-10 grid gap-x-16 gap-y-10 md:grid-cols-2">
              {(["TYT", "AYT"] as const).map((exam) => (
                <div key={exam}>
                  <h3 className="mb-3 border-b-2 border-ink pb-2 text-lg font-extrabold">{exam}</h3>
                  <ul>
                    {curriculum
                      .filter((s) => s.exam === exam)
                      .map((s) => (
                        <li key={s.slug}>
                          <Link href={subjectPath(s.slug)} className="group flex items-baseline gap-2 py-2 text-[16px]">
                            <span className="font-semibold group-hover:text-brand">{s.name.replace(/^(TYT|AYT) /, "")}</span>
                            <span className="mb-1 flex-1 border-b border-dotted border-line-2" aria-hidden />
                            <span className="text-sm text-ink-3 tabular-nums">{s.topics.length} konu</span>
                          </Link>
                        </li>
                      ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= SSS ================= */}
        <section id="sss" className="scroll-mt-20 border-t border-line">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_1.6fr] lg:py-24">
            <div>
              <h2 className="text-[32px] leading-tight font-extrabold tracking-tight sm:text-[40px]">Sık sorulanlar</h2>
              <p className="mt-3 text-ink-2">Aklına takılan başka bir şey olursa bize yazabilirsin.</p>
            </div>
            <div className="divide-y divide-line border-y border-line">
              {FAQ.map(([q, a]) => (
                <details key={q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-bold">
                    {q}
                    <span className="text-xl leading-none font-medium text-ink-3 transition group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 leading-relaxed text-ink-2">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ================= Son çağrı ================= */}
        <section className="px-4 pb-20 sm:px-6">
          <div className="notebook-paper mx-auto max-w-4xl rounded-2xl border border-line px-6 py-12 pl-16 shadow-[0_10px_30px_-18px_rgba(26,30,41,0.35)] sm:px-16 sm:pl-24">
            <p className="font-hand text-[34px] leading-tight text-pen sm:text-[42px]">Bugün sadece 10 soru çözsen?</p>
            <p className="mt-3 max-w-lg text-lg text-ink-2">
              Bir konu seç, 10 soru çöz, yanlışlarını deftere at. Yarın kaldığın yerden devam edersin.
            </p>
            <Link href={cta} className="btn btn-primary btn-lg mt-7">
              {loggedIn ? "Panelime git" : "Hemen başla"}
              <ArrowRight className="size-4" strokeWidth={2.5} />
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
      {structured.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={jsonLd(s)} />
      ))}
    </>
  );
}

// ---------------------------------------------------------------------------

function Step({
  n,
  title,
  text,
  link,
  flip,
  children,
}: {
  n: string;
  title: string;
  text: string;
  link?: { href: string; label: string };
  flip?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
      <div className={cn(flip && "lg:order-2")}>
        <div className="font-hand text-[56px] leading-none text-pen">{n}.</div>
        <h3 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-[28px]">{title}</h3>
        <p className="mt-3 max-w-md text-[17px] leading-relaxed text-ink-2">{text}</p>
        {link && (
          <Link href={link.href} className="mt-4 inline-flex items-center gap-1.5 font-bold text-brand hover:underline">
            {link.label}
            <ArrowRight className="size-4" />
          </Link>
        )}
      </div>
      <div className={cn("min-w-0", flip && "lg:order-1")}>{children}</div>
    </div>
  );
}

/** Soru kartı + kalemle çizilmiş notlar */
function AnnotatedQuestion() {
  const options = [
    ["A", "11", "idle"],
    ["B", "12", "idle"],
    ["C", "13", "correct"],
    ["D", "14", "idle"],
    ["E", "28", "wrong"],
  ] as const;

  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-none">
      <div className="card relative p-5 shadow-[0_18px_40px_-24px_rgba(26,30,41,0.35)] sm:p-7">
        <div className="mb-4 flex items-center justify-between gap-3 text-sm">
          <span className="chip truncate">TYT Matematik · Yaş Problemleri</span>
          <span className="shrink-0 font-semibold text-ink-3">7 / 10</span>
        </div>
        <p className="text-[17px] leading-relaxed">
          Ali 15, babası 43 yaşındadır. Kaç yıl sonra babasının yaşı Ali&apos;nin yaşının 2 katı olur?
        </p>
        <div className="mt-5 space-y-2">
          {options.map(([l, v, state]) => (
            <div
              key={l}
              className={cn(
                "relative flex items-center gap-3 rounded-xl border-2 px-3 py-2",
                state === "correct" ? "border-ok bg-ok-soft" : state === "wrong" ? "border-bad bg-bad-soft" : "border-line",
              )}
            >
              <span
                className={cn(
                  "flex size-7 items-center justify-center rounded-lg text-sm font-bold",
                  state === "correct" ? "bg-ok text-white" : state === "wrong" ? "bg-bad text-white" : "bg-paper-2 text-ink-2",
                )}
              >
                {state === "correct" ? <Check className="size-4" strokeWidth={3} /> : state === "wrong" ? <X className="size-4" strokeWidth={3} /> : l}
              </span>
              <span className="font-semibold">{v}</span>
              {state === "wrong" && (
                <span className="absolute top-1/2 right-3 hidden -translate-y-1/2 font-hand text-xl text-bad sm:block">
                  senin cevabın
                </span>
              )}
            </div>
          ))}
        </div>
        <div className="mt-4 rounded-xl bg-marker-soft px-4 py-3 text-[15px] leading-relaxed">
          <span className="font-bold">E&apos;yi seçtin.</span> Yaş farkını (28) buldun. Bu, o anda Ali&apos;nin olacağı yaş;
          geçen süre değil.
        </div>
      </div>
    </div>
  );
}

function NotebookPreview() {
  return (
    <div className="notebook-paper relative overflow-hidden rounded-2xl border border-line py-5 pr-5 pl-16 shadow-[0_10px_30px_-18px_rgba(26,30,41,0.35)]">
      <div className="text-xs font-semibold text-ink-3">Yanlış defteri</div>
      <div className="is-done relative mt-3">
        <span className="relative inline-block">
          <span className="font-hand text-[26px] leading-none text-pen opacity-60">Köklü Sayılar</span>
          <svg className="absolute -inset-x-1 top-1/2 h-4 w-[calc(100%+8px)] -translate-y-1/3 overflow-visible" viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden>
            <path d="M1 12 C 18 8, 32 15, 50 10.5 S 82 8, 99 11.5" pathLength={1} fill="none" className="pen-strike" strokeWidth={2.6} strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          </svg>
        </span>
        <span className="absolute top-0 right-0 rotate-[-12deg] rounded-lg border-[2.5px] border-ok px-2 font-hand text-2xl text-ok">Tamam!</span>
      </div>
      <div className="mt-6">
        <span className="font-hand text-[26px] leading-none text-pen">Yüzde Problemleri</span>
        <p className="mt-2 text-[15px]">Önce %20 zam, sonra %20 indirim yapılan ürünün fiyatı nasıl değişir?</p>
        <p className="mt-2 font-hand text-[22px] leading-snug text-bad-dark">
          ← Yüzdeleri topladın. Art arda değişimlerde çarpanlar çarpılır: 1,2 · 0,8 = 0,96
        </p>
      </div>
    </div>
  );
}

function WeakTopicsPreview() {
  const rows = [
    ["Köklü Sayılar", "TYT Matematik", 38],
    ["Paragrafta Anlam", "TYT Türkçe", 46],
    ["Türev", "AYT Matematik", 52],
    ["Elektrostatik", "TYT Fizik", 57],
  ] as const;
  return (
    <div className="card p-6">
      <div className="mb-4 font-bold">Eksik konuların</div>
      {rows.map(([name, subj, acc]) => (
        <div key={name} className="border-t border-line py-3 first:border-t-0 first:pt-0">
          <div className="flex items-baseline justify-between gap-4">
            <div className="min-w-0">
              <div className="truncate font-semibold">{name}</div>
              <div className="text-xs text-ink-3">{subj}</div>
            </div>
            <div className={cn("text-sm font-bold", acc < 50 ? "text-bad" : "text-warn")}>%{acc}</div>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-paper-2">
            <div className={cn("h-full rounded-full", acc < 50 ? "bg-bad" : "bg-[#e0a21b]")} style={{ width: `${acc}%` }} />
          </div>
        </div>
      ))}
      <div className="btn btn-primary mt-4 w-full">Bu konulardan 20 soru çöz</div>
    </div>
  );
}

function OpticPreview() {
  const marks = [2, 0, null, 4, 1, 3, 1, null, 0, 2];
  return (
    <div className="card overflow-hidden">
      <div className="flex items-center justify-between border-b border-line bg-paper px-5 py-3">
        <span className="text-sm font-extrabold">TYT Denemesi</span>
        <span className="rounded-lg bg-paper-2 px-2.5 py-1 font-mono text-sm font-bold">1:42:18</span>
      </div>
      <div className="grid gap-x-8 px-5 py-4 sm:grid-cols-2">
        {marks.map((sel, i) => (
          <div key={i} className="flex items-center gap-2 py-1">
            <span className={cn("w-6 text-right text-xs font-bold tabular-nums", i === 6 ? "rounded bg-marker px-1 text-on-marker" : "text-ink-2")}>{i + 1}</span>
            {["A", "B", "C", "D", "E"].map((l, li) => (
              <span key={l} className="optic-bubble" data-on={sel === li}>
                {l}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function ClassInsightPreview() {
  // 28 öğrenci: C doğru, en çok seçilen yanlış E (yaş farkını cevap sanmak)
  const dist = [2, 2, 7, 1, 16];
  return (
    <div className="rounded-2xl border border-white/10 bg-surface p-6 text-ink">
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
        <span className="font-extrabold">12-A · Yaş problemleri ödevi</span>
        <span className="text-ink-3">28 / 30 tamamladı</span>
      </div>
      <p className="mt-4 text-[15px]">Soru 4: Ali 15, babası 43 yaşında. Kaç yıl sonra…</p>
      <div className="mt-4 space-y-1.5">
        {dist.map((n, i) => (
          <div key={i} className="flex items-center gap-2 text-sm">
            <span className={cn("w-4 font-bold", i === 2 ? "text-ok" : i === 4 ? "text-bad" : "text-ink-2")}>{"ABCDE"[i]}</span>
            <div className="h-4 flex-1 overflow-hidden rounded bg-paper-2">
              <div className={cn("h-full rounded", i === 2 ? "bg-ok" : i === 4 ? "bg-bad" : "bg-line-2")} style={{ width: `${(n / 16) * 100}%` }} />
            </div>
            <span className="w-5 text-right font-semibold tabular-nums">{n}</span>
          </div>
        ))}
      </div>
      <div className="mt-4 rounded-xl bg-marker-soft px-4 py-3 text-[15px]">
        <b>Sınıfın %57&apos;si E şıkkını seçti.</b> Muhtemel sebep: yaş farkını (28) bulup geçen süre sanmak.
      </div>
    </div>
  );
}
