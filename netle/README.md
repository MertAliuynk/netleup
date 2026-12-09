# NetleUp

YKS'ye hazırlanan öğrenciler için konu anlatımları, soru bankası, gerçek formatta deneme sınavları, yanlış defteri ve öğretmen/sınıf modu. Sorular editörler tarafından yönetim panelinden girilir ya da Claude ile üretilip cevabı bilinmeden tekrar çözülerek doğrulanır.

**Teknolojiler:** Next.js 15 (App Router) · tRPC · Prisma · Better Auth · Tailwind CSS 4 · Claude API · KaTeX

## Çalıştırma

```bash
npm install
npx prisma db push      # veritabanı tablolarını oluşturur
npm run db:seed         # dersler, konular, konu anlatımları ve 30 başlangıç sorusu
npm run dev             # http://localhost:3000
```

`.env` dosyasında `ANTHROPIC_API_KEY` boşsa site çalışır ama yeni soru üretemez, sadece havuzdaki soruları kullanır.

## Komutlar

| Komut | Ne yapar |
|---|---|
| `npm run db:seed` | Müfredatı, elle yazılmış anlatımları ve soruları yükler. Tekrar çalıştırmak güvenli. |
| `npm run pool:fill -- --subject tyt-matematik --min 20` | Her konuda en az 20 doğrulanmış soru olana kadar soru üretir. |
| `npm run lessons:generate -- --subject tyt-fizik` | Anlatımı olmayan konular için AI taslak anlatım yazar (sitede "kontrol edilmedi" etiketiyle görünür). |
| `npm run db:studio` | Veritabanını tarayıcıda görüntüle/düzenle. |
| `npm run admin:make -- mail@ornek.com` | Hesabı yönetici yapar (`--remove` ile geri alınır). |

## Yönetim paneli (`/yonetim`)

Önce sitede normal bir hesap aç, sonra `npm run admin:make -- senin@mailin.com` çalıştır.

- **Sorular:** Filtreleme, arama, toplu yayınlama/taslak/emekli. Her sorunun okunabilir bir kodu var (ör. `TTUR-03-0012`); öğrenci de bu kodu görür.
- **Soru editörü:** Soru tipi şablonları (paragraf, öncüllü, boşluk doldurma, altı çizili, numaralı cümle, noktalama, şekilli, tablolu), canlı öğrenci önizlemesi, her yanlış şık için hata notu, çözüm + pratik yol, otomatik kontroller, benzer soru uyarısı, Ctrl+S.
- **Değişiklik geçmişi:** Her kayıtta önceki hal saklanır, geri alınabilir. Cevap anahtarı değişirse eski cevaplar yeniden puanlanır ve yanlış defterleri düzeltilir.
- **Ortak metinler:** Birden fazla sorunun kullandığı paragraf/şiir/tablo. Metni düzenleyince bağlı tüm sorularda güncellenir.
- **Konular:** Konu adı, sırası, kazanımlar ve konu anlatımı (önizlemeli).
- **Bildirimler:** Öğrencilerin "Soruda hata var" bildirimleri.

Soru metninde kullanılabilen ek yazımlar:

