// TYT Biyoloji konu anlatımları (1): Canlıların Ortak Özellikleri, Temel Bileşenler,
// Hücre ve Organelleri, Hücre Zarından Madde Geçişi, Sınıflandırma

export const tytBiyoloji1: Record<string, string> = {
  "tyt-biyoloji/canlilarin-ortak-ozellikleri": String.raw`
Bir varlığın canlı sayılması için hücresel yapı, metabolizma, üreme, uyarılara tepki gibi ortak özellikleri taşıması gerekir. Bu konu canlıların ortak özelliklerini, canlılığın organizasyon basamaklarını ve canlı ile cansız arasında kalan virüsleri kapsar. TYT'de genellikle "tüm canlılarda ortak olan özellik" ve virüslerin özellikleri sorulur.

## Canlıların ortak özellikleri

> [!KURAL]
> 1. **Hücresel yapı:** Tüm canlılar bir ya da daha fazla hücreden oluşur.
> 2. **Beslenme:** Ototroflar (fotosentez, kemosentez) besinini kendi üretir; heterotroflar dışarıdan alır.
> 3. **Solunum:** Besinlerdeki kimyasal enerji ATP'ye dönüştürülür (oksijenli ya da oksijensiz).
> 4. **Metabolizma:** Yapım (**anabolizma**) ve yıkım (**katabolizma**) tepkimelerinin tümü.
> 5. **Boşaltım:** Metabolik atıkların uzaklaştırılması.
> 6. **Uyarılara tepki:** Işık, sıcaklık, dokunma gibi uyarılara yanıt (bitkilerde tropizma ve nasti).
> 7. **Hareket:** Aktif ya da pasif; bitkilerde yer değiştirme olmaz ama organ hareketi vardır.
> 8. **Büyüme ve gelişme:** Hücre sayısı ve boyutunun artışı; yapı ve görevlerde farklılaşma.
> 9. **Üreme:** Eşeyli ya da eşeysiz yolla neslin devamı.
> 10. **Homeostazi:** İç ortamın (sıcaklık, pH, su miktarı) dengede tutulması.
> 11. **Adaptasyon:** Yaşadığı ortamda hayatta kalma ve üreme şansını artıran kalıtsal özellikler.
> 12. **Organizasyon:** Belirli bir düzen içinde olma.

> [!DİKKAT]
> - Hareket ve büyüme tek başına canlılık kanıtı değildir: kristaller büyür, rüzgârla yapraklar hareket eder.
> - Bütün canlıların ortak özelliği soruluyorsa **hücresel yapı, metabolizma, solunum, ATP kullanımı, DNA taşıma, protein sentezi (ribozom)** cevabın parçasıdır. "Oksijenli solunum", "fotosentez", "eşeyli üreme" ortak değildir.

## Organizasyon basamakları

$$\text{atom} \rightarrow \text{molekül} \rightarrow \text{organel} \rightarrow \text{hücre} \rightarrow \text{doku} \rightarrow \text{organ} \rightarrow \text{sistem} \rightarrow \text{organizma}$$
$$\text{organizma} \rightarrow \text{popülasyon} \rightarrow \text{komünite} \rightarrow \text{ekosistem} \rightarrow \text{biyosfer}$$

Tek hücreli canlılarda hücre aynı zamanda organizmadır; doku, organ ve sistem basamakları yoktur.

## Virüsler

> [!TANIM]
> Virüsler, canlı ile cansız arasında kalan yapılardır.
> - Hücresel yapıları **yoktur**; protein kılıf (kapsit) ve içinde **ya DNA ya da RNA** (ikisi birden değil) bulunur.
> - Kendi başlarına metabolizma göstermez, enzim sistemleri ve ribozomları yoktur.
> - Yalnızca canlı bir hücrenin içinde, o hücrenin enerji ve ham maddesini kullanarak çoğalırlar (zorunlu hücre içi parazit).
> - Kalıtım materyali taşırlar ve mutasyona uğrayabilirler; bu yönleriyle canlılara benzerler.
> - Canlı sınıflandırmasına (âlemlere) dahil edilmezler.

Grip, kızamık, kuduz, AIDS (HIV), COVID-19 virüslerin neden olduğu hastalıklardır. Antibiyotikler virüslere **etki etmez**; korunmada aşı önemlidir.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> Aşağıdakilerden hangisi bütün canlılarda ortaktır? Fotosentez, oksijenli solunum, ATP üretimi, eşeyli üreme.

> [!ÇÖZÜM]
> **ATP üretimi.** Fotosentezi yalnız ototrofların bir kısmı, oksijenli solunumu yalnız aerob canlılar yapar; eşeysiz üreyen canlılar vardır.

> [!ÖRNEK] Örnek 2
> Virüslerin canlılara benzeyen ve benzemeyen birer özelliğini yazınız.

> [!ÇÖZÜM]
> Benzeyen: nükleik asit (DNA ya da RNA) taşımaları ve çoğalabilmeleri. Benzemeyen: hücresel yapıları ve kendi metabolizmaları olmaması.

> [!ÖRNEK] Örnek 3
> Bir amipte hangi organizasyon basamakları bulunmaz?

> [!ÇÖZÜM]
> Amip tek hücrelidir; doku, organ ve sistem basamakları yoktur.

## Özet

> [!ÖZET]
> - Ortak özellikler: hücresel yapı, beslenme, solunum, metabolizma, boşaltım, tepki, büyüme, üreme, homeostazi, adaptasyon.
> - Atom → molekül → organel → hücre → doku → organ → sistem → organizma.
> - Virüs: hücre yok, ya DNA ya RNA, yalnız canlı hücrede çoğalır, antibiyotik etkisiz.
`,

  "tyt-biyoloji/canlilarin-temel-bilesenleri": String.raw`
Canlıları oluşturan maddeler inorganik (su, mineraller, asit-baz-tuz) ve organik (karbonhidrat, lipit, protein, nükleik asit, vitamin) bileşikler olarak ikiye ayrılır. Organik moleküllerin yapı taşları, dehidrasyon sentezi ve hidroliz, enzimlerin çalışması ve DNA'nın yapısı TYT Biyoloji'nin en kapsamlı konusudur.

## İnorganik bileşikler

> [!KURAL]
> - **Su:** Hücrenin en bol bileşiğidir. İyi bir çözücüdür, ısıyı dengeler (öz ısısı yüksek), tepkimelere katılır. Vücuttaki su oranı yaş ilerledikçe azalır; metabolizması hızlı dokularda (ör. beyin) daha yüksektir.
> - **Mineraller:** Vücutta üretilemez, besinle alınır. Ca (kemik, kas kasılması), Fe (hemoglobin), I (tiroksin), Na-K (sinir iletimi), Mg (klorofil).
> - **Asit, baz, tuz:** pH dengesi için önemlidir; tampon sistemler pH'ı sabit tutar.

## Karbonhidratlar

> [!TANIM]
> C, H, O içerir; temel enerji kaynağıdır.
> - **Monosakkaritler:** Glikoz, fruktoz, galaktoz (6C); riboz, deoksiriboz (5C).
> - **Disakkaritler:** Maltoz = glikoz + glikoz; sükroz (çay şekeri) = glikoz + fruktoz; laktoz (süt şekeri) = glikoz + galaktoz.
> - **Polisakkaritler:** Nişasta (bitkilerde depo), glikojen (hayvan ve mantarlarda depo), selüloz (bitki hücre duvarı), kitin (mantar hücre duvarı, eklembacaklı dış iskeleti).

> [!FORMÜL] Dehidrasyon sentezi ve hidroliz
> $n$ monomer birleşirken $n - 1$ bağ kurulur ve $n - 1$ su açığa çıkar (**dehidrasyon**). Polimer yıkılırken aynı sayıda su harcanır (**hidroliz**, sindirim).

## Lipitler

> [!TANIM]
> - **Nötr yağ (trigliserit):** 1 gliserol + 3 yağ asidi; oluşurken 3 su çıkar. Doymuş yağ asitleri (tek bağ, oda sıcaklığında katı, hayvansal), doymamış yağ asitleri (çift bağ, sıvı, bitkisel).
> - **Fosfolipit:** Hücre zarının temel yapısı.
> - **Steroitler:** Kolesterol, eşey hormonları, D vitamini.
> - 1 g yağ yaklaşık 9 kcal, 1 g karbonhidrat ya da protein yaklaşık 4 kcal enerji verir. Yağlar uzun süreli depo, ısı yalıtımı ve organ korunmasında görev alır.

## Proteinler

> [!TANIM]
> - Yapı birimi **aminoasit**tir (20 çeşit). Aminoasitler **peptit bağıyla** birleşir.
> - $n$ aminoasitlik tek zincirli polipeptitte $n - 1$ peptit bağı vardır.
> - Görevleri: yapı (kas, keratin), enzim, hormon (insülin), taşıma (hemoglobin), savunma (antikor).
> - Yüksek sıcaklık, aşırı pH ve ağır metaller proteinin yapısını bozar (**denatürasyon**).
> - Vücutta üretilemeyen aminoasitlere **temel (esansiyel) aminoasit** denir; besinle alınmalıdır.

## Enzimler

> [!KURAL]
> - Çoğu protein yapılı biyolojik katalizörlerdir; tepkimenin **aktivasyon enerjisini düşürür**, tepkimeden değişmeden çıkar ve tekrar kullanılır.
> - **Substrata özgüdür** (anahtar-kilit modeli).
> - Bazıları çalışmak için yardımcı molekül ister: **koenzim** (organik, çoğu vitamin) ya da **kofaktör** (inorganik, mineral).
> - Etki eden faktörler: sıcaklık (optimum değerde en hızlı), pH (pepsin asidik, tripsin bazik ortamda çalışır), substrat ve enzim derişimi, inhibitör ve aktivatörler.

## Vitaminler

| Yağda çözünenler | Suda çözünenler |
|---|---|
| A, D, E, K | B grubu, C |
| Vücutta depolanabilir; fazlası zararlı olabilir | Fazlası idrarla atılır, depolanmaz; sürekli alınmalı |

## Nükleik asitler ve ATP

> [!TANIM]
> - **Nükleotit** = fosfat + 5C'lu şeker + organik baz.
> - **DNA:** Çift zincirli, deoksiriboz şekeri; bazlar A, T, G, C. **A = T** (2 hidrojen bağı), **G ≡ C** (3 hidrojen bağı).
> - **RNA:** Tek zincirli, riboz şekeri; bazlar A, U, G, C (T yerine U).
> - **ATP:** Adenin + riboz + 3 fosfat. Hücrenin doğrudan kullandığı enerji molekülüdür.

> [!DİKKAT]
> - Monomerler sindirilmez; doğrudan emilir.
> - Enzimler tepkimenin yönünü ve ürünlerin miktarını değil, **hızını** değiştirir.
> - DNA'da A = T ve G = C olduğundan pürin (A + G) = pirimidin (T + C).

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> 10 glikoz molekülünden oluşan bir nişasta parçası sentezlenirken kaç su açığa çıkar?

> [!ÇÖZÜM]
> $10 - 1 = 9$ su.

> [!ÖRNEK] Örnek 2
> 50 aminoasitten oluşan tek zincirli bir polipeptitte kaç peptit bağı vardır? Bu polipeptit sindirilirken kaç su harcanır?

> [!ÇÖZÜM]
> 49 peptit bağı; hidrolizde 49 su harcanır.

> [!ÖRNEK] Örnek 3
> 100 nükleotitlik çift zincirli bir DNA'da 20 adenin vardır. Diğer bazların sayıları ve toplam hidrojen bağı sayısı kaçtır?

> [!ÇÖZÜM]
> T = 20, G + C = 60 ⇒ G = C = 30. Hidrojen bağı: $2 \cdot 20 + 3 \cdot 30 = 130$.

> [!ÖRNEK] Örnek 4
> Bir trigliserit molekülü oluşurken kaç su açığa çıkar?

> [!ÇÖZÜM]
> 1 gliserol ile 3 yağ asidi arasında 3 ester bağı kurulur: 3 su.

## Özet

> [!ÖZET]
> - $n$ monomer → $n - 1$ bağ, $n - 1$ su.
> - Maltoz = G + G, sükroz = G + F, laktoz = G + Gal; nişasta, glikojen, selüloz, kitin.
> - Enzim: aktivasyon enerjisini düşürür, özgüldür, tekrar kullanılır.
> - DNA: A = T (2 H bağı), G ≡ C (3 H bağı); RNA'da T yerine U.
`,

  "tyt-biyoloji/hucre-ve-organelleri": String.raw`
Hücre, canlıların yapısal ve işlevsel birimidir. Bu konu hücre teorisini, prokaryot ve ökaryot hücre farklarını, organellerin görevlerini ve bitki-hayvan hücresi karşılaştırmasını kapsar. TYT'de "hangi organel hangi hücrede bulunur" ve "bir hücrede hangi organelin fazla olması beklenir" soruları sık çıkar.

## Hücre teorisi

> [!KURAL]
> - Bütün canlılar bir ya da daha fazla hücreden oluşur (Schleiden: bitkiler, Schwann: hayvanlar).
> - Hücre, canlının yapı ve görev birimidir.
> - Hücreler ancak var olan hücrelerin bölünmesiyle oluşur (Virchow).

## Prokaryot ve ökaryot hücre

| Özellik | Prokaryot (bakteri, arke) | Ökaryot (protist, mantar, bitki, hayvan) |
|---|---|---|
| Çekirdek zarı | Yok; DNA sitoplazmada (genellikle halkasal) | Var |
| Zarlı organel | Yok | Var |
| Ribozom | Var | Var |
| Hücre duvarı | Var (bakterilerde peptidoglikan) | Bitkide selüloz, mantarda kitin; hayvanda yok |
| Büyüklük | Küçük | Genellikle büyük |

## Organeller

| Organel | Zar | Görevi |
|---|---|---|
| Hücre zarı | — | Madde geçişini düzenler; seçici geçirgen, akıcı-mozaik yapı (fosfolipit + protein) |
| Çekirdek | Çift zar | Kalıtım materyalini taşır, hücreyi yönetir; çekirdekçik ribozom alt birimlerini üretir |
| Ribozom | **Zarsız** | Protein sentezi; tüm hücrelerde bulunur |
| Granüllü ER | Tek zar | Üzerindeki ribozomlarda salgı proteini sentezi ve taşınması |
| Granülsüz ER | Tek zar | Lipit sentezi, zehirli maddelerin etkisizleştirilmesi (karaciğer) |
| Golgi cisimciği | Tek zar | Maddeleri paketleme, salgılama, lizozom oluşturma |
| Lizozom | Tek zar | Hücre içi sindirim (hayvan hücresinde belirgin) |
| Koful | Tek zar | Depolama; bitkide büyük merkezi koful turgoru sağlar |
| Mitokondri | Çift zar | Oksijenli solunum, ATP üretimi; kendi DNA'sı ve ribozomu var |
| Kloroplast | Çift zar | Fotosentez; kendi DNA'sı ve ribozomu var |
| Sentrozom | **Zarsız** | Hayvan hücresinde bölünme sırasında iğ ipliklerini oluşturur |
| Hücre iskeleti | — | Şekil, destek, hareket |

## Bitki ve hayvan hücresi

| Yapı | Bitki | Hayvan |
|---|---|---|
| Hücre duvarı (selüloz) | Var | Yok |
| Kloroplast | Var (yeşil kısımlarda) | Yok |
| Merkezi büyük koful | Var | Yok (küçük kofullar) |
| Sentrozom | Yok (yüksek yapılılarda) | Var |
| Lizozom | Az / belirsiz | Belirgin |
| Depo karbonhidrat | Nişasta | Glikojen |

> [!İPUCU] Hangi hücrede hangi organel fazladır?
> - Salgı yapan hücre (pankreas, tükürük bezi): ribozom, granüllü ER, Golgi.
> - Çok enerji harcayan hücre (kas, sperm kuyruğu, sinir): mitokondri.
> - Yağ ve steroit hormonu üreten hücre, karaciğer: granülsüz ER.
> - Fagositoz yapan akyuvar: lizozom.

> [!DİKKAT]
> - **Ribozom** ve **sentrozom** zarsız organellerdir.
> - Kendi DNA'sı ve ribozomu olan organeller: **mitokondri ve kloroplast** (kendilerini eşleyebilirler).
> - Olgun alyuvarlarda (memeli) çekirdek ve mitokondri yoktur.
> - Bakterilerde mitokondri yoktur ama oksijenli solunum yapanlar vardır (enzimler hücre zarında).

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> Bitki ve hayvan hücresinin her ikisinde de bulunan organellere üç örnek veriniz.

> [!ÇÖZÜM]
> Mitokondri, ribozom, Golgi cisimciği (ayrıca ER, çekirdek, hücre zarı).

> [!ÖRNEK] Örnek 2
> Bakteri ve bitki hücresinde ortak olarak bulunan yapılar nelerdir?

> [!ÇÖZÜM]
> Hücre zarı, sitoplazma, ribozom, DNA, hücre duvarı (yapısı farklı olsa da).

> [!ÖRNEK] Örnek 3
> Pankreasın sindirim enzimi salgılayan hücrelerinde hangi organellerin gelişmiş olması beklenir?

> [!ÇÖZÜM]
> Enzim proteindir: ribozom ve granüllü ER (sentez), Golgi (paketleme ve salgılama), mitokondri (enerji).

## Özet

> [!ÖZET]
> - Prokaryotta çekirdek zarı ve zarlı organel yok; ribozom her hücrede var.
> - Zarsız: ribozom, sentrozom. Çift zarlı: çekirdek, mitokondri, kloroplast.
> - Mitokondri ve kloroplast kendi DNA'sına sahip.
> - Bitkide hücre duvarı, kloroplast, büyük koful; hayvanda sentrozom ve lizozom.
`,

  "tyt-biyoloji/hucre-zarindan-madde-gecisi": String.raw`
Hücre zarı seçici geçirgendir: bazı maddelerin geçişine izin verir, bazılarını engeller. Madde geçişi enerji harcanmadan (pasif taşıma) ya da ATP harcanarak (aktif taşıma, endositoz, ekzositoz) gerçekleşir. Osmoz ve hücrelerin farklı çözeltilerdeki davranışı TYT'nin en sevdiği sorulardandır.

## Pasif taşıma (ATP harcanmaz)

> [!TANIM]
> - **Difüzyon:** Maddelerin çok yoğun ortamdan az yoğun ortama, yoğunluk farkı ortadan kalkana kadar hareketi. $\ce{O2}$, $\ce{CO2}$, yağda çözünen küçük moleküller zardan doğrudan geçer.
> - **Kolaylaştırılmış difüzyon:** Taşıyıcı ya da kanal proteinleriyle, yine çoktan aza. Glikozun alyuvara girişi.
> - **Osmoz:** **Suyun** seçici geçirgen zardan, suyun çok olduğu (çözünen az, hipotonik) ortamdan suyun az olduğu (çözünen çok, hipertonik) ortama geçmesi.

> [!KURAL] Difüzyon hızını artıran etkenler
> Yoğunluk farkının büyük olması, sıcaklığın artması, molekülün küçük olması, zar yüzey alanının büyük olması, yağda çözünürlüğün yüksek olması.

## Osmoz ve hücreler

| Ortam | Hayvan hücresi (alyuvar) | Bitki hücresi |
|---|---|---|
| **Hipotonik** (dış ortam seyreltik) | Su alır, şişer, patlayabilir (**hemoliz**) | Su alır, şişer; hücre duvarı patlamayı önler (**turgor** artar) |
| **İzotonik** | Değişim yok (net su geçişi yok) | Değişim yok |
| **Hipertonik** (dış ortam derişik) | Su kaybeder, büzülür | Su kaybeder, sitoplazma duvardan ayrılır (**plazmoliz**) |

> [!TANIM]
> - **Turgor basıncı:** Su alan bitki hücresinde sitoplazmanın hücre duvarına yaptığı basınç. Otsu bitkilerin dik durmasını sağlar.
> - **Deplazmoliz:** Plazmoliz olmuş hücrenin saf suya konunca tekrar su alıp eski hâline dönmesi.
> - **Osmotik basınç:** Çözeltinin su çekme gücü; derişimle artar.

## Aktif taşıma (ATP harcanır)

Maddelerin taşıyıcı proteinlerle ve ATP harcanarak, **az yoğun ortamdan çok yoğun ortama** taşınmasıdır. Sinir hücrelerindeki Na⁺-K⁺ pompası, bitki köklerinin topraktan mineral alması, ince bağırsakta glikozun emilimi örneklerdir. Yalnızca canlı hücrelerde gerçekleşir.

## Büyük moleküllerin taşınması

> [!TANIM]
> - **Endositoz:** Büyük maddelerin zarın cep oluşturmasıyla hücre içine alınması.
>   - **Fagositoz:** Katı parçaların alınması (amip, akyuvar).
>   - **Pinositoz:** Sıvı damlacıkların alınması.
> - **Ekzositoz:** Golgi kesecikleriyle hücre dışına madde salgılanması (hormon, enzim salgısı).
> İkisinde de ATP harcanır ve zar yüzey alanı değişir (endositozda azalır, ekzositozda artar).

> [!DİKKAT]
> - Osmozda hareket eden **sudur**, çözünen değil.
> - "Hipertonik" ortamın çözünen derişimi yüksek, su yoğunluğu düşüktür; su hipertonik ortama gider.
> - Ölü hücrede difüzyon ve osmoz devam edebilir (zar sağlamsa); aktif taşıma ve endositoz durur.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> Alyuvarlar saf suya konursa ne olur? Derişik tuzlu suya konursa ne olur?

> [!ÇÖZÜM]
> Saf su hipotoniktir: hücre su alır, şişer ve patlar (hemoliz). Derişik tuzlu su hipertoniktir: hücre su kaybeder ve büzülür.

> [!ÖRNEK] Örnek 2
> Salatanın üzerine tuz dökülünce yaprakların pörsümesinin nedeni nedir?

> [!ÇÖZÜM]
> Yüzeyde hipertonik ortam oluşur; hücreler osmozla su kaybeder ve plazmoliz olur, turgor basıncı düşer.

> [!ÖRNEK] Örnek 3
> Bir hücrede bir maddenin derişimi hücre içinde 20, dışında 5 birim iken madde hücre içine alınmaya devam ediyor. Bu geçiş hangi yolla olur?

> [!ÇÖZÜM]
> Az yoğun ortamdan çok yoğun ortama geçiş olduğundan ATP harcanır: **aktif taşıma**.

## Özet

> [!ÖZET]
> - Pasif: difüzyon, kolaylaştırılmış difüzyon, osmoz; çoktan aza, ATP yok.
> - Aktif taşıma: azdan çoğa, ATP ve taşıyıcı protein; yalnız canlı hücrede.
> - Hipotonikte hayvan hücresi patlar, bitki hücresinde turgor artar; hipertonikte plazmoliz.
> - Endositoz (fagositoz, pinositoz) ve ekzositoz ATP harcar.
`,

  "tyt-biyoloji/canlilarin-siniflandirilmasi": String.raw`
Sınıflandırma, canlıların benzerlik ve farklılıklarına göre gruplandırılmasıdır. Linnaeus'un ikili adlandırma sistemi, sınıflandırma kategorileri, tür kavramı ve âlemlerin özellikleri bu konunun temelidir. TYT'de kategoriler arasındaki ilişki ve âlemlerin ayırt edici özellikleri sorulur.

## Sınıflandırma sistemleri

- **Yapay sınıflandırma:** Yaşanılan ortam, kullanım amacı gibi dış özelliklere göre (ör. uçanlar, yüzenler). Bilimsel değildir.
- **Doğal (filogenetik) sınıflandırma:** Homolog organlar, embriyonik gelişim, DNA ve protein benzerliği gibi evrimsel akrabalığa dayanır.

> [!TANIM]
> - **Homolog organ:** Kökenleri aynı, görevleri farklı olabilen organlar (insan kolu, yarasa kanadı, balina yüzgeci). Doğal sınıflandırmada kullanılır.
> - **Analog organ:** Görevleri aynı, kökenleri farklı organlar (kuş kanadı ile kelebek kanadı). Sınıflandırmada kullanılmaz.

## Kategoriler

$$\text{tür} \rightarrow \text{cins} \rightarrow \text{familya} \rightarrow \text{takım} \rightarrow \text{sınıf} \rightarrow \text{şube} \rightarrow \text{âlem} \rightarrow \text{domain}$$

> [!KURAL]
> Tür'den âleme doğru gidildikçe:
> - Birey sayısı ve tür çeşitliliği **artar**.
> - Ortak özellik sayısı ve akrabalık derecesi **azalır**.
> Aynı cinsteki iki canlı, aynı familya ve üst kategorilerde de ortaktır.

## Tür ve ikili adlandırma

> [!TANIM]
> - **Tür:** Ortak atadan gelen, yapı ve görev bakımından benzer, doğal ortamda çiftleşip **verimli** döller verebilen bireyler topluluğu. At ile eşeğin çiftleşmesinden oluşan katır kısır olduğu için at ve eşek ayrı türlerdir.
> - **İkili adlandırma (Linnaeus):** Birinci kelime cins (büyük harfle), ikinci kelime tür adı (küçük harfle); Latince ve italik yazılır. *Homo sapiens*, *Felis catus*.

## Domainler ve âlemler

| Domain | Âlem | Temel özellikler |
|---|---|---|
| Bakteriler | Bakteriler | Prokaryot; peptidoglikan hücre duvarı; ototrof ve heterotrof türleri var |
| Arkeler | Arkeler | Prokaryot; aşırı sıcak, tuzlu, asidik ortamlarda yaşayabilir |
| Ökaryotlar | Protistler | Ökaryot, çoğu tek hücreli; amip, öglena, terliksi hayvan, algler |
| | Mantarlar | Ökaryot, heterotrof (çoğu saprofit), hücre duvarı kitin, depo glikojen; maya, küf, şapkalı mantar |
| | Bitkiler | Ökaryot, çok hücreli, fotosentetik ototrof; hücre duvarı selüloz, depo nişasta |
| | Hayvanlar | Ökaryot, çok hücreli, heterotrof; hücre duvarı yok, depo glikojen |

## Bitkiler âlemi

- **Tohumsuz bitkiler:** Sporla ürer. Damarsız (karayosunları) ve damarlı (eğrelti otları, at kuyrukları).
- **Tohumlu bitkiler:** Açık tohumlular (çam, ladin, ardıç — tohum kozalak pulları üzerinde açıkta) ve kapalı tohumlular (çiçekli bitkiler; tek çenekliler: buğday, mısır; çift çenekliler: fasulye, gül).

## Hayvanlar âlemi

- **Omurgasızlar:** Süngerler, sölenterler (denizanası, hidra), solucanlar, yumuşakçalar (salyangoz, ahtapot), eklembacaklılar (böcekler, örümcekler, kabuklular), derisidikenliler (deniz yıldızı).
- **Omurgalılar:** Balıklar, iki yaşamlılar (kurbağa), sürüngenler, kuşlar, memeliler. Kuşlar ve memeliler **sabit sıcaklıklı**, diğerleri değişken sıcaklıklıdır.

> [!DİKKAT]
> - Mantarlar bitki değildir: fotosentez yapmaz, hücre duvarları kitindir.
> - Virüsler hiçbir âleme dahil edilmez.
> - Yarasa kuş değil memelidir; balina balık değil memelidir.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> *Felis catus* (ev kedisi) ve *Felis silvestris* (yaban kedisi) hakkında ne söylenebilir?

> [!ÇÖZÜM]
> İkisi aynı cinstedir (*Felis*); dolayısıyla aynı familya, takım, sınıf, şube ve âlemdedir. Tür adları farklıdır.

> [!ÖRNEK] Örnek 2
> Sınıf kategorisinden şube kategorisine geçildiğinde birey sayısı ve ortak özellik sayısı nasıl değişir?

> [!ÇÖZÜM]
> Şube daha büyük bir kategoridir: birey sayısı artar, ortak özellik sayısı azalır.

> [!ÖRNEK] Örnek 3
> Bir canlı ökaryot, heterotrof ve hücre duvarı kitinden oluşuyorsa hangi âleme aittir?

> [!ÇÖZÜM]
> **Mantarlar** âlemi.

## Özet

> [!ÖZET]
> - Doğal sınıflandırma homolog organlara ve DNA benzerliğine dayanır.
> - Tür → cins → familya → takım → sınıf → şube → âlem: birey sayısı artar, ortak özellik azalır.
> - Tür: verimli döl verebilen bireyler; ikili adlandırma cins + tür.
> - Mantarlar: heterotrof, kitin duvar; bitkiler: fotosentez, selüloz duvar.
`,
};
