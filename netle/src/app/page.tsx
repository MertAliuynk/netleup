import Link from "next/link";
import {
  ArrowRight,
  BookOpenText,
  Check,
  Infinity as InfinityIcon,
  ListChecks,
  ShieldCheck,
  X,
} from "lucide-react";

import { SiteFooter, SiteHeader } from "~/components/site-header";
import { subjectColor } from "~/components/subject-colors";
import { getSession } from "~/server/better-auth/server";
import { curriculum } from "../../prisma/data/curriculum";

export default async function Home() {
  const session = await getSession();
  const loggedIn = Boolean(session?.user);
  const topicCount = curriculum.reduce((a, s) => a + s.topics.length, 0);

  return (
    <>
      <SiteHeader loggedIn={loggedIn} />
      <main>
        {/* ---------------- Hero ---------------- */}
        <section className="mx-auto grid max-w-6xl items-center gap-14 px-4 pt-14 pb-20 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:pt-20">
          <div>
            <span className="chip mb-6 border-line-2 py-1 text-[13px]">
              <span className="size-1.5 rounded-full bg-ok" />
              TYT ve AYT'ye hazırlananlar için
            </span>
            <h1 className="text-[40px] leading-[1.08] font-extrabold tracking-[-0.02em] sm:text-[54px]">
              Her test yeni.
              <br />
              Her yanlışın bir <span className="marker">sebebi</span> var.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-2">
              Netle çözdüğün her soruyu takip eder, hangi konuda takıldığını
              bulur ve sana o konudan daha önce hiç görmediğin sorular hazırlar.
              Yanlış yaptığında sadece doğru cevabı değil, nerede hata yaptığını
              da söyler.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={loggedIn ? "/panel" : "/kayit"}
                className="btn btn-primary btn-lg"
              >
                {loggedIn ? "Panelime git" : "Ücretsiz hesap aç"}
                <ArrowRight className="size-4" strokeWidth={2.5} />
              </Link>
              <a href="#nasil-calisir" className="btn btn-secondary btn-lg">
                Nasıl çalışır?
              </a>
            </div>
            <p className="mt-4 text-sm text-ink-3">
              Kayıt 30 saniye sürer. Kredi kartı istemez.
            </p>
          </div>

          <HeroQuestionCard />
        </section>

        {/* ---------------- Rakamlar ---------------- */}
        <section className="border-y border-line bg-surface">
          <div className="mx-auto grid max-w-6xl grid-cols-2 divide-line px-4 sm:px-6 md:grid-cols-4 md:divide-x">
            {[
              [String(curriculum.length), "ders"],
              [String(topicCount), "konu"],
              ["5 şık", "gerçek YKS formatı"],
              ["Sınırsız", "yeni soru"],
            ].map(([big, small]) => (
              <div key={small} className="px-2 py-7 text-center md:px-6">
                <div className="text-3xl font-extrabold tracking-tight">{big}</div>
                <div className="mt-1 text-sm font-medium text-ink-3">{small}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ---------------- Nasıl çalışır ---------------- */}
        <section id="nasil-calisir" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-24 sm:px-6">
          <div className="max-w-2xl">
            <div className="eyebrow mb-3">Nasıl çalışır</div>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Ne çalışacağını düşünmekle vakit kaybetme.
            </h2>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              {
                n: "1",
                title: "Konunu seç",
                text: "TYT Matematik'ten AYT Edebiyat'a kadar istediğin konudan test oluştur. Önce konu anlatımını okumak istersen o da hazır.",
              },
              {
                n: "2",
                title: "Çöz, anında öğren",
                text: "Her sorudan sonra doğru cevabı ve adım adım çözümü görürsün. Yanlış şıkkı seçtiysen hangi hatayı yaptığını söyleriz.",
              },
              {
                n: "3",
                title: "Eksiklerine odaklan",
                text: "Netle zayıf olduğun konuları kendisi tespit eder. Tek tıkla sadece o konulardan, daha önce görmediğin sorularla yeni bir test hazırlar.",
              },
            ].map((s) => (
              <div key={s.n} className="card p-7">
                <div className="flex size-11 items-center justify-center rounded-xl bg-marker text-xl font-extrabold text-on-marker">
                  {s.n}
                </div>
                <h3 className="mt-5 text-xl font-bold">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-2">{s.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ---------------- Eksik konu ---------------- */}
        <section className="border-y border-transparent bg-[#15181f] text-white dark:border-line">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-24 sm:px-6 lg:grid-cols-2">
            <div>
              <div className="mb-3 text-xs font-bold tracking-[0.08em] text-white/50 uppercase">
                Eksik konu tespiti
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                Hangi konuda zayıfsın, tahmin etmene gerek yok.
              </h2>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/70">
                Her cevabın konu bazında kaydedilir. Son çözdüğün sorularda
                başarı oranı düşen konular otomatik olarak listene eklenir.
                Toparladıkça listeden çıkar.
              </p>
              <ul className="mt-8 space-y-3 text-white/85">
                {[
                  "Son 30 cevabına göre güncel başarı oranı",
                  "Zayıf konulardan tek tıkla karma test",
                  "Yanlış yaptığın sorulardan tekrar testi",
                ].map((t) => (
                  <li key={t} className="flex items-center gap-3">
                    <Check className="size-5 text-marker" strokeWidth={3} />
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-transparent bg-surface p-6 text-ink shadow-[0_24px_60px_-20px_rgba(0,0,0,0.5)] dark:border-line">
              <div className="mb-5 flex items-center justify-between">
                <div className="font-bold">Eksik konuların</div>
                <span className="chip">Örnek görünüm</span>
              </div>
              {[
                ["Köklü Sayılar", "TYT Matematik", 38],
                ["Paragrafta Anlam", "TYT Türkçe", 46],
                ["Elektrostatik", "TYT Fizik", 51],
                ["Yüzde Problemleri", "TYT Matematik", 57],
              ].map(([name, subj, acc]) => (
                <div key={name} className="border-t border-line py-3.5 first:border-t-0 first:pt-0">
                  <div className="flex items-baseline justify-between gap-4">
                    <div>
                      <div className="font-semibold">{name}</div>
                      <div className="text-xs text-ink-3">{subj}</div>
                    </div>
                    <div
                      className={`text-sm font-bold ${Number(acc) < 50 ? "text-bad" : "text-warn"}`}
                    >
                      %{acc}
                    </div>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-paper-2">
                    <div
                      className={`h-full rounded-full ${Number(acc) < 50 ? "bg-bad" : "bg-[#e0a21b]"}`}
                      style={{ width: `${acc}%` }}
                    />
                  </div>
                </div>
              ))}
              <div className="btn btn-primary mt-4 w-full">Bu konulardan 20 soru çöz</div>
            </div>
          </div>
        </section>

        {/* ---------------- Neden ---------------- */}
        <section className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
          <div className="max-w-2xl">
            <div className="eyebrow mb-3">Neden Netle</div>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Beş soruda bir aynı soruyla karşılaşmazsın.
            </h2>
          </div>
          <div className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2">
            {[
              {
                icon: InfinityIcon,
                title: "Soru bitmez",
                text: "Sorular yapay zekâ ile üretilir. Bir konudaki soruları bitirdiğinde yenileri hazırlanır; daha önce çözdüğün bir soru sana tekrar gelmez.",
              },
              {
                icon: ShieldCheck,
                title: "Her soru iki kez kontrol edilir",
                text: "Üretilen her soru, cevabı bilinmeden ayrıca çözülür. İki çözüm aynı şıkta buluşmazsa soru sana hiç gösterilmez.",
              },
              {
                icon: ListChecks,
                title: "Gerçek sınav formatı",
                text: "5 şıklı sorular, ÖSYM tarzı soru kökleri ve 4 yanlışın 1 doğruyu götürdüğü net hesabı. Sınavda karşılaşacağın şeye alış.",
              },
              {
                icon: BookOpenText,
                title: "Konu anlatımı yanında",
                text: "Bir konuda takıldıysan testten çıkmadan konu anlatımına geç. Formüller, sık yapılan hatalar ve çözümlü örnekler tek sayfada.",
              },
            ].map((f) => (
              <div key={f.title} className="flex gap-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-line bg-surface">
                  <f.icon className="size-5 text-brand" strokeWidth={2.25} />
                </div>
                <div>
                  <h3 className="text-lg font-bold">{f.title}</h3>
                  <p className="mt-1.5 leading-relaxed text-ink-2">{f.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ---------------- Dersler ---------------- */}
        <section id="dersler" className="scroll-mt-20 border-t border-line bg-surface">
          <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
            <div className="max-w-2xl">
              <div className="eyebrow mb-3">Dersler</div>
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                TYT ve AYT'nin tamamı.
              </h2>
            </div>
            {(["TYT", "AYT"] as const).map((exam) => (
              <div key={exam} className="mt-10">
                <div className="mb-3 text-sm font-bold text-ink-3">{exam}</div>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {curriculum
                    .filter((s) => s.exam === exam)
                    .map((s) => {
                      const c = subjectColor(s.color);
                      return (
                        <div
                          key={s.slug}
                          className="flex items-center justify-between rounded-xl border border-line px-4 py-3.5"
                        >
                          <div className="flex items-center gap-3">
                            <span className={`size-2.5 rounded-full ${c.dot}`} />
                            <span className="font-semibold">
                              {s.name.replace(/^(TYT|AYT) /, "")}
                            </span>
                          </div>
                          <span className="text-sm text-ink-3">{s.topics.length} konu</span>
                        </div>
                      );
                    })}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ---------------- SSS ---------------- */}
        <section id="sss" className="mx-auto max-w-3xl scroll-mt-20 px-4 py-24 sm:px-6">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Sık sorulanlar</h2>
          <div className="mt-10 divide-y divide-line border-y border-line">
            {[
              [
                "Sorular kim tarafından hazırlanıyor?",
                "Sorular yapay zekâ ile, ÖSYM'nin soru tarzı ve müfredat kazanımları esas alınarak üretiliyor. Her soru, cevabı bilinmeden ayrıca çözülerek kontrol ediliyor; iki çözüm uyuşmazsa soru yayınlanmıyor.",
              ],
              [
                "Hatalı bir soruyla karşılaşırsam ne olacak?",
                "Her sorunun altında \"Soruda hata var\" butonu bulunuyor. Bildirilen sorular incelenir; birden fazla öğrencinin bildirdiği sorular otomatik olarak havuzdan çıkarılır.",
              ],
              [
                "Aynı soru tekrar karşıma çıkar mı?",
                "Hayır. Çözdüğün her soru kaydedilir ve sana tekrar gösterilmez. Bir konudaki yeni sorular bittiğinde senin için yenileri hazırlanır.",
              ],
              [
                "Eksik konularım nasıl belirleniyor?",
                "Bir konuda en az 4 soru çözdükten sonra, o konudaki son 30 cevabına bakılır. Başarı oranın %60'ın altındaysa konu \"eksik\" olarak işaretlenir.",
              ],
              [
                "Ücretli mi?",
                "Şu an ücretsiz. Kayıt olurken kredi kartı bilgisi istenmez.",
              ],
            ].map(([q, a]) => (
              <details key={q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold">
                  {q}
                  <span className="text-2xl leading-none font-medium text-ink-3 transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 leading-relaxed text-ink-2">{a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* ---------------- CTA ---------------- */}
        <section className="px-4 pb-24 sm:px-6">
          <div className="mx-auto max-w-6xl rounded-3xl bg-brand px-6 py-14 text-center text-white sm:px-12">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              İlk testini bugün çöz.
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-lg text-white/80">
              Hesabını aç, bir konu seç, 10 soru çöz. Gerisini Netle halleder.
            </p>
            <Link
              href={loggedIn ? "/panel" : "/kayit"}
              className="btn btn-lg mt-8 border-[#d9b300] bg-marker text-on-marker hover:brightness-105"
            >
              {loggedIn ? "Panelime git" : "Ücretsiz başla"}
              <ArrowRight className="size-4" strokeWidth={2.5} />
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

function HeroQuestionCard() {
  const options = [
    ["A", "11", "idle"],
    ["B", "12", "idle"],
    ["C", "13", "correct"],
    ["D", "14", "idle"],
    ["E", "28", "wrong"],
  ] as const;

  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-none">
      <div className="absolute inset-0 translate-x-3 translate-y-3 rotate-2 rounded-2xl border border-line bg-paper-2" />
      <div className="card relative p-6 shadow-[0_18px_40px_-24px_rgba(26,30,41,0.35)] sm:p-7">
        <div className="mb-4 flex items-center justify-between text-sm">
          <span className="chip">TYT Matematik · Yaş Problemleri</span>
          <span className="font-semibold text-ink-3">7 / 10</span>
        </div>
        <p className="text-[17px] leading-relaxed">
          Ali 15, babası 43 yaşındadır. Kaç yıl sonra babasının yaşı Ali'nin
          yaşının 2 katı olur?
        </p>
        <div className="mt-5 space-y-2">
          {options.map(([l, v, state]) => (
            <div
              key={l}
              className={
                "flex items-center gap-3 rounded-xl border-2 px-3 py-2 " +
                (state === "correct"
                  ? "border-ok bg-ok-soft"
                  : state === "wrong"
                    ? "border-bad bg-bad-soft"
                    : "border-line")
              }
            >
              <span
                className={
                  "flex size-7 items-center justify-center rounded-lg text-sm font-bold " +
                  (state === "correct"
                    ? "bg-ok text-white"
                    : state === "wrong"
                      ? "bg-bad text-white"
                      : "bg-paper-2 text-ink-2")
                }
              >
                {state === "correct" ? (
                  <Check className="size-4" strokeWidth={3} />
                ) : state === "wrong" ? (
                  <X className="size-4" strokeWidth={3} />
                ) : (
                  l
                )}
              </span>
              <span className="font-semibold">{v}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 rounded-xl bg-marker-soft px-4 py-3 text-[15px] leading-relaxed">
          <span className="font-bold">E'yi seçtin.</span> Yaş farkını (28)
          buldun. Bu, o anda Ali'nin olacağı yaş; geçen süre değil.
        </div>
      </div>
    </div>
  );
}
