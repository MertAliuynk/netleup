// TYT Geometri konu anlatımları (2): Dörtgenler, Çember ve Daire, Katı Cisimler, Analitik

export const tytGeometri2: Record<string, string> = {
  "tyt-geometri/dortgenler": String.raw`
Dörtgenler; yamuk, paralelkenar, eşkenar dörtgen, dikdörtgen, kare ve deltoid gibi özel türleriyle TYT Geometri'nin en kalabalık konusudur. Her dörtgenin köşegen ve kenar özelliklerini bilmek, çoğu soruyu bir dik üçgene ya da bir üçgen alanına indirger.

## Genel dörtgen

> [!KURAL]
> - İç açılar toplamı $360^\circ$.
> - Köşegenleri $e$ ve $f$, aralarındaki açı $\theta$ ise alan: $A = \dfrac{1}{2} e f \sin\theta$.
> - Köşegenleri **dik** ise: $A = \dfrac{e \cdot f}{2}$ ve karşılıklı kenarların kareleri toplamı eşittir: $a^2 + c^2 = b^2 + d^2$.

## Özel dörtgenler

| Dörtgen | Temel özellikler | Alan |
|---|---|---|
| Yamuk | Bir çift karşılıklı kenar paralel | $\dfrac{(a + c)}{2} \cdot h$ |
| Paralelkenar | Karşılıklı kenarlar paralel ve eşit; köşegenler birbirini ortalar | $a \cdot h_a$ |
| Eşkenar dörtgen | Dört kenar eşit; köşegenler dik ve birbirini ortalar, açıortaydır | $\dfrac{e \cdot f}{2}$ |
| Dikdörtgen | Dört açı dik; köşegenler eşit ve birbirini ortalar | $a \cdot b$ |
| Kare | Hem eşkenar dörtgen hem dikdörtgen | $a^2 = \dfrac{e^2}{2}$ |
| Deltoid | İki çift komşu kenar eşit; köşegenler dik | $\dfrac{e \cdot f}{2}$ |

## Yamuk

> [!KURAL]
> - **Orta taban:** Yan kenarların orta noktalarını birleştiren doğru parçası, tabanlara paraleldir ve uzunluğu $\dfrac{a + c}{2}$'dir. Alan = orta taban × yükseklik.
> - **İkizkenar yamuk:** Yan kenarlar eşit, taban açıları eşit, köşegenler eşittir. Üst tabanın uçlarından inen dikmeler alt tabanı $\dfrac{a - c}{2}$, $c$, $\dfrac{a - c}{2}$ parçalarına ayırır.
> - **Dik yamuk:** Yan kenarlardan biri tabanlara diktir.
> - Köşegenlerin kesişiminden oluşan üst ve alt üçgenler benzerdir (kelebek); yan üçgenlerin alanları eşittir.

## Paralelkenar

> [!KURAL]
> - Ardışık açılar bütünler, karşılıklı açılar eşittir.
> - Köşegenler paralelkenarı alanları eşit **4** üçgene ayırır.
> - İçinden alınan herhangi bir $P$ noktası için karşılıklı üçgenlerin alanları toplamı, toplam alanın yarısıdır.

> [!DİKKAT]
> - Yamuğun alanında yükseklik, **tabanlar arasındaki dik uzaklıktır**, yan kenar değildir.
> - Paralelkenarın köşegenleri genelde eşit ya da dik **değildir**; bu özellik dikdörtgen ve eşkenar dörtgene aittir.
> - Karenin alanını köşegenden bulurken $\dfrac{e^2}{2}$ kullan.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> Tabanları 6 ve 10 cm, yüksekliği 4 cm olan yamuğun alanı ve orta tabanı kaçtır?

> [!ÇÖZÜM]
> Orta taban $\dfrac{6 + 10}{2} = 8$. Alan $8 \cdot 4 = 32$ cm².

> [!ÖRNEK] Örnek 2
> Köşegenleri 6 ve 8 cm olan eşkenar dörtgenin alanı ve bir kenarı kaçtır?

> [!ÇÖZÜM]
> Alan $\dfrac{6 \cdot 8}{2} = 24$ cm². Köşegenler dik ve birbirini ortalar: yarılar 3 ve 4, kenar 5 cm.

> [!ÖRNEK] Örnek 3
> Bir paralelkenarın kenarları 10 ve 8 cm, 10 cm'lik kenara ait yüksekliği 4 cm'dir. 8 cm'lik kenara ait yükseklik kaç cm'dir?

> [!ÇÖZÜM]
> Alan $10 \cdot 4 = 40$. $8 \cdot h = 40 \Rightarrow h = 5$ cm.

> [!ÖRNEK] Örnek 4
> Köşegeni $6\sqrt{2}$ cm olan karenin alanı kaç cm²'dir?

> [!ÇÖZÜM]
> $\dfrac{(6\sqrt{2})^2}{2} = \dfrac{72}{2} = 36$. (Kenar 6 cm.)

> [!ÖRNEK] Örnek 5
> İkizkenar yamukta tabanlar 4 ve 10 cm, yan kenarlar 5 cm'dir. Alanı kaç cm²'dir?

> [!ÇÖZÜM]
> Dikmeler alt tabandan $\dfrac{10 - 4}{2} = 3$'er cm ayırır. $h = \sqrt{25 - 9} = 4$. Alan $\dfrac{4 + 10}{2} \cdot 4 = 28$ cm².

## Özet

> [!ÖZET]
> - Dörtgende iç açılar 360°; dik köşegenlerde alan $ef/2$.
> - Yamuk: alan = orta taban × yükseklik.
> - Paralelkenar köşegenleri birbirini ortalar; eşkenar dörtgende ayrıca diktir.
> - İkizkenar yamukta dikmeleri indir, dik üçgen kur.
`,

  "tyt-geometri/cember-ve-daire": String.raw`
Çember, bir noktaya eşit uzaklıktaki noktaların kümesidir; daire ise çemberle birlikte iç bölgesidir. TYT'de çemberde açılar (merkez ve çevre açı), teğet ve kiriş özellikleri ile daire alanı, yay uzunluğu ve daire dilimi soruları çıkar.

## Temel kavramlar

> [!TANIM]
> - **Yarıçap ($r$):** Merkezden çembere uzaklık. **Çap:** $2r$, en uzun kiriştir.
> - **Kiriş:** Çember üzerindeki iki noktayı birleştiren doğru parçası.
> - **Teğet:** Çembere tek noktada değen doğru.
> - **Yay:** Çemberin iki nokta arasındaki parçası.

## Çemberde açılar

> [!KURAL]
> - **Merkez açı**, gördüğü yayın ölçüsüne eşittir.
> - **Çevre açı**, gördüğü yayın ölçüsünün yarısıdır.
> - Aynı yayı gören çevre açılar eşittir.
> - **Çapı gören çevre açı** $90^\circ$'dir.
> - Teğet-kiriş açısı, gördüğü yayın yarısıdır.
> - Çemberin içindeki bir noktada kesişen iki kirişin oluşturduğu açı, gördüğü yaylar toplamının yarısıdır.
> - Dışarıdaki bir noktadan çizilen iki kesenin (ya da teğetin) açısı, gördüğü yaylar farkının yarısıdır.

## Teğet ve kiriş özellikleri

> [!KURAL]
> - Teğet, değme noktasındaki yarıçapa **diktir**.
> - Dışarıdaki bir noktadan çizilen iki teğet parçası **eşittir**.
> - Merkezden kirişe inen dikme kirişi **ortalar**.
> - Eşit uzunluktaki kirişler merkezden eşit uzaklıktadır.
> - Kirişler dörtgeninde (köşeleri çember üzerinde) karşılıklı açılar bütünlerdir.

> [!İPUCU]
> Kiriş ya da teğet görünce hemen merkezden dikme in veya yarıçapı çiz. Neredeyse her zaman bir dik üçgen ortaya çıkar.

## Daire, yay ve dilim

> [!FORMÜL]
> - Çevre: $2\pi r$, alan: $\pi r^2$
> - Merkez açısı $\alpha$ olan yayın uzunluğu: $2\pi r \cdot \dfrac{\alpha}{360^\circ}$
> - Merkez açısı $\alpha$ olan daire diliminin alanı: $\pi r^2 \cdot \dfrac{\alpha}{360^\circ}$
> - Daire halkası: $\pi(R^2 - r^2)$

> [!DİKKAT]
> - Çevre açı ile merkez açıyı karıştırma: aynı yay için merkez açı, çevre açının **2 katıdır**.
> - Daire diliminin çevresi yay uzunluğu **artı iki yarıçaptır**.
> - Çap verilmişse yarıçapa çevirmeyi unutma.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> Yarıçapı 6 cm olan bir dairede merkez açısı $60^\circ$ olan yayın uzunluğu ve daire diliminin alanı kaçtır?

> [!ÇÖZÜM]
> Yay $2\pi \cdot 6 \cdot \dfrac{60}{360} = 2\pi$ cm. Dilim $\pi \cdot 36 \cdot \dfrac{1}{6} = 6\pi$ cm².

> [!ÖRNEK] Örnek 2
> Bir çevre açı $35^\circ$'dir. Gördüğü yay ve aynı yayı gören merkez açı kaç derecedir?

> [!ÇÖZÜM]
> Yay $70^\circ$, merkez açı $70^\circ$.

> [!ÖRNEK] Örnek 3
> Yarıçapı 6 cm olan çemberin merkezine 10 cm uzaklıktaki bir noktadan çembere çizilen teğet parçasının uzunluğu kaç cm'dir?

> [!ÇÖZÜM]
> Teğet yarıçapa dik: $\sqrt{10^2 - 6^2} = 8$ cm.

> [!ÖRNEK] Örnek 4
> Yarıçapı 5 cm olan çemberde 8 cm uzunluğundaki kirişin merkeze uzaklığı kaç cm'dir?

> [!ÇÖZÜM]
> Dikme kirişi ortalar: yarısı 4. $\sqrt{25 - 16} = 3$ cm.

> [!ÖRNEK] Örnek 5
> Yarıçapları 5 ve 3 cm olan eş merkezli iki çember arasındaki halkanın alanı kaç cm²'dir?

> [!ÇÖZÜM]
> $\pi(25 - 9) = 16\pi$ cm².

## Özet

> [!ÖZET]
> - Merkez açı = yay; çevre açı = yay/2; çapı gören çevre açı 90°.
> - Teğet ⟂ yarıçap; dış noktadan teğetler eşit; merkezden dikme kirişi ortalar.
> - Yay $2\pi r \frac{\alpha}{360}$, dilim $\pi r^2 \frac{\alpha}{360}$.
`,

  "tyt-geometri/kati-cisimler": String.raw`
Katı cisimler konusu prizma, silindir, piramit, koni ve kürenin hacim ve yüzey alanlarını sorar. TYT'de çoğunlukla dikdörtgenler prizması, küp ve silindir üzerinden; su doldurma, eritip başka şekle dönüştürme ve açınım soruları gelir. Formüllerin mantığı basittir: prizmada **taban alanı × yükseklik**, sivri cisimlerde bunun **üçte biri**.

## Prizmalar

> [!FORMÜL]
> - Hacim: $V = \text{taban alanı} \times h$
> - Yanal alan: taban çevresi $\times h$
> - Toplam alan: yanal alan + 2 × taban alanı

| Cisim | Hacim | Toplam alan | Cisim köşegeni |
|---|---|---|---|
| Küp (kenar $a$) | $a^3$ | $6a^2$ | $a\sqrt{3}$ |
| Dikdörtgenler prizması ($a, b, c$) | $abc$ | $2(ab + bc + ac)$ | $\sqrt{a^2 + b^2 + c^2}$ |

## Silindir

> [!FORMÜL]
> - $V = \pi r^2 h$
> - Yanal alan: $2\pi r h$ (açınımı bir dikdörtgendir)
> - Toplam alan: $2\pi r h + 2\pi r^2 = 2\pi r(r + h)$

## Piramit ve koni

> [!FORMÜL]
> - Piramit: $V = \dfrac{1}{3} \cdot \text{taban alanı} \cdot h$
> - Koni: $V = \dfrac{1}{3}\pi r^2 h$, ana doğru $\ell = \sqrt{r^2 + h^2}$
> - Koninin yanal alanı: $\pi r \ell$; toplam alanı: $\pi r \ell + \pi r^2$

## Küre

> [!FORMÜL]
> - $V = \dfrac{4}{3}\pi r^3$
> - Yüzey alanı: $4\pi r^2$

> [!İPUCU] Eritme ve doldurma
> Bir cisim eritilip başka bir şekle dökülürse **hacim korunur**. Suya batırılan cisim, kendi hacmi kadar suyun yükselmesine yol açar: yükselme $= \dfrac{\text{cisim hacmi}}{\text{kabın taban alanı}}$.

> [!DİKKAT]
> - Koni ve piramitte $\dfrac{1}{3}$ çarpanını unutma.
> - Koninin yanal alanında yükseklik değil **ana doğru** kullanılır.
> - Birimleri eşitle: 1 litre = 1 dm³ = 1000 cm³.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> Hacmi 27 cm³ olan küpün toplam alanı ve cisim köşegeni kaçtır?

> [!ÇÖZÜM]
> $a = 3$. Alan $6 \cdot 9 = 54$ cm², köşegen $3\sqrt{3}$ cm.

> [!ÖRNEK] Örnek 2
> Ayrıtları 2, 3 ve 6 cm olan dikdörtgenler prizmasının hacmi, toplam alanı ve cisim köşegeni kaçtır?

> [!ÇÖZÜM]
> $V = 36$ cm³. Alan $2(6 + 18 + 12) = 72$ cm². Köşegen $\sqrt{4 + 9 + 36} = 7$ cm.

> [!ÖRNEK] Örnek 3
> Taban yarıçapı 3 cm, yüksekliği 5 cm olan silindirin hacmi ve toplam alanı kaçtır?

> [!ÇÖZÜM]
> $V = \pi \cdot 9 \cdot 5 = 45\pi$ cm³. Alan $2\pi \cdot 3 \cdot 5 + 2\pi \cdot 9 = 30\pi + 18\pi = 48\pi$ cm².

> [!ÖRNEK] Örnek 4
> Taban yarıçapı 3 cm, yüksekliği 4 cm olan dik koninin hacmi ve toplam alanı kaçtır?

> [!ÇÖZÜM]
> $\ell = 5$. $V = \dfrac{1}{3}\pi \cdot 9 \cdot 4 = 12\pi$ cm³. Alan $\pi \cdot 3 \cdot 5 + 9\pi = 24\pi$ cm².

> [!ÖRNEK] Örnek 5
> Taban yarıçapı 4 cm olan silindir biçimindeki kapta su vardır. Yarıçapı 3 cm olan bir demir küre suya tamamen batırılınca su seviyesi kaç cm yükselir?

> [!ÇÖZÜM]
> Küre hacmi $\dfrac{4}{3}\pi \cdot 27 = 36\pi$. Yükselme $\dfrac{36\pi}{16\pi} = \dfrac{9}{4} = 2{,}25$ cm.

## Özet

> [!ÖZET]
> - Prizma ve silindir: taban alanı × yükseklik.
> - Piramit ve koni: $\frac{1}{3}$ × taban alanı × yükseklik.
> - Küre: $V = \frac{4}{3}\pi r^3$, alan $4\pi r^2$.
> - Eritmede hacim korunur.
`,

  "tyt-geometri/noktanin-ve-dogrunun-analitigi": String.raw`
Analitik geometri, geometrik şekilleri koordinat düzleminde sayılarla inceler. TYT'de iki nokta arasındaki uzaklık, orta nokta, eğim, doğru denklemi, paralellik-diklik ve bir noktanın doğruya uzaklığı sorulur. Bu konu AYT'deki çember analitiği ve dönüşüm geometrisinin de temelidir.

## Nokta

> [!FORMÜL]
> $A(x_1, y_1)$ ve $B(x_2, y_2)$ için:
> - Uzaklık: $|AB| = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$
> - Orta nokta: $\left(\dfrac{x_1 + x_2}{2}, \dfrac{y_1 + y_2}{2}\right)$
> - Köşeleri verilen üçgenin ağırlık merkezi: köşe koordinatlarının ortalaması.

> [!KURAL] Bölgeler
> I. bölge $(+, +)$, II. bölge $(-, +)$, III. bölge $(-, -)$, IV. bölge $(+, -)$. Eksenler üzerindeki noktalar hiçbir bölgeye ait değildir.

## Eğim

> [!FORMÜL]
> $$m = \frac{y_2 - y_1}{x_2 - x_1} = \tan\alpha$$
> $\alpha$, doğrunun $x$ ekseninin pozitif yönüyle yaptığı açıdır.

| Doğru | Eğim |
|---|---|
| Sağa yatık (artan) | $m > 0$ |
| Sola yatık (azalan) | $m < 0$ |
| $x$ eksenine paralel | $m = 0$ |
| $y$ eksenine paralel | tanımsız |

## Doğru denklemi

> [!FORMÜL]
> - Bir nokta ve eğim: $y - y_1 = m(x - x_1)$
> - Eğim-kesen biçimi: $y = mx + n$ ($n$, $y$ eksenini kestiği yer)
> - Eksenleri $(a, 0)$ ve $(0, b)$'de kesen doğru: $\dfrac{x}{a} + \dfrac{y}{b} = 1$
> - Genel biçim $ax + by + c = 0$ ise eğim $m = -\dfrac{a}{b}$

~~~grafik
f(x) = 2x - 1
g(x) = -x/2 + 4
x: -2..6
y: -3..7
nokta: 2, 3 A
~~~

Grafikte $f(x) = 2x - 1$ ve $g(x) = -\dfrac{x}{2} + 4$ doğruları $A(2, 3)$'te dik kesişir: $2 \cdot \left(-\dfrac{1}{2}\right) = -1$.

## Paralellik ve diklik

> [!KURAL]
> - Paralel doğrular: $m_1 = m_2$
> - Dik doğrular: $m_1 \cdot m_2 = -1$

## Uzaklık formülleri

> [!FORMÜL]
> - $P(x_0, y_0)$ noktasının $ax + by + c = 0$ doğrusuna uzaklığı:
> $$d = \frac{|a x_0 + b y_0 + c|}{\sqrt{a^2 + b^2}}$$
> - Paralel iki doğru $ax + by + c_1 = 0$ ve $ax + by + c_2 = 0$ arası uzaklık: $\dfrac{|c_1 - c_2|}{\sqrt{a^2 + b^2}}$

> [!DİKKAT]
> - Eğimi hesaplarken pay ve paydada **aynı sırayı** koru: $(y_2 - y_1)/(x_2 - x_1)$.
> - Paralel doğrular arası uzaklıkta $x$ ve $y$ katsayıları aynı olmalı; değilse önce eşitle.
> - $x = 3$ doğrusu dikeydir; eğimi tanımsızdır, sıfır değil.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> $A(1, 2)$ ve $B(7, 10)$ noktaları arasındaki uzaklığı, orta noktayı ve $AB$ doğrusunun eğimini bulunuz.

> [!ÇÖZÜM]
> $|AB| = \sqrt{36 + 64} = 10$. Orta nokta $(4, 6)$. Eğim $\dfrac{8}{6} = \dfrac{4}{3}$.

> [!ÖRNEK] Örnek 2
> $A(2, 3)$ noktasından geçen ve eğimi 2 olan doğrunun denklemi nedir?

> [!ÇÖZÜM]
> $y - 3 = 2(x - 2) \Rightarrow y = 2x - 1$.

> [!ÖRNEK] Örnek 3
> $P(2, -1)$ noktasının $3x - 4y + 5 = 0$ doğrusuna uzaklığı kaç birimdir?

> [!ÇÖZÜM]
> $\dfrac{|6 + 4 + 5|}{\sqrt{9 + 16}} = \dfrac{15}{5} = 3$.

> [!ÖRNEK] Örnek 4
> $y = 2x + 1$ doğrusu ile $(a - 1)x - y + 3 = 0$ doğrusu paralel ise $a$ kaçtır? Dik ise $a$ kaçtır?

> [!ÇÖZÜM]
> İkinci doğru $y = (a - 1)x + 3$, eğimi $a - 1$.
> Paralel: $a - 1 = 2 \Rightarrow a = 3$. Dik: $2(a - 1) = -1 \Rightarrow a = \dfrac{1}{2}$.

> [!ÖRNEK] Örnek 5
> $\dfrac{x}{4} + \dfrac{y}{3} = 1$ doğrusunun eksenlerle oluşturduğu üçgenin alanı kaç birimkaredir?

> [!ÇÖZÜM]
> Eksenleri $(4, 0)$ ve $(0, 3)$'te keser. Alan $\dfrac{4 \cdot 3}{2} = 6$.

## Özet

> [!ÖZET]
> - Uzaklık $\sqrt{\Delta x^2 + \Delta y^2}$, orta nokta koordinat ortalaması.
> - Eğim $\Delta y / \Delta x = \tan\alpha$; $ax + by + c = 0$'da $m = -a/b$.
> - Paralel $m_1 = m_2$, dik $m_1 m_2 = -1$.
> - Noktanın doğruya uzaklığı $\frac{|ax_0 + by_0 + c|}{\sqrt{a^2 + b^2}}$.
`,
};
