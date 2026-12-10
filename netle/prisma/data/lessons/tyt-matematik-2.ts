// TYT Matematik konu anlatımları (2): Oran-Orantı, Denklem Çözme, Sayı Problemleri,
// Kesir Problemleri, Kâr-Zarar Problemleri, Karışım Problemleri

export const tytMatematik2: Record<string, string> = {
  "tyt-matematik/oran-oranti": String.raw`
Oran, iki çokluğun bölümle karşılaştırılmasıdır; orantı ise iki oranın eşitliğidir. Doğru ve ters orantı, paylaştırma ve bileşik orantı TYT problemlerinin temelidir: işçi, hız, karışım, harita ölçeği gibi birçok soru aslında bir orantı sorusudur.

## Oran ve orantı

> [!TANIM]
> - **Oran:** Aynı birimdeki iki çokluğun bölümü: $\dfrac{a}{b}$ ($b \neq 0$).
> - **Orantı:** İki oranın eşitliği: $\dfrac{a}{b} = \dfrac{c}{d}$.

> [!KURAL] Orantının özellikleri
> - İçler çarpımı dışlar çarpımına eşittir: $\dfrac{a}{b} = \dfrac{c}{d} \Rightarrow a \cdot d = b \cdot c$
> - $\dfrac{a}{b} = \dfrac{c}{d} = \dfrac{e}{f} = k$ ise $\dfrac{a + c + e}{b + d + f} = k$
> - Oranlardan biri bilinmiyorsa ortak bir $k$ ile yazmak işi kolaylaştırır: $a = bk$, $c = dk$.

## Doğru orantı

Biri artarken diğeri **aynı oranda artıyorsa** iki çokluk doğru orantılıdır: $\dfrac{y}{x} = k$, yani $y = kx$.

Örnek: Alınan ekmek sayısı ile ödenen para, gidilen yol ile harcanan benzin (sabit hızda).

## Ters orantı

Biri artarken diğeri **aynı oranda azalıyorsa** ters orantılıdır: $x \cdot y = k$.

Örnek: İşçi sayısı ile işin bitme süresi, hız ile varış süresi (aynı yol için).

~~~grafik
f(x) = 2x [0..5]
g(x) = 6/x [0.6..5]
x: 0..5
y: 0..10
eksen: x, y
~~~

Grafikte $f$ doğru orantıyı (orijinden geçen doğru), $g$ ters orantıyı (hiperbol) gösterir.

## Paylaştırma

> [!KURAL]
> - $a, b, c$ ile **doğru orantılı** paylaştırma: paylar $ak, bk, ck$.
> - $a, b, c$ ile **ters orantılı** paylaştırma: paylar $\dfrac{k}{a}, \dfrac{k}{b}, \dfrac{k}{c}$. Kesirlerle uğraşmamak için oranları ortak paydaya çevir.

## Bileşik orantı

Birden fazla çokluk aynı anda değişiyorsa her birinin işe etkisini ayrı düşün. İşçi problemlerinde **yapılan iş, işçi sayısı ve çalışma süresiyle doğru orantılıdır**:
$$\frac{\text{iş}}{\text{işçi} \cdot \text{gün} \cdot \text{saat}} = \text{sabit}$$

## Ölçek

> [!FORMÜL]
> $$\text{ölçek} = \frac{\text{haritadaki uzunluk}}{\text{gerçek uzunluk}}$$
> 1 : 200 000 ölçekli haritada 1 cm, gerçekte 200 000 cm = 2 km'dir.

> [!DİKKAT]
> - Ölçek sorularında birimleri eşitle: 1 km = 100 000 cm.
> - Ters orantıda "oran" yerine "çarpım sabittir" diye düşün.
> - Paylaştırmada "ters orantılı" ifadesini gözden kaçırmak en sık hatadır.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> $\dfrac{a}{3} = \dfrac{b}{5} = \dfrac{c}{7}$ ve $a + b + c = 60$ olduğuna göre $b$ kaçtır?

> [!ÇÖZÜM]
> Oranların ortak değeri $k = \dfrac{60}{3 + 5 + 7} = 4$. $b = 5 \cdot 4 = 20$.

> [!ÖRNEK] Örnek 2
> 120 TL, 2, 3 ve 6 sayılarıyla ters orantılı olarak paylaştırılıyor. En büyük pay kaç TL'dir?

> [!ÇÖZÜM]
> $\dfrac{1}{2} : \dfrac{1}{3} : \dfrac{1}{6} = 3 : 2 : 1$ (6 ile genişlettik). Toplam 6 parça, bir parça 20 TL. En büyük pay $3 \cdot 20 = 60$ TL.

> [!ÖRNEK] Örnek 3
> 5 işçi günde 8 saat çalışarak 40 parça üretiyor. 6 işçi günde 10 saat çalışırsa kaç parça üretir?

> [!ÇÖZÜM]
> Bir işçi bir saatte $\dfrac{40}{5 \cdot 8} = 1$ parça üretir. $6 \cdot 10 \cdot 1 = 60$ parça.

> [!ÖRNEK] Örnek 4
> Bir işi 3 işçi 12 günde bitiriyor. Aynı işi 4 işçi kaç günde bitirir?

> [!ÇÖZÜM]
> Ters orantı: $3 \cdot 12 = 4 \cdot x \Rightarrow x = 9$ gün.

## Özet

> [!ÖZET]
> - Doğru orantı: $y/x$ sabit; ters orantı: $x \cdot y$ sabit.
> - Ortak oran $k$ ile yaz, toplamdan $k$'yi bul.
> - Ters orantılı paylaştırmada sayıların terslerini kullan.
> - Bileşik orantıda iş ∝ işçi · süre.
`,

  "tyt-matematik/denklem-cozme": String.raw`
Denklem, içinde bilinmeyen bulunan bir eşitliktir. Birinci dereceden denklemler ve iki bilinmeyenli denklem sistemleri, bütün problem sorularının son adımıdır: soruyu doğru denkleme çevirdikten sonra işi bu konudaki teknikler bitirir.

## Birinci dereceden bir bilinmeyenli denklemler

> [!TANIM]
> $a \neq 0$ olmak üzere $ax + b = 0$ biçimindeki denklemlere birinci dereceden bir bilinmeyenli denklem denir. Çözümü $x = -\dfrac{b}{a}$'dır.

Çözüm adımları:

1. Paydalar varsa paydaların EKOK'uyla her terimi çarp.
2. Parantezleri aç.
3. Bilinmeyenleri bir tarafa, sayıları diğer tarafa topla.
4. Bilinmeyenin katsayısına böl.

> [!KURAL] Özel durumlar
> - $0 \cdot x = 0$ → her $x$ çözümdür (sonsuz çözüm).
> - $0 \cdot x = 5$ → çözüm yoktur.
> - $ax = b$ denkleminin çözümsüz olması için $a = 0$ ve $b \neq 0$ olmalıdır.

## Kesirli denklemler

Paydayı sıfır yapan değerler **çözüm olamaz**. Bulduğun kökü mutlaka paydada dene.

## İki bilinmeyenli denklem sistemleri

> [!İPUCU] İki yöntem
> - **Yerine koyma:** Bir denklemden bir bilinmeyeni çek, diğerinde yerine yaz.
> - **Yok etme:** Denklemleri uygun sayılarla çarpıp topla ki bir bilinmeyen yok olsun.

$\begin{cases} ax + by = c \\ dx + ey = f \end{cases}$ sisteminde:

- $\dfrac{a}{d} \neq \dfrac{b}{e}$ ise tek çözüm,
- $\dfrac{a}{d} = \dfrac{b}{e} \neq \dfrac{c}{f}$ ise çözüm yok (paralel doğrular),
- $\dfrac{a}{d} = \dfrac{b}{e} = \dfrac{c}{f}$ ise sonsuz çözüm (çakışık doğrular).

> [!DİKKAT]
> - Bir tarafı paydayla çarparken **her terimi** çarp; yalnız kesirli terimleri değil.
> - Parantezin önündeki eksi işareti içerideki her terimin işaretini değiştirir.
> - Kesirli denklemde paydayı sıfır yapan kök atılır.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> $3(x - 2) - 2(x + 1) = 4$ denklemini çözünüz.

> [!ÇÖZÜM]
> $3x - 6 - 2x - 2 = 4 \Rightarrow x - 8 = 4 \Rightarrow x = 12$.

> [!ÖRNEK] Örnek 2
> $\dfrac{x + 1}{2} - \dfrac{x - 1}{3} = 2$ denklemini çözünüz.

> [!ÇÖZÜM]
> Her terimi 6 ile çarp: $3(x + 1) - 2(x - 1) = 12 \Rightarrow 3x + 3 - 2x + 2 = 12 \Rightarrow x = 7$.

> [!ÖRNEK] Örnek 3
> $\begin{cases} 2x + 3y = 12 \\ x - y = 1 \end{cases}$ sistemini çözünüz.

> [!ÇÖZÜM]
> İkinci denklemden $x = y + 1$. Birincide yerine: $2y + 2 + 3y = 12 \Rightarrow y = 2$, $x = 3$.

> [!ÖRNEK] Örnek 4
> $(a - 2)x = a + 1$ denkleminin çözüm kümesi boş küme olduğuna göre $a$ kaçtır?

> [!ÇÖZÜM]
> Çözümsüzlük için $a - 2 = 0$ ve $a + 1 \neq 0$ olmalı. $a = 2$ için sağ taraf 3 ≠ 0. Cevap $a = 2$.

> [!ÖRNEK] Örnek 5
> $\dfrac{3}{x - 1} = \dfrac{2}{x + 1}$ denklemini çözünüz.

> [!ÇÖZÜM]
> İçler-dışlar: $3(x + 1) = 2(x - 1) \Rightarrow 3x + 3 = 2x - 2 \Rightarrow x = -5$. Paydaları sıfır yapmıyor; çözüm $-5$.

## Özet

> [!ÖZET]
> - Paydaları EKOK ile temizle, parantezi aç, bilinmeyeni yalnız bırak.
> - $0x = 0$ sonsuz çözüm, $0x = k$ ($k \neq 0$) çözümsüz.
> - Sistemlerde yerine koyma ya da yok etme; katsayı oranları çözüm sayısını belirler.
`,

  "tyt-matematik/sayi-problemleri": String.raw`
Sayı problemleri, sözel bir ifadeyi denkleme çevirme becerisini ölçer. Soruyu çözmek için yeni bir formül gerekmez; asıl iş "bir sayının 3 katının 5 fazlası" ile "5 fazlasının 3 katı" arasındaki farkı görmek ve doğru denklemi kurmaktır.

## Sözelden denkleme

| Sözel ifade | Matematiksel ifade |
|---|---|
| Bir sayının 3 katının 5 fazlası | $3x + 5$ |
| Bir sayının 5 fazlasının 3 katı | $3(x + 5)$ |
| Bir sayının yarısının 4 eksiği | $\dfrac{x}{2} - 4$ |
| Bir sayının 4 eksiğinin yarısı | $\dfrac{x - 4}{2}$ |
| İki sayının toplamı 20 | $x + (20 - x)$ |
| Ardışık iki tam sayı | $x$, $x + 1$ |
| Ardışık üç çift (veya tek) sayı | $x$, $x + 2$, $x + 4$ |

> [!İPUCU]
> Bilinmeyene ne diyeceğini seçerken **sorulanı** ya da en küçük çokluğu $x$ yap. Ardışık sayılarda ortancaya $x$ demek ($x - 2$, $x$, $x + 2$) denklemi kısaltır.

## Sık karşılaşılan kalıplar

> [!KURAL]
> - **Para alışverişi:** Biri diğerine para verince toplam para değişmez; verenin parası azalır, alanın artar.
> - **Sıra-öğrenci:** "Her sıraya 2 kişi oturursa 5 kişi ayakta, 3 kişi oturursa 2 sıra boş" türü sorularda sıra sayısına $s$ deyip öğrenci sayısını iki şekilde yaz ve eşitle.
> - **Bacak/tekerlek:** Hepsini küçük olan türden say, fazlalığı farka böl.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> Bir sayının 3 katının 7 eksiği, aynı sayının 2 katının 5 fazlasına eşittir. Bu sayı kaçtır?

> [!ÇÖZÜM]
> $3x - 7 = 2x + 5 \Rightarrow x = 12$.

> [!ÖRNEK] Örnek 2
> Ardışık üç çift sayının toplamı 78'dir. En büyüğü kaçtır?

> [!ÇÖZÜM]
> Ortanca $\dfrac{78}{3} = 26$. Sayılar 24, 26, 28; en büyüğü 28.

> [!ÖRNEK] Örnek 3
> Bir çiftlikte tavuk ve tavşanlardan oluşan 20 hayvan var ve toplam bacak sayısı 56'dır. Kaç tavşan vardır?

> [!ÇÖZÜM]
> Hepsi tavuk olsaydı $20 \cdot 2 = 40$ bacak olurdu. Fazla $56 - 40 = 16$ bacak tavşanlardan gelir; her tavşan 2 bacak fazla. Tavşan $\dfrac{16}{2} = 8$.

> [!ÖRNEK] Örnek 4
> Bir sınıfta her sıraya 2 öğrenci oturunca 5 öğrenci ayakta kalıyor; her sıraya 3 öğrenci oturunca 2 sıra boş kalıyor. Sınıfta kaç öğrenci vardır?

> [!ÇÖZÜM]
> Sıra sayısı $s$: $2s + 5 = 3(s - 2) \Rightarrow 2s + 5 = 3s - 6 \Rightarrow s = 11$. Öğrenci $2 \cdot 11 + 5 = 27$.
> Kontrol: $3 \cdot 9 = 27$.

> [!ÖRNEK] Örnek 5
> Ali'nin parası Veli'ninkinin 3 katıdır. Ali Veli'ye 20 TL verirse paraları eşit oluyor. Ali'nin parası kaç TL'dir?

> [!ÇÖZÜM]
> Veli $x$, Ali $3x$: $3x - 20 = x + 20 \Rightarrow x = 20$. Ali 60 TL.

> [!DİKKAT]
> - "Katının fazlası" ile "fazlasının katı" farklıdır; parantezin yerine dikkat et.
> - Para alışverişinde verilen miktar bir taraftan çıkar, diğerine eklenir; farkı iki kat değişir.
> - Bulduğun sonucu sorudaki koşulda dene; 20 saniyeni alır, puanını korur.

## Özet

> [!ÖZET]
> - Sözel ifadeyi parça parça çevir; işlem sırası cümle sırasıyla aynıdır.
> - Ardışık sayılarda ortancaya $x$ de.
> - Sıra-öğrenci ve bacak sorularında aynı çokluğu iki yoldan yazıp eşitle.
`,

  "tyt-matematik/kesir-problemleri": String.raw`
Kesir problemleri, bir bütünün parçalarıyla ilgilidir: paranın $\dfrac{1}{3}$'ü harcanır, kalanın yarısıyla bir şey alınır, sonunda belli bir miktar kalır. En kritik nokta "bütünün kesri" ile "kalanın kesri"ni ayırt etmektir.

## Temel fikir

> [!KURAL]
> - Bir çokluğun $\dfrac{a}{b}$'si: $x \cdot \dfrac{a}{b}$
> - $\dfrac{a}{b}$'si harcanırsa kalan: $x \cdot \left(1 - \dfrac{a}{b}\right)$
> - **Kalanın** $\dfrac{c}{d}$'si, bütünün değil, o anda elde kalanın kesridir.

## Bütünü uygun seçmek

> [!İPUCU]
> Paydaların EKOK'unu bütün olarak seç. Paydalar 3 ve 4 ise bütüne 12 birim de; her şey tam sayı olur, kesirlerle uğraşmazsın.

## Depo ve havuz soruları

Deponun kesri değişiyorsa, iki durum arasındaki kesir farkı eklenen ya da çıkarılan miktara karşılık gelir.

> [!DİKKAT]
> - "Kalanın" kelimesini görünce kesri bütüne değil kalana uygula.
> - Sonunda kalan miktarın bütünün **hangi kesri** olduğunu bul; o kesir ile miktarı eşitle.
> - Kesir farkını hesaplarken paydaları eşitlemeyi unutma.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> Bir öğrenci parasının $\dfrac{1}{3}$'ü ile kitap, kalan parasının $\dfrac{1}{4}$'ü ile defter alıyor ve geriye 60 TL kalıyor. Öğrencinin başlangıçta kaç TL'si vardı?

> [!ÇÖZÜM]
> Paraya 12 birim de. Kitap 4 birim, kalan 8 birim. Defter $8 \cdot \dfrac{1}{4} = 2$ birim, kalan 6 birim.
> 6 birim = 60 TL ⇒ 1 birim = 10 TL. Başlangıçta $12 \cdot 10 = 120$ TL.

> [!ÖRNEK] Örnek 2
> $\dfrac{2}{5}$'i dolu olan bir depoya 30 litre su eklenince deponun yarısı doluyor. Depo kaç litredir?

> [!ÇÖZÜM]
> $\dfrac{1}{2} - \dfrac{2}{5} = \dfrac{1}{10}$. Deponun $\dfrac{1}{10}$'u 30 litre ⇒ depo 300 litre.

> [!ÖRNEK] Örnek 3
> Bir yolcu yolun $\dfrac{3}{7}$'sini birinci gün, kalan yolun yarısını ikinci gün gidiyor. Geriye 20 km kalıyor. Yol kaç km'dir?

> [!ÇÖZÜM]
> Birinci gün sonra kalan $\dfrac{4}{7}$. İkinci gün bunun yarısı $\dfrac{2}{7}$ gidilir, kalan $\dfrac{2}{7}$.
> $\dfrac{2}{7}$ yol = 20 km ⇒ yol 70 km.

> [!ÖRNEK] Örnek 4
> Bir sayının $\dfrac{1}{3}$'ünün $\dfrac{3}{4}$'ü 9 olduğuna göre bu sayı kaçtır?

> [!ÇÖZÜM]
> $x \cdot \dfrac{1}{3} \cdot \dfrac{3}{4} = \dfrac{x}{4} = 9 \Rightarrow x = 36$.

> [!ÖRNEK] Örnek 5
> Bir sınıftaki öğrencilerin $\dfrac{3}{8}$'i kızdır. Sınıfa 4 kız öğrenci gelince kızların oranı $\dfrac{1}{2}$ oluyor. Başlangıçta sınıfta kaç öğrenci vardı?

> [!ÇÖZÜM]
> Öğrenci $8k$, kız $3k$. Yeni durum: $\dfrac{3k + 4}{8k + 4} = \dfrac{1}{2} \Rightarrow 6k + 8 = 8k + 4 \Rightarrow k = 2$. Başlangıçta 16 öğrenci.

## Özet

> [!ÖZET]
> - Bütüne paydaların EKOK'u kadar birim de.
> - "Kalanın" kesri kalana uygulanır.
> - Son durumda kalanın bütünün hangi kesri olduğunu bul ve miktarla eşitle.
`,

  "tyt-matematik/kar-zarar-problemleri": String.raw`
Kâr-zarar problemleri, alış (maliyet) ile satış fiyatı arasındaki farkı yüzde üzerinden sorar. Neredeyse her TYT'de bir soru çıkar. Kâr ve zarar yüzdesinin aksi söylenmedikçe **maliyet üzerinden**, indirimin ise **etiket fiyatı üzerinden** hesaplandığını bilmek soruların yarısını çözer.

## Temel kavramlar

> [!TANIM]
> - **Maliyet (alış fiyatı):** Malın satıcıya maliyeti.
> - **Satış fiyatı:** Malın satıldığı fiyat.
> - **Kâr** = satış − maliyet; **zarar** = maliyet − satış.
> - **Etiket fiyatı:** İndirim yapılmadan önceki fiyat.

> [!FORMÜL]
> - $\%p$ kârla satış: $S = M \cdot \left(1 + \dfrac{p}{100}\right)$
> - $\%p$ zararla satış: $S = M \cdot \left(1 - \dfrac{p}{100}\right)$
> - Etiket üzerinden $\%p$ indirim: $S = E \cdot \left(1 - \dfrac{p}{100}\right)$

## Çarpan yöntemi

| Durum | Çarpan |
|---|---|
| %25 kâr | 1,25 |
| %20 zarar | 0,80 |
| %15 indirim | 0,85 |
| Önce %20 zam, sonra %10 indirim | $1{,}2 \cdot 0{,}9 = 1{,}08$ (sonuçta %8 artış) |

> [!İPUCU]
> Maliyete 100 birim de. %20 kâr ⇒ satış 120. Sayılar tam çıkar ve oranlar kendiliğinden görünür.

> [!DİKKAT]
> - Kâr yüzdesi **maliyet** üzerindendir; satış fiyatı üzerinden hesaplanmaz (soru açıkça söylemedikçe).
> - Ardışık yüzdeler toplanmaz, çarpanlar çarpılır.
> - Aynı fiyata satılan iki maldan birinde %x kâr, diğerinde %x zarar varsa toplamda **zarar** edilir.

## Sınavda nasıl sorulur?

- Kârla satış fiyatı verilir, maliyet sorulur.
- Etiket fiyatından indirim yapılır, yine de kâr edilir; maliyet ya da etiket sorulur.
- İki malın satışında toplam kâr/zarar sorulur.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> %20 kârla 360 TL'ye satılan bir malın maliyeti kaç TL'dir?

> [!ÇÖZÜM]
> $1{,}2 \cdot M = 360 \Rightarrow M = 300$ TL.

> [!ÖRNEK] Örnek 2
> Etiket fiyatı 300 TL olan bir mal, etiket fiyatı üzerinden %20 indirimle satıldığında satıcı %20 kâr ediyor. Malın maliyeti kaç TL'dir?

> [!ÇÖZÜM]
> Satış $300 \cdot 0{,}8 = 240$ TL. $1{,}2 \cdot M = 240 \Rightarrow M = 200$ TL.

> [!ÖRNEK] Örnek 3
> %10 zararla 180 TL'ye satılan bir mal %20 kârla satılsaydı kaç TL'ye satılırdı?

> [!ÇÖZÜM]
> $0{,}9 \cdot M = 180 \Rightarrow M = 200$. %20 kârla $200 \cdot 1{,}2 = 240$ TL.

> [!ÖRNEK] Örnek 4
> Bir satıcı iki malı 150'şer TL'ye satıyor. Birinden %25 kâr, diğerinden %25 zarar ediyor. Toplamda kâr mı zarar mı eder, kaç TL?

> [!ÇÖZÜM]
> Birinci malın maliyeti $\dfrac{150}{1{,}25} = 120$, ikincisinin $\dfrac{150}{0{,}75} = 200$.
> Toplam maliyet 320, toplam satış 300 ⇒ **20 TL zarar**.

## Özet

> [!ÖZET]
> - Kâr/zarar yüzdesi maliyet üzerinden, indirim etiket üzerinden.
> - Çarpan kullan: %p kâr → $1 + p/100$.
> - Maliyete 100 demek hesapları sadeleştirir.
`,

  "tyt-matematik/karisim-problemleri": String.raw`
Karışım problemleri; tuzlu su, şekerli su, alaşım gibi karışımlarda **saf madde miktarının** nasıl değiştiğini sorar. Bütün soruların ortak fikri şudur: karışımlar birleştirilince saf madde miktarları toplanır, su eklemek ya da buharlaştırmak ise saf madde miktarını değiştirmez.

## Temel formül

> [!FORMÜL]
> $$\text{saf madde} = \text{karışım miktarı} \times \text{oran}$$
> $$\text{oran} = \frac{\text{saf madde}}{\text{karışım miktarı}}$$

%20 tuzlu 50 gram suda $50 \cdot 0{,}2 = 10$ gram tuz vardır.

## Karışımlar birleşince

> [!KURAL]
> $m_1$ gramlık $\%y_1$'lik ve $m_2$ gramlık $\%y_2$'lik karışım birleşirse yeni oran:
> $$\frac{m_1 y_1 + m_2 y_2}{m_1 + m_2}$$
> Yeni oran her zaman iki oranın **arasındadır** ve miktarı fazla olana daha yakındır.

## Su eklemek, buharlaştırmak, madde eklemek

| İşlem | Saf madde | Toplam | Oran |
|---|---|---|---|
| Su ekle | değişmez | artar | azalır |
| Su buharlaştır | değişmez | azalır | artar |
| Saf madde ekle | artar | artar | artar |

> [!DİKKAT]
> - Tuz eklendiğinde yalnız payı değil paydayı (toplam karışımı) da güncelle.
> - Yüzdeleri doğrudan toplama; önce saf madde miktarlarını bul.
> - Buharlaşan şey sudur; tuz/şeker buharlaşmaz.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> %20 tuzlu 40 gram su ile %50 tuzlu 60 gram su karıştırılıyor. Yeni karışımın tuz oranı yüzde kaçtır?

> [!ÇÖZÜM]
> Tuz: $40 \cdot 0{,}2 + 60 \cdot 0{,}5 = 8 + 30 = 38$ gram. Karışım 100 gram ⇒ %38.

> [!ÖRNEK] Örnek 2
> %30 şekerli 200 gram şekerli suya kaç gram su eklenirse şeker oranı %20 olur?

> [!ÇÖZÜM]
> Şeker $200 \cdot 0{,}3 = 60$ gram. $\dfrac{60}{200 + x} = 0{,}2 \Rightarrow 300 = 200 + x \Rightarrow x = 100$ gram.

> [!ÖRNEK] Örnek 3
> %25 tuzlu 80 gram tuzlu sudan kaç gram su buharlaştırılırsa tuz oranı %40 olur?

> [!ÇÖZÜM]
> Tuz 20 gram. $\dfrac{20}{80 - x} = 0{,}4 \Rightarrow 50 = 80 - x \Rightarrow x = 30$ gram.

> [!ÖRNEK] Örnek 4
> %10'luk ve %40'lık tuzlu sulardan kaçar gram karıştırılırsa 90 gramlık %20'lik karışım elde edilir?

> [!ÇÖZÜM]
> $a + b = 90$ ve $0{,}1a + 0{,}4b = 90 \cdot 0{,}2 = 18$.
> $0{,}1a + 0{,}4(90 - a) = 18 \Rightarrow -0{,}3a = -18 \Rightarrow a = 60$, $b = 30$.

> [!İPUCU] Ağırlıklı ortalama kısa yolu
> Örnek 4'te hedef %20, %10'a 10 puan, %40'a 20 puan uzak. Miktarlar uzaklıklarla **ters orantılıdır**: $a : b = 20 : 10 = 2 : 1$. 90 gramı 2:1 bölünce 60 ve 30.

## Özet

> [!ÖZET]
> - Saf madde = miktar × oran; karışınca saf maddeler toplanır.
> - Su eklemek ve buharlaştırmak saf maddeyi değiştirmez.
> - İki karışımın oranı her zaman ikisinin arasındadır; miktarlar uzaklıklarla ters orantılı.
`,
};