| Yazım | Görünüm |
|---|---|
| `++sözcük++` | altı çizili |
| `**++değildir++**` | kalın + altı çizili (olumsuz kök) |
| `[[ ]]` / `[[I]]` | boşluk çizgisi / numaralı boşluk |
| `{I}` `{II}` `{3}` | **(I)** **(II)** **(3)** işaretleri |
| `$\ce{2H2 + O2 -> 2H2O}# NetleUp

YKS'ye hazırlanan öğrenciler için konu anlatımları, soru bankası, gerçek formatta deneme sınavları, yanlış defteri ve öğretmen/sınıf modu. Sorular editörler tarafından yönetim panelinden girilir ya da Claude ile üretilip cevabı bilinmeden tekrar çözülerek doğrulanır.

**Teknolojiler:** Next.js 15 (App Router) · tRPC · Prisma · Better Auth · Tailwind CSS 4 · Claude API · KaTeX

## Çalıştırma

```bash
npm install
npx prisma db push      # veritabanı tablolarını oluşturur
npm run db:seed         # dersler, konular, konu anlatımları ve 30 başlangıç sorusu
npm run dev             # http://localhost:3000
```

`.env` dosyasında `ANTHROPIC_API_KEY` boşsa site çalışır ama yeni soru üretemez, sadece havuzdaki soruları kullanır.

## Komutlar

| Komut | Ne yapar |
|---|---|
| `npm run db:seed` | Müfredatı, elle yazılmış anlatımları ve soruları yükler. Tekrar çalıştırmak güvenli. |
| `npm run pool:fill -- --subject tyt-matematik --min 20` | Her konuda en az 20 doğrulanmış soru olana kadar soru üretir. |
| `npm run lessons:generate -- --subject tyt-fizik` | Anlatımı olmayan konular için AI taslak anlatım yazar (sitede "kontrol edilmedi" etiketiyle görünür). |
| `npm run db:studio` | Veritabanını tarayıcıda görüntüle/düzenle. |
| `npm run admin:make -- mail@ornek.com` | Hesabı yönetici yapar (`--remove` ile geri alınır). |

## Yönetim paneli (`/yonetim`)

Önce sitede normal bir hesap aç, sonra `npm run admin:make -- senin@mailin.com` çalıştır.

- **Sorular:** Filtreleme, arama, toplu yayınlama/taslak/emekli. Her sorunun okunabilir bir kodu var (ör. `TTUR-03-0012`); öğrenci de bu kodu görür.
- **Soru editörü:** Soru tipi şablonları (paragraf, öncüllü, boşluk doldurma, altı çizili, numaralı cümle, noktalama, şekilli, tablolu), canlı öğrenci önizlemesi, her yanlış şık için hata notu, çözüm + pratik yol, otomatik kontroller, benzer soru uyarısı, Ctrl+S.
- **Değişiklik geçmişi:** Her kayıtta önceki hal saklanır, geri alınabilir. Cevap anahtarı değişirse eski cevaplar yeniden puanlanır ve yanlış defterleri düzeltilir.
- **Ortak metinler:** Birden fazla sorunun kullandığı paragraf/şiir/tablo. Metni düzenleyince bağlı tüm sorularda güncellenir.
- **Konular:** Konu adı, sırası, kazanımlar ve konu anlatımı (önizlemeli).
- **Bildirimler:** Öğrencilerin "Soruda hata var" bildirimleri.

Soru metninde kullanılabilen ek yazımlar:

| Yazım | Görünüm |
|---|---|
| `++sözcük++` | altı çizili |
| `**++değildir++**` | kalın + altı çizili (olumsuz kök) |
| `[[ ]]` / `[[I]]` | boşluk çizgisi / numaralı boşluk |
 | kimya formülü ve tepkime |
| ` ```grafik ` bloğu | fonksiyon grafiği (site çizer): `f(x) = x^2 - 4`, `x: -4..4`, `alan: -2..2` (taralı alan), `nokta: 2, 0 A`, `bos: 1, 3`, `dikey: 2`, `eksen: t, v` |
| ` ```sayidogrusu ` bloğu | sayı doğrusu: `[-2, 3)`, `(5, ∞)`, `nokta: 7` |
| `> [!DİKKAT] Başlık` | kutucuk: TANIM, KURAL, FORMÜL, DİKKAT, İPUCU, ÖRNEK, ÖZET; `[!ÇÖZÜM]` açılır kapanır |
| `$...$`, `$$...$$` | formül (LaTeX) |
| tek satır atlama | alt satıra geçer (şiir, dize) |

Editörde **Formül** düğmesi limit, türev, integral, logaritma, trigonometri, olasılık, geometri, fizik, kimya ve genetik için hazır şablonlar açar; konuya göre doğru sekme kendiliğinden gelir. Türev, integral, limit gibi konularda "hızlı şablonlar" tek tıkla örnek soru kalıbı doldurur.

Yüklenen görseller `uploads/` klasöründe durur. Veritabanıyla birlikte yedeklenmeli.

## SEO

- Konu anlatımları giriş yapmadan `/konu-anlatimi/<ders>/<konu>` adresinde açılır (önbellekli, sunucuda çizilir). Panelden yapılan değişiklik hemen yansır.
- `sitemap.xml` sadece kontrol edilmiş anlatımı olan konuları içerir; anlatımı olmayan ya da taslak konular `noindex`.
- Yapılandırılmış veri: LearningResource, Quiz (örnek sorular), BreadcrumbList, FAQPage.
- Kişisel sayfalar (panel, test, yönetim) arama motorlarına kapalı.
- Anlatımın **ilk paragrafı** Google açıklaması olarak kullanılır.

## Klasör yapısı

```
prisma/
  schema.prisma          veritabanı şeması
  data/curriculum.ts     dersler, konular, alt kazanımlar
  data/lessons.ts        elle yazılmış konu anlatımları
  data/questions.ts      elle yazılmış başlangıç soruları
src/server/
  ai/questions.ts        Claude ile soru üretimi, doğrulama, anlatım taslağı (promptlar burada)
  services/question-pool.ts  havuzu doldurma, tekrar eden soruyu engelleme
  services/tests.ts      test oluşturma (önce görülmemiş sorular, eksikse üretim)
  services/stats.ts      başarı oranı, eksik konu, seri, aktivite
  api/routers/           tRPC uçları
src/app/
  page.tsx               açılış sayfası
  (auth)/                giriş, kayıt
  (app)/                 panel, dersler, test oluştur, testlerim, analiz, ayarlar, sonuç
  (focus)/test/[id]      test çözme ekranı
```

## Nasıl çalışıyor

1. **Test oluşturma:** Öğrencinin daha önce görmediği sorular havuzdan seçilir. Yetmezse eksik kadar soru Claude'a ürettirilir.
2. **Doğrulama:** Üretilen her soru ikinci bir çağrıda, cevabı verilmeden çözdürülür. İki cevap aynı şıkta buluşmazsa soru atılır.
3. **Şıklar:** Doğru cevabın yeri modele bırakılmaz, sunucuda karıştırılır.
4. **Geri bildirim:** Her yanlış şık için "bu şıkkı seçen öğrenci hangi hatayı yaptı" notu soruyla birlikte üretilir.
5. **Eksik konu:** Bir konuda en az 4 cevap varsa ve son 30 cevaptaki başarı %60'ın altındaysa konu eksik sayılır.
6. **Hatalı soru:** 3 farklı öğrenci bildirirse soru havuzdan çıkarılır.

## Yayına alma

- `prisma/schema.prisma` içinde `provider = "postgresql"`, `src/server/better-auth/config.ts` içinde `provider: "postgresql"` yap; `DATABASE_URL`'i Postgres adresiyle değiştir.
- `BETTER_AUTH_SECRET` için yeni, rastgele bir değer üret; `BETTER_AUTH_URL` ve `NEXT_PUBLIC_SITE_URL`'i sitenin adresi yap (sitemap ve canonical bu adresi kullanır).
- Şifre sıfırlama e-postaları için `RESEND_API_KEY` ve `MAIL_FROM` ayarla (boşsa e-posta sunucu terminaline yazılır).
- `src/lib/legal.ts` içindeki veri sorumlusu ve iletişim bilgisini doldur; gizlilik ve kullanım şartları metinlerini bir hukukçuya kontrol ettir.
