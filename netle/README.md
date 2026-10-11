# Netle

YKS'ye hazırlanan öğrenciler için yapay zekâ destekli soru bankası. Sorular Claude ile üretilir, ayrı bir çağrıda cevabı bilinmeden tekrar çözülerek doğrulanır, öğrencinin cevaplarına göre eksik konular tespit edilir.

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
- `BETTER_AUTH_SECRET` için yeni, rastgele bir değer üret; `BETTER_AUTH_URL`'i sitenin adresi yap.
