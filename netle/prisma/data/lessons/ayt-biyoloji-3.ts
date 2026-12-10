// AYT Biyoloji konu anlatımları (3): Genetik Şifre ve Protein Sentezi, Fotosentez ve Solunum,
// Bitki Biyolojisi

export const aytBiyoloji3: Record<string, string> = {
  "ayt-biyoloji/genetik-sifre-ve-protein-sentezi": String.raw`
Kalıtsal bilgi DNA'da saklanır; bu bilgi DNA'nın kendini eşlemesiyle yeni hücrelere aktarılır, protein sentezi yoluyla da kullanılır. DNA replikasyonu, genetik şifre, transkripsiyon ve translasyon ile bunlara ilişkin sayısal hesaplamalar AYT'de her yıl sorulur.

## DNA'nın kendini eşlemesi (replikasyon)

> [!KURAL]
> - Hücre döngüsünün **S evresinde**, çekirdekte gerçekleşir.
> - **Helikaz** enzimi iki zincir arasındaki hidrojen bağlarını koparır; **DNA polimeraz** her eski zincire karşılık gelen nükleotitleri ekler (A–T, G–C); **ligaz** parçaları birleştirir.
> - Eşleme **yarı korunumludur**: oluşan her DNA molekülünde bir eski, bir yeni zincir bulunur.
> - Yeni zincir **5′ → 3′** yönünde uzar.

## Genetik şifre

> [!TANIM]
> - **Gen:** Bir polipeptidin (ya da RNA'nın) sentezini belirleyen DNA bölümü.
> - **Kodon:** mRNA üzerindeki, bir aminoasidi belirleyen ardışık **üç** nükleotit.
> - 4 çeşit bazdan $4^3 = 64$ farklı kodon oluşur: **61'i** aminoasit şifreler, **3'ü** (UAA, UAG, UGA) **durdurma (stop)** kodonudur.
> - **AUG** başlama kodonudur ve metiyonini şifreler.
> - Genetik şifre **evrenseldir** (hemen bütün canlılarda aynı) ve bir aminoasidi birden fazla kodon belirleyebilir.

## Protein sentezi

> [!KURAL] 1. Transkripsiyon (yazılım)
> - Ökaryotlarda **çekirdekte** gerçekleşir.
> - **RNA polimeraz**, DNA'nın yalnızca bir zincirini (kalıp zincir) kullanarak tamamlayıcı **mRNA** sentezler. RNA'da T yerine **U** bulunur.
> - mRNA çekirdek porlarından sitoplazmaya geçer.

> [!KURAL] 2. Translasyon (çeviri)
> - **Sitoplazmada, ribozomda** gerçekleşir.
> - **tRNA** molekülleri, üzerlerindeki **antikodonlarla** mRNA kodonlarını tanır ve özgül aminoasitleri ribozoma taşır.
> - Aminoasitler arasında **peptit bağı** kurulur; durdurma kodonuna gelince sentez biter (durdurma kodonunun karşılığı tRNA yoktur).

| RNA türü | Görevi |
|---|---|
| mRNA | Genetik bilgiyi DNA'dan ribozoma taşır |
| tRNA | Aminoasitleri ribozoma taşır; antikodon taşır |
| rRNA | Proteinlerle birlikte ribozomun yapısına katılır |

## Sayısal ilişkiler

> [!FORMÜL]
> $n$ aminoasitli tek zincirli bir polipeptit için (durdurma kodonu dahil):
> - mRNA'daki kodon sayısı: $n + 1$; nükleotit sayısı: $3(n + 1)$
> - Geni oluşturan çift zincirli DNA'daki nükleotit sayısı: $2 \cdot 3(n + 1)$
> - Kullanılan tRNA (aminoasit taşıma) sayısı: $n$
> - Peptit bağı ve açığa çıkan su: $n - 1$

> [!DİKKAT]
> - mRNA dizisi, kalıp DNA zincirinin **tamamlayıcısıdır**; kalıp olmayan DNA zinciriyle aynıdır (T yerine U).
> - Durdurma kodonu aminoasit şifrelemez.
> - Prokaryotlarda çekirdek zarı olmadığı için transkripsiyon ve translasyon aynı yerde (sitoplazmada) gerçekleşir.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> Kalıp DNA zinciri 3′-TAC GGA TTT-5′ ise sentezlenecek mRNA dizisi ve kodonları nedir?

> [!ÇÖZÜM]
> mRNA: 5′-AUG CCU AAA-3′. Kodonlar: AUG (başlama, metiyonin), CCU, AAA.

> [!ÖRNEK] Örnek 2
> 100 aminoasitlik tek zincirli bir proteinin sentezinde (durdurma kodonu dahil) mRNA'da en az kaç nükleotit bulunur? Kaç peptit bağı kurulur?

> [!ÇÖZÜM]
> Kodon sayısı $100 + 1 = 101$, nükleotit $3 \cdot 101 = 303$. Peptit bağı $99$.

> [!ÖRNEK] Örnek 3
> Bir DNA molekülü iki kez eşlendiğinde oluşan 4 DNA molekülünden kaç tanesinde başlangıçtaki eski zincirlerden biri bulunur?

> [!ÇÖZÜM]
> Yarı korunumlu eşlemede iki eski zincir ayrı moleküllerde kalır: **2** molekül.

## Özet

> [!ÖZET]
> - Replikasyon S evresinde, yarı korunumlu; helikaz, DNA polimeraz, ligaz.
> - Kodon 3 nükleotit; 64 kodon, 3 durdurma, AUG başlama; şifre evrensel.
> - Transkripsiyon çekirdekte (RNA polimeraz), translasyon ribozomda (tRNA antikodon).
> - $n$ aminoasit: $n - 1$ peptit bağı, $3(n + 1)$ mRNA nükleotidi.
`,

  "ayt-biyoloji/fotosentez-ve-solunum": String.raw`
Fotosentez ışık enerjisini organik moleküllerdeki kimyasal enerjiye, hücresel solunum ise bu kimyasal enerjiyi ATP'ye dönüştürür. Fotosentezin evreleri, hızını etkileyen faktörler, oksijenli solunumun basamakları ve fermantasyon AYT'de sık sorulur.

## ATP

ATP (adenozin trifosfat), hücrenin doğrudan kullandığı enerji molekülüdür: adenin + riboz + 3 fosfat. Fosfatlar arasındaki bağlar koparken enerji açığa çıkar. ATP üretimi; fotosentezde (fotofosforilasyon), solunumda ve substrat düzeyinde fosforilasyonla olur.

## Fotosentez

> [!FORMÜL]
> $$\ce{6CO2 + 12H2O ->[\text{ışık, klorofil}] C6H12O6 + 6O2 + 6H2O}$$
> Bitkilerde, alglerde ve siyanobakterilerde gerçekleşir. Ökaryotlarda **kloroplastta** olur.

> [!KURAL] Işığa bağımlı tepkimeler
> - **Tilakoit zarında** gerçekleşir.
> - Klorofil ışığı soğurur; **su parçalanır (fotoliz)** ve **O₂ açığa çıkar**. Fotosentezde açığa çıkan oksijenin kaynağı **sudur**.
> - **ATP** ve **NADPH** üretilir.

> [!KURAL] Işıktan bağımsız tepkimeler (Calvin döngüsü)
> - **Stromada** gerçekleşir.
> - CO₂, RuBP ile birleştirilir (rubisko enzimi); ışığa bağımlı tepkimelerde üretilen ATP ve NADPH kullanılarak **glikoz** sentezlenir.
> - Doğrudan ışık gerektirmez ama ışığa bağımlı tepkimelerin ürünlerine ihtiyaç duyar.

## Fotosentez hızını etkileyen faktörler

| Faktör | Etkisi |
|---|---|
| Işık şiddeti | Belirli bir değere kadar hız artar, sonra sabitlenir |
| Işığın dalga boyu | Klorofil en çok **kırmızı ve mavi-mor** ışığı soğurur; **yeşil** ışık en az etkilidir (yansıtılır) |
| CO₂ derişimi | Belirli bir değere kadar hızı artırır |
| Sıcaklık | Enzimler nedeniyle optimum değerde en yüksek; çok yüksek sıcaklıkta düşer |
| Su, mineral (Mg, N), klorofil miktarı | Eksikliği hızı düşürür |
En düşük düzeyde bulunan faktör hızı belirler (**sınırlayıcı faktör**).

## Hücresel solunum

> [!KURAL] Oksijenli solunum
> $$\ce{C6H12O6 + 6O2 -> 6CO2 + 6H2O} + \text{enerji (ATP)}$$
> 1. **Glikoliz** (sitoplazma): Glikoz 2 pirüvata yıkılır; net **2 ATP** ve 2 NADH. Oksijen gerekmez; bütün canlılarda ortaktır.
> 2. **Krebs döngüsü** (mitokondri matriksi): Pirüvatlar asetil-CoA'ya dönüşür, döngüde CO₂ açığa çıkar, NADH ve FADH₂ üretilir.
> 3. **Elektron taşıma sistemi** (mitokondri iç zarı): NADH ve FADH₂'deki elektronlar taşınır, **son elektron alıcısı O₂**'dir ve **su** oluşur; ATP'nin büyük kısmı burada üretilir.
> Bir glikozdan yaklaşık 36-38 ATP elde edilir.

> [!KURAL] Oksijensiz solunum (fermantasyon)
> Oksijen yokken glikoliz devam eder; pirüvat şunlara dönüştürülür:
> - **Etil alkol fermantasyonu:** Etil alkol + CO₂ (bira mayası; hamurun kabarması).
> - **Laktik asit fermantasyonu:** Laktik asit (yoğurt bakterileri, oksijensiz kalan kas hücreleri).
> Fermantasyonda glikoz başına net **2 ATP** üretilir; enerjinin çoğu son üründe kalır.

| Özellik | Fotosentez | Oksijenli solunum |
|---|---|---|
| Yer | Kloroplast | Sitoplazma + mitokondri |
| Enerji | Işık enerjisi → kimyasal enerji | Kimyasal enerji → ATP |
| Kullanılan | CO₂, H₂O | Glikoz, O₂ |
| Açığa çıkan | Glikoz, O₂ | CO₂, H₂O |
| Hangi canlılarda? | Yalnızca fotosentetik canlılar | Bitkiler dahil bütün aerob canlılar |

> [!DİKKAT]
> - Bitkiler de **gece ve gündüz** solunum yapar; gündüz fotosentez hızı solunumdan büyük olduğu için net O₂ verirler.
> - Fotosentezde çıkan O₂, CO₂'den değil **sudan** gelir.
> - Glikoliz oksijenli ve oksijensiz solunumun **ortak** basamağıdır.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> Radyoaktif ¹⁸O içeren su ile sulanan bir bitkide radyoaktif oksijen hangi üründe görülür?

> [!ÇÖZÜM]
> Fotosentezde açığa çıkan **O₂ gazında**; çünkü O₂'nin kaynağı sudur.

> [!ÖRNEK] Örnek 2
> Yeşil ışık altında tutulan bir bitkide fotosentez hızı neden düşüktür?

> [!ÇÖZÜM]
> Klorofil yeşil ışığı büyük ölçüde yansıtır, az soğurur; soğurulan ışık enerjisi az olduğu için fotosentez yavaşlar.

> [!ÖRNEK] Örnek 3
> Oksijensiz ortamda kalan bir maya hücresinde glikoz başına net kaç ATP üretilir? Hangi ürünler oluşur?

> [!ÇÖZÜM]
> Net 2 ATP (glikoliz); etil alkol ve CO₂ oluşur.

## Özet

> [!ÖZET]
> - Fotosentez: tilakoitte ışığa bağımlı (fotoliz, O₂, ATP, NADPH), stromada Calvin (CO₂ → glikoz).
> - Kırmızı ve mavi ışık etkili, yeşil en az; sınırlayıcı faktör ilkesi.
> - Solunum: glikoliz (sitoplazma, 2 ATP) → Krebs (matriks, CO₂) → ETS (iç zar, O₂ → H₂O, çok ATP).
> - Fermantasyon: etil alkol veya laktik asit; net 2 ATP.
`,

  "ayt-biyoloji/bitki-biyolojisi": String.raw`
Bitki biyolojisi; bitki dokularını, kök-gövde-yaprak yapısını, bitkilerde su ve madde taşınmasını, bitki hormonlarını ve hareketlerini, çiçekli bitkilerde eşeyli üremeyi kapsar. AYT'de suyun taşınması, bitki hormonları ve çift döllenme sık sorulur.

## Bitki dokuları

> [!TANIM]
> - **Bölünür doku (meristem):** Sürekli bölünen hücreler. **Uç meristem** kök ve gövde ucunda boyca büyümeyi; **yan meristem (kambiyum)** enine büyümeyi (kalınlaşma) sağlar.
> - **Koruyucu doku:** Epidermis (üzerinde su kaybını önleyen **kutikula**, gaz alışverişini sağlayan **stomalar**, kökte emici tüyler) ve mantar doku.
> - **Temel doku (parankima):** Fotosentez (palizat ve sünger parankima), depolama, havalandırma.
> - **Pekiştirme doku:** Kollenkima (canlı, esnek) ve sklerenkima (ölü, sert).
> - **İletim doku:**
>   - **Ksilem (odun boruları):** Su ve mineralleri kökten yapraklara **tek yönlü** taşır; olgun hücreleri **ölüdür**.
>   - **Floem (soymuk boruları):** Fotosentez ürünlerini (organik madde) **çift yönlü** taşır; hücreleri **canlıdır**.

## Suyun ve minerallerin taşınması

> [!KURAL]
> - Kök emici tüyleri suyu **osmozla**, mineralleri çoğunlukla **aktif taşımayla** alır.
> - Suyun yükselmesini sağlayan etkenler:
>   1. **Kök basıncı** (köke giren suyun oluşturduğu itme),
>   2. **Kılcallık** (adezyon),
>   3. **Terleme çekişi** (en önemli etken): Yapraklardan buharlaşan su, su molekülleri arasındaki **kohezyon** sayesinde ksilemdeki su sütununu yukarı çeker.
> - **Terleme (transpirasyon)** stomalardan su buharı kaybıdır. Işık, sıcaklık ve rüzgâr terlemeyi **artırır**; havadaki nem **azaltır**.
> - **Stomalar**, bekçi hücreleri su alıp turgor basıncı arttığında açılır; su kaybında kapanır.

## Organik maddelerin taşınması

Floemde organik maddeler **kaynaktan** (fotosentez yapan yapraklar, depo organlar) **havuza** (büyüyen uçlar, meyveler, kökler) basınç farkıyla taşınır (basınç-akış modeli). Bu taşıma iki yönlü olabilir.

## Bitki hormonları

| Hormon | Etkisi |
|---|---|
| **Oksin** | Boyca uzama, ışığa yönelme (fototropizma), uç baskınlığı (apikal dominansi), kök oluşumu, partenokarpi (çekirdeksiz meyve) |
| **Sitokinin** | Hücre bölünmesi, yan tomurcukların gelişmesi, yaşlanmayı geciktirme |
| **Gibberellin** | Gövde uzaması, tohum çimlenmesi, çiçeklenme |
| **Absisik asit** | Tohum ve tomurcuklarda dormansi (uyku hâli), kuraklıkta stomaların kapanması; büyümeyi engelleyici |
| **Etilen** | Meyve olgunlaşması, yaprak ve meyve dökümü (gaz hâlinde) |

## Bitki hareketleri

> [!TANIM]
> - **Tropizma:** Uyaranın **yönüne bağlı** büyüme hareketi. Fototropizma (gövde ışığa yönelir: +), gravitropizma (kök yer çekimi yönünde: +, gövde: −), tigmotropizma (sarılıcı bitkilerin desteğe sarılması), kemotropizma (polen tüpünün yumurtalığa yönelmesi).
> - **Nasti:** Uyaranın yönünden **bağımsız** hareket. Küstüm otunun dokununca yapraklarını kapatması (sismonasti), çiçeklerin ışığa göre açılıp kapanması (fotonasti).
> Fototropizmada oksin gövdenin **gölgede kalan** tarafında birikir, o taraf daha çok uzar ve gövde ışığa doğru eğilir.

## Çiçekli bitkilerde üreme

> [!KURAL]
> - Çiçeğin kısımları: çanak yaprak, taç yaprak, **erkek organ** (başçık + sapçık; başçıkta polen oluşur), **dişi organ** (tepecik, dişicik borusu, yumurtalık; yumurtalıkta tohum taslakları).
> - **Tozlaşma:** Polenin tepeciğe taşınması (rüzgâr, böcek, su ile).
> - **Çift döllenme:** Polen tüpündeki iki spermden biri **yumurta hücresiyle** birleşerek **zigotu ($2n$)**, diğeri **iki kutup çekirdeğiyle** birleşerek **endospermi ($3n$, besin dokusu)** oluşturur.
> - Döllenmeden sonra tohum taslağı **tohuma**, yumurtalık **meyveye** dönüşür.
> - Tohumun çimlenmesi için **su, uygun sıcaklık ve oksijen** gerekir; ışık çoğu tohum için gerekli değildir.

> [!DİKKAT]
> - Ksilem ölü hücrelerden, tek yönlü; floem canlı hücrelerden, çift yönlü taşıma yapar.
> - Suyun yükselmesinde en etkili mekanizma **terleme-kohezyon** çekişidir.
> - Endosperm **triploit ($3n$)**, embriyo diploittir.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> Bir ağacın gövdesinden halka şeklinde kabuk (floem dahil) soyulursa zamanla ne olur?

> [!ÇÖZÜM]
> Floem kesildiği için yapraklarda üretilen organik maddeler köklere ulaşamaz; kökler beslenemez ve ağaç bir süre sonra kurur. Ksilem sağlam olduğu için su taşınması bir süre devam eder.

> [!ÖRNEK] Örnek 2
> Pencere önündeki bir saksı bitkisinin gövdesinin ışığa doğru eğilmesinde hangi hormon nasıl rol oynar?

> [!ÇÖZÜM]
> **Oksin** gövdenin gölgede kalan tarafında birikir; bu taraftaki hücreler daha çok uzar ve gövde ışığa doğru eğilir (pozitif fototropizma).

> [!ÖRNEK] Örnek 3
> $2n = 24$ kromozomlu bir bitkide endosperm ve zigot hücreleri kaç kromozom taşır?

> [!ÇÖZÜM]
> $n = 12$. Zigot $2n = 24$, endosperm $3n = 36$.

## Özet

> [!ÖZET]
> - Uç meristem boyca, kambiyum enine büyüme; ksilem su (ölü, tek yön), floem organik madde (canlı, çift yön).
> - Su: kök basıncı, kılcallık, en önemlisi terleme-kohezyon çekişi.
> - Oksin uzama ve fototropizma, sitokinin bölünme, gibberellin çimlenme, absisik asit dormansi, etilen olgunlaşma.
> - Tropizma yöne bağlı, nasti yöne bağlı değil.
> - Çift döllenme: zigot $2n$, endosperm $3n$.
`,
};
