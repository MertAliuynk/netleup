// AYT Geometri konu anlatımları (2): Analitik Geometri, Dönüşüm Geometrisi, Çemberin Analitiği,
// Katı Cisimler

export const aytGeometri2: Record<string, string> = {
  "ayt-geometri/analitik-geometri": String.raw`
AYT'de analitik geometri; nokta ve doğrunun analitiğine (uzaklık, orta nokta, eğim, doğru denklemi) ek olarak doğruların kesişimi ve aralarındaki açı, bir doğru parçasını belirli oranda bölen nokta, koordinatları verilen üçgenin alanı ve simetri sorularını kapsar.

## Temel formüller (tekrar)

> [!FORMÜL]
> - Uzaklık: $|AB| = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$
> - Orta nokta: $\left(\dfrac{x_1 + x_2}{2}, \dfrac{y_1 + y_2}{2}\right)$; ağırlık merkezi: köşe koordinatlarının ortalaması
> - Eğim: $m = \dfrac{y_2 - y_1}{x_2 - x_1} = \tan\alpha$; $ax + by + c = 0$ doğrusunun eğimi $-\dfrac{a}{b}$
> - Doğru denklemi: $y - y_1 = m(x - x_1)$
> - Paralel: $m_1 = m_2$; dik: $m_1 m_2 = -1$
> - Noktanın doğruya uzaklığı: $\dfrac{|ax_0 + by_0 + c|}{\sqrt{a^2 + b^2}}$

## Bölme oranı

> [!FORMÜL]
> $A(x_1, y_1)$ ve $B(x_2, y_2)$ arasındaki $P$ noktası için $\dfrac{|AP|}{|PB|} = \dfrac{m}{n}$ ise:
> $$P = \left(\frac{n x_1 + m x_2}{m + n}, \frac{n y_1 + m y_2}{m + n}\right)$$

## Üçgenin alanı

> [!FORMÜL]
> Köşeleri $A(x_1, y_1)$, $B(x_2, y_2)$, $C(x_3, y_3)$ olan üçgenin alanı:
> $$A = \frac{1}{2}\left|x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2)\right|$$
> Sonuç sıfır çıkarsa üç nokta **doğrusaldır**.

## İki doğru arasındaki açı ve kesişim

> [!FORMÜL]
> - Eğimleri $m_1$ ve $m_2$ olan iki doğru arasındaki dar açı: $\tan\theta = \left|\dfrac{m_1 - m_2}{1 + m_1 m_2}\right|$
> - Kesişim noktası, iki doğru denkleminin **ortak çözümüdür**.

## Simetri

> [!KURAL]
> - $(x, y)$'nin $x$ eksenine göre simetriği $(x, -y)$; $y$ eksenine göre $(-x, y)$; orijine göre $(-x, -y)$.
> - $y = x$ doğrusuna göre $(y, x)$; $y = -x$ doğrusuna göre $(-y, -x)$.
> - $x = a$ doğrusuna göre $(2a - x, y)$; $y = b$ doğrusuna göre $(x, 2b - y)$.
> - Bir noktanın herhangi bir doğruya göre simetriği: noktadan doğruya dik inilir; ayak noktası, nokta ile simetriğinin **orta noktasıdır**.

~~~grafik
f(x) = 2x - 1
g(x) = -x + 5
x: -1..6
y: -2..7
nokta: 2, 3 K
~~~

Grafikteki $y = 2x - 1$ ve $y = -x + 5$ doğruları $K(2, 3)$ noktasında kesişir.

> [!DİKKAT]
> - Bölme formülünde $m$ ve $n$'nin yerleri çaprazdır: $A$'nın koordinatı $n$ ile, $B$'ninki $m$ ile çarpılır.
> - Alan formülünde mutlak değeri unutma.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> $A(0, 0)$, $B(4, 0)$, $C(1, 3)$ köşeli üçgenin alanı kaçtır?

> [!ÇÖZÜM]
> $\dfrac{1}{2}|0 + 4(3 - 0) + 1(0 - 0)| = 6$. (Taban 4, yükseklik 3 ile de 6.)

> [!ÖRNEK] Örnek 2
> $A(1, 2)$ ve $B(7, 8)$ noktaları için $|AP| : |PB| = 1 : 2$ olacak şekilde $[AB]$ üzerindeki $P$ noktası nedir?

> [!ÇÖZÜM]
> $P = \left(\dfrac{2 \cdot 1 + 1 \cdot 7}{3}, \dfrac{2 \cdot 2 + 1 \cdot 8}{3}\right) = (3, 4)$.

> [!ÖRNEK] Örnek 3
> Eğimleri 2 ve $\dfrac{1}{3}$ olan iki doğru arasındaki dar açı kaç derecedir?

> [!ÇÖZÜM]
> $\tan\theta = \left|\dfrac{2 - \frac{1}{3}}{1 + \frac{2}{3}}\right| = \dfrac{5/3}{5/3} = 1 \Rightarrow \theta = 45°$.

> [!ÖRNEK] Örnek 4
> $y = 2x - 1$ ve $y = -x + 5$ doğrularının kesişim noktası nedir?

> [!ÇÖZÜM]
> $2x - 1 = -x + 5 \Rightarrow x = 2$, $y = 3$: $(2, 3)$.

> [!ÖRNEK] Örnek 5
> $P(5, 3)$ noktasının $x = 2$ doğrusuna ve $y = x$ doğrusuna göre simetriklerini bulunuz.

> [!ÇÖZÜM]
> $x = 2$'ye göre $(4 - 5, 3) = (-1, 3)$; $y = x$'e göre $(3, 5)$.

## Özet

> [!ÖZET]
> - Uzaklık, orta nokta, eğim, doğru denklemi; paralel $m_1 = m_2$, dik $m_1m_2 = -1$.
> - Bölme: $P = \frac{nA + mB}{m + n}$.
> - Alan: $\frac{1}{2}|x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2)|$; sıfırsa doğrusal.
> - Açı: $\tan\theta = |\frac{m_1 - m_2}{1 + m_1m_2}|$; simetride orta nokta ilkesi.
`,

  "ayt-geometri/donusum-geometrisi": String.raw`
Dönüşüm geometrisi, şekillerin koordinat düzleminde öteleme, yansıma ve dönme ile yer değiştirmesini inceler. Bu dönüşümler şeklin boyutlarını ve açılarını değiştirmez (izometri). AYT'de bir noktanın ya da doğrunun dönüşüm altındaki görüntüsü sorulur.

## Öteleme

> [!FORMÜL]
> $(x, y)$ noktasının $(a, b)$ vektörü kadar ötelenmesi: $(x, y) \to (x + a, y + b)$.
> Bir fonksiyonun grafiği $a$ birim sağa, $b$ birim yukarı ötelenirse $y = f(x)$, $y = f(x - a) + b$ olur.

## Yansıma (simetri)

| Yansıma ekseni / merkezi | $(x, y)$'nin görüntüsü |
|---|---|
| $x$ ekseni | $(x, -y)$ |
| $y$ ekseni | $(-x, y)$ |
| Orijin | $(-x, -y)$ |
| $y = x$ doğrusu | $(y, x)$ |
| $y = -x$ doğrusu | $(-y, -x)$ |
| $x = a$ doğrusu | $(2a - x, y)$ |
| $y = b$ doğrusu | $(x, 2b - y)$ |
| $(a, b)$ noktası | $(2a - x, 2b - y)$ |

> [!İPUCU]
> Bir **doğrunun** yansımasını bulmak için denklemde $x$ ve $y$ yerine görüntü kurallarının tersini yaz. Örneğin $x$ eksenine göre yansımada $y$ yerine $-y$ yazılır: $y = 2x + 1 \to -y = 2x + 1 \Rightarrow y = -2x - 1$.

## Dönme

> [!FORMÜL]
> Orijin etrafında **pozitif yönde** (saat yönünün tersine):
> - $90°$: $(x, y) \to (-y, x)$
> - $180°$: $(x, y) \to (-x, -y)$ (orijine göre yansımayla aynı)
> - $270°$: $(x, y) \to (y, -x)$
> - Genel $\theta$ açısı: $(x, y) \to (x\cos\theta - y\sin\theta,\ x\sin\theta + y\cos\theta)$
> Negatif yönde (saat yönünde) $90°$ dönme, pozitif yönde $270°$ dönmeye eşittir.

> [!KURAL]
> $(a, b)$ noktası etrafında dönme: önce şekli $(-a, -b)$ kadar öteleyerek merkezi orijine taşı, orijin etrafında döndür, sonra $(a, b)$ kadar geri ötele.

## Dönüşümlerin özellikleri

- Öteleme, yansıma ve dönme **uzunlukları, açıları ve alanları korur** (eş şekiller oluşur).
- Yansıma şeklin **yönünü** (saat yönü sıralamasını) ters çevirir; öteleme ve dönme yönü korur.
- Art arda iki paralel doğruya göre yansıma bir ötelemeye, kesişen iki doğruya göre yansıma bir dönmeye eşittir.

> [!DİKKAT]
> - $90°$ pozitif dönmede $(x, y) \to (-y, x)$; işaret ve sıra sık karıştırılır, bir örnekle kontrol et: $(1, 0) \to (0, 1)$.
> - $x = a$ doğrusuna göre yansımada yalnız $x$ değişir.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> $(3, -2)$ noktası $(-1, 4)$ vektörü kadar ötelenirse görüntüsü nedir?

> [!ÇÖZÜM]
> $(3 - 1, -2 + 4) = (2, 2)$.

> [!ÖRNEK] Örnek 2
> $(2, 5)$ noktasının $y = x$ doğrusuna, orijine ve $x = 1$ doğrusuna göre görüntülerini bulunuz.

> [!ÇÖZÜM]
> $(5, 2)$; $(-2, -5)$; $(2 \cdot 1 - 2, 5) = (0, 5)$.

> [!ÖRNEK] Örnek 3
> $(3, 1)$ noktası orijin etrafında pozitif yönde $90°$ döndürülürse görüntüsü nedir?

> [!ÇÖZÜM]
> $(-y, x) = (-1, 3)$.

> [!ÖRNEK] Örnek 4
> $y = x^2$ parabolü 2 birim sağa ve 3 birim yukarı ötelenirse yeni denklem nedir?

> [!ÇÖZÜM]
> $y = (x - 2)^2 + 3$.

> [!ÖRNEK] Örnek 5
> $y = 2x + 1$ doğrusunun $y$ eksenine göre yansımasının denklemi nedir?

> [!ÇÖZÜM]
> $x$ yerine $-x$: $y = -2x + 1$.

## Özet

> [!ÖZET]
> - Öteleme $(x + a, y + b)$.
> - Yansıma: $x$ ekseni $(x, -y)$, $y$ ekseni $(-x, y)$, orijin $(-x, -y)$, $y = x$ $(y, x)$, $x = a$ $(2a - x, y)$.
> - Dönme (pozitif): 90° $(-y, x)$, 180° $(-x, -y)$, 270° $(y, -x)$.
> - İzometriler uzunluk, açı ve alanı korur.
`,

  "ayt-geometri/cemberin-analitigi": String.raw`
Çemberin analitiği, çemberi koordinat düzleminde denklemlerle inceler. Merkezi ve yarıçapı verilen çemberin denklemi, genel denklemden merkez ve yarıçap bulma, noktanın, doğrunun ve iki çemberin birbirine göre konumu ile teğet denklemi AYT'de sorulur.

## Çember denklemi

> [!FORMÜL]
> - **Standart (merkezil) denklem:** Merkezi $M(a, b)$, yarıçapı $r$ olan çember: $(x - a)^2 + (y - b)^2 = r^2$
> - Merkezi orijinde olan çember: $x^2 + y^2 = r^2$
> - **Genel denklem:** $x^2 + y^2 + Dx + Ey + F = 0$ ⇒ merkez $\left(-\dfrac{D}{2}, -\dfrac{E}{2}\right)$, yarıçap $r = \dfrac{\sqrt{D^2 + E^2 - 4F}}{2}$
> - Genel denklemin çember belirtmesi için $x^2$ ve $y^2$'nin katsayıları **eşit** olmalı, $xy$ terimi bulunmamalı ve $D^2 + E^2 - 4F > 0$ olmalıdır.

~~~grafik
y = 2 + sqrt(9 - (x - 1)^2) [-2..4]
y = 2 - sqrt(9 - (x - 1)^2) [-2..4]
x: -3..5
y: -2..6
nokta: 1, 2 M
~~~

Grafikteki çemberin merkezi $M(1, 2)$, yarıçapı 3'tür: $(x - 1)^2 + (y - 2)^2 = 9$.

> [!İPUCU] Eksenlere teğet çemberler
> - $x$ eksenine teğet: $r = |b|$.
> - $y$ eksenine teğet: $r = |a|$.
> - İki eksene de teğet: $|a| = |b| = r$.

## Noktanın çembere göre konumu

$P(x_0, y_0)$ için $|PM|$ ile $r$ karşılaştırılır (ya da $(x_0 - a)^2 + (y_0 - b)^2$ ile $r^2$):
- $|PM| < r$: içte; $|PM| = r$: üzerinde; $|PM| > r$: dışta.

## Doğrunun çembere göre konumu

> [!KURAL]
> Merkezin doğruya uzaklığı $d$ olsun:
> - $d < r$: doğru çemberi **iki noktada keser**.
> - $d = r$: doğru çembere **teğettir**.
> - $d > r$: doğru çemberi **kesmez**.
> Aynı sonuç, doğru ve çember denklemlerinin ortak çözümünden elde edilen ikinci dereceden denklemin diskriminantıyla da bulunur.

## Teğet denklemi

> [!FORMÜL]
> $x^2 + y^2 = r^2$ çemberine üzerindeki $(x_0, y_0)$ noktasından çizilen teğet: $x_0 x + y_0 y = r^2$.
> Genel durumda teğet, değme noktasında yarıçapa **diktir**: teğetin eğimi, merkez ile değme noktasını birleştiren doğrunun eğiminin negatif tersidir.

## İki çemberin konumu

Merkezler arası uzaklık $d$, yarıçaplar $R \geq r$:

| Durum | Koşul |
|---|---|
| Ayrık (dışta) | $d > R + r$ |
| Dıştan teğet | $d = R + r$ |
| İki noktada kesişen | $R - r < d < R + r$ |
| İçten teğet | $d = R - r$ |
| İç içe | $d < R - r$ |

> [!DİKKAT]
> - Standart denklemde merkezin koordinatları **işaret değiştirerek** okunur: $(x + 2)^2$ ⇒ $a = -2$.
> - Genel denklemde $x^2$ ve $y^2$ katsayıları 1 değilse önce bütün denklemi o katsayıya böl.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> $x^2 + y^2 - 4x + 6y - 3 = 0$ çemberinin merkezi ve yarıçapı nedir?

> [!ÇÖZÜM]
> Merkez $(2, -3)$; $r = \dfrac{\sqrt{16 + 36 + 12}}{2} = \dfrac{8}{2} = 4$.
> Kontrol: $(x - 2)^2 + (y + 3)^2 = 3 + 4 + 9 = 16$ ✓.

> [!ÖRNEK] Örnek 2
> $(x - 1)^2 + (y - 2)^2 = 25$ çemberi ile $3x + 4y - 36 = 0$ doğrusunun birbirine göre konumu nedir?

> [!ÇÖZÜM]
> $d = \dfrac{|3 + 8 - 36|}{5} = 5 = r$: doğru çembere **teğettir**.

> [!ÖRNEK] Örnek 3
> $x^2 + y^2 = 25$ çemberine $(3, 4)$ noktasından çizilen teğetin denklemi nedir?

> [!ÇÖZÜM]
> $3x + 4y = 25$.

> [!ÖRNEK] Örnek 4
> Merkezi $(0, 0)$ yarıçapı 3 olan çember ile merkezi $(5, 0)$ yarıçapı 2 olan çemberin konumu nedir?

> [!ÇÖZÜM]
> $d = 5 = 3 + 2$: **dıştan teğet**.

> [!ÖRNEK] Örnek 5
> Merkezi $(-3, 4)$ olan ve $x$ eksenine teğet olan çemberin denklemi nedir?

> [!ÇÖZÜM]
> $r = |4| = 4$: $(x + 3)^2 + (y - 4)^2 = 16$.

## Özet

> [!ÖZET]
> - $(x - a)^2 + (y - b)^2 = r^2$; genel denklemde merkez $(-D/2, -E/2)$, $r = \frac{\sqrt{D^2 + E^2 - 4F}}{2}$.
> - Doğru-çember: merkezin doğruya uzaklığı $d$ ile $r$'yi karşılaştır.
> - $x^2 + y^2 = r^2$'ye $(x_0, y_0)$'dan teğet: $x_0x + y_0y = r^2$.
> - İki çember: $d$ ile $R + r$ ve $R - r$ karşılaştırılır.
`,

  "ayt-geometri/kati-cisimler": String.raw`
AYT'de katı cisimler; TYT'deki prizma, silindir, piramit, koni ve küre formüllerine ek olarak kesik koni ve piramit, düzgün dörtyüzlü, benzer cisimlerde hacim oranı, dönel cisimler ve cisimlerin iç içe yerleştirilmesi soruları ile ölçülür.

## Temel formüller (tekrar)

| Cisim | Hacim | Yüzey alanı |
|---|---|---|
| Dikdörtgenler prizması | $abc$ | $2(ab + bc + ac)$ |
| Küp | $a^3$ | $6a^2$ |
| Silindir | $\pi r^2 h$ | $2\pi r(r + h)$ |
| Piramit | $\dfrac{1}{3} \cdot \text{taban} \cdot h$ | taban + yan yüzler |
| Koni | $\dfrac{1}{3}\pi r^2 h$ | $\pi r\ell + \pi r^2$ ($\ell = \sqrt{r^2 + h^2}$) |
| Küre | $\dfrac{4}{3}\pi r^3$ | $4\pi r^2$ |

## Kesik koni ve kesik piramit

> [!FORMÜL]
> - **Kesik koni:** $V = \dfrac{\pi h}{3}(R^2 + Rr + r^2)$
> - **Kesik piramit:** $V = \dfrac{h}{3}\left(A_1 + \sqrt{A_1 A_2} + A_2\right)$ ($A_1$, $A_2$ taban alanları)
> Kesik cisimler, büyük cisimden küçük benzer cismin çıkarılmasıyla da hesaplanabilir.

## Düzgün dörtyüzlü

Bütün yüzleri eşkenar üçgen olan piramit. Kenarı $a$ ise:
- Yüksekliği $h = \dfrac{a\sqrt{6}}{3}$, hacmi $V = \dfrac{a^3\sqrt{2}}{12}$, yüzey alanı $a^2\sqrt{3}$.

## Benzer cisimler

> [!KURAL]
> Benzerlik oranı $k$ olan iki cisimde: uzunluklar oranı $k$, alanlar oranı $k^2$, **hacimler oranı $k^3$**.
> Bir koni ya da piramit tabanına paralel bir düzlemle kesilirse tepedeki küçük parça büyük cisme benzerdir. Yüksekliğin yarısında kesilirse küçük koninin hacmi büyüğünün $\dfrac{1}{8}$'idir.

## Dönel cisimler

> [!KURAL]
> Düzlemsel bir şeklin bir eksen etrafında $360°$ döndürülmesiyle oluşur:
> - Dikdörtgen bir kenarı etrafında → **silindir** (dönme ekseni yükseklik olur).
> - Dik üçgen bir dik kenarı etrafında → **koni**.
> - Yarım daire çapı etrafında → **küre**.
> - Yamuk dik kenarı etrafında → kesik koni.

## İç içe cisimler

| Durum | Bağıntı |
|---|---|
| Küpün içine teğet küre | $r = \dfrac{a}{2}$ |
| Küpün köşelerinden geçen (çevrel) küre | $r = \dfrac{a\sqrt{3}}{2}$ |
| Silindirin içine yerleşen en büyük küre (eşkenar silindir, $h = 2r$) | Küre yarıçapı silindirinkine eşit |
| Kürenin içine yerleşen küp | Küpün cisim köşegeni kürenin çapına eşit |

> [!DİKKAT]
> - Hacim oranı benzerlik oranının **küpüdür**; alan oranı karesidir.
> - Dönel cisimde hangi kenarın eksen olduğuna dikkat et: eksen olan kenar yükseklik, diğeri yarıçap olur.
> - Piramitte yan yüz yüksekliği (apotem) ile cismin yüksekliğini karıştırma.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> Taban yarıçapları 4 ve 2, yüksekliği 3 olan kesik koninin hacmi kaçtır?

> [!ÇÖZÜM]
> $V = \dfrac{3\pi}{3}(16 + 8 + 4) = 28\pi$.

> [!ÖRNEK] Örnek 2
> Kenarı 6 olan küpün içine teğet kürenin hacmi ve küpün çevrel küresinin yarıçapı nedir?

> [!ÇÖZÜM]
> İç teğet küre $r = 3$: $V = \dfrac{4}{3}\pi \cdot 27 = 36\pi$. Çevrel küre $r = 3\sqrt{3}$.

> [!ÖRNEK] Örnek 3
> Kenarları 3 ve 5 olan dikdörtgen, 5 birimlik kenarı etrafında döndürülürse oluşan cismin hacmi kaçtır?

> [!ÇÖZÜM]
> Silindir: $r = 3$, $h = 5$. $V = 45\pi$.

> [!ÖRNEK] Örnek 4
> Kenarı 6 olan düzgün dörtyüzlünün hacmi kaçtır?

> [!ÇÖZÜM]
> $V = \dfrac{216\sqrt{2}}{12} = 18\sqrt{2}$.

> [!ÖRNEK] Örnek 5
> Taban kenarı 6, yüksekliği 4 olan kare dik piramidin hacmi ve toplam yüzey alanı nedir?

> [!ÇÖZÜM]
> $V = \dfrac{1}{3} \cdot 36 \cdot 4 = 48$. Yan yüz yüksekliği $\sqrt{4^2 + 3^2} = 5$; yanal alan $4 \cdot \dfrac{6 \cdot 5}{2} = 60$; toplam $60 + 36 = 96$.

> [!ÖRNEK] Örnek 6
> Tepesi aşağıda olan koni biçimindeki bir kap, yüksekliğinin yarısına kadar suyla doludur. Suyun hacmi kabın hacminin kaçta kaçıdır?

> [!ÇÖZÜM]
> Su, benzerlik oranı $\dfrac{1}{2}$ olan küçük bir koni oluşturur: $\left(\dfrac{1}{2}\right)^3 = \dfrac{1}{8}$.

## Özet

> [!ÖZET]
> - Kesik koni $\frac{\pi h}{3}(R^2 + Rr + r^2)$; düzgün dörtyüzlü $\frac{a^3\sqrt{2}}{12}$.
> - Benzer cisimlerde hacim oranı $k^3$.
> - Dikdörtgen → silindir, dik üçgen → koni, yarım daire → küre.
> - Küpe iç teğet küre $a/2$, çevrel küre $\frac{a\sqrt{3}}{2}$.
`,
};
