// AYT Matematik konu anlatımları (2): Karmaşık Sayılar, Parabol, Trigonometri

export const aytMatematik2: Record<string, string> = {
  "ayt-matematik/karmasik-sayilar": String.raw`
Karmaşık sayılar, $x^2 = -1$ gibi gerçek sayılarda çözümü olmayan denklemleri çözebilmek için tanımlanmıştır. $i$'nin kuvvetleri, karmaşık sayılarla dört işlem, eşlenik, mutlak değer (modül) ve diskriminantı negatif olan ikinci dereceden denklemlerin kökleri AYT'de sorulur.

## Sanal birim

> [!TANIM]
> $i^2 = -1$ olmak üzere $i = \sqrt{-1}$'dir. $a, b \in \mathbb{R}$ için $z = a + bi$ biçimindeki sayılara **karmaşık sayı** denir.
> - $\text{Re}(z) = a$ (gerçek kısım), $\text{Im}(z) = b$ (sanal kısım).
> - İki karmaşık sayı, gerçek ve sanal kısımları ayrı ayrı eşitse eşittir.

## $i$'nin kuvvetleri

> [!KURAL]
> $i^1 = i$, $\quad i^2 = -1$, $\quad i^3 = -i$, $\quad i^4 = 1$ — ve döngü 4'te bir tekrarlanır.
> $i^n$ için $n$'nin 4'e bölümünden kalanı bul: $i^n = i^{\text{kalan}}$.
> Ardışık dört kuvvetin toplamı sıfırdır: $i^n + i^{n+1} + i^{n+2} + i^{n+3} = 0$.

## İşlemler

> [!FORMÜL]
> - Toplama: $(a + bi) + (c + di) = (a + c) + (b + d)i$
> - Çarpma: $(a + bi)(c + di) = (ac - bd) + (ad + bc)i$
> - **Eşlenik:** $\bar{z} = a - bi$; $\quad z \cdot \bar{z} = a^2 + b^2$
> - **Bölme:** Pay ve payda, paydanın eşleniğiyle çarpılır: $\dfrac{a + bi}{c + di} = \dfrac{(a + bi)(c - di)}{c^2 + d^2}$

## Mutlak değer (modül)

> [!FORMÜL]
> $$|z| = |a + bi| = \sqrt{a^2 + b^2}$$
> - $|z_1 \cdot z_2| = |z_1| \cdot |z_2|$, $\quad \left|\dfrac{z_1}{z_2}\right| = \dfrac{|z_1|}{|z_2|}$, $\quad |\bar{z}| = |z|$, $\quad z\bar{z} = |z|^2$
> - Karmaşık düzlemde $z = a + bi$, $(a, b)$ noktasıyla gösterilir; $|z|$ bu noktanın orijine uzaklığıdır.
> - $|z_1 - z_2|$, iki noktanın arasındaki uzaklıktır. $|z - z_0| = r$ eşitliğini sağlayan noktalar merkezi $z_0$, yarıçapı $r$ olan çemberdir.

## Karmaşık kökler

> [!KURAL]
> Gerçek katsayılı $ax^2 + bx + c = 0$ denkleminde $\Delta < 0$ ise kökler **birbirinin eşleniği** olan iki karmaşık sayıdır:
> $$x_{1,2} = \frac{-b \pm i\sqrt{-\Delta}}{2a}$$
> Gerçek katsayılı bir polinomun bir kökü $a + bi$ ise $a - bi$ de köküdür.

> [!DİKKAT]
> - $\sqrt{-4} \cdot \sqrt{-9} = 2i \cdot 3i = -6$'dır; $\sqrt{36} = 6$ değildir. Negatif sayıların kökünü çarpmadan önce $i$ cinsinden yaz.
> - $|a + bi|$ hesaplanırken $b$'nin karesi alınır, $(bi)^2$ değil.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> $i^{2025}$ ve $i^{10} + i^{11} + i^{12} + i^{13}$ ifadelerinin değeri nedir?

> [!ÇÖZÜM]
> $2025 = 4 \cdot 506 + 1 \Rightarrow i^{2025} = i$. Ardışık dört kuvvetin toplamı $0$.

> [!ÖRNEK] Örnek 2
> $(2 + 3i)(1 - i)$ çarpımını bulunuz.

> [!ÇÖZÜM]
> $2 - 2i + 3i - 3i^2 = 2 + i + 3 = 5 + i$.

> [!ÖRNEK] Örnek 3
> $\dfrac{3 + 4i}{1 + 2i}$ bölümünü $a + bi$ biçiminde yazınız.

> [!ÇÖZÜM]
> $\dfrac{(3 + 4i)(1 - 2i)}{1 + 4} = \dfrac{3 - 6i + 4i + 8}{5} = \dfrac{11 - 2i}{5} = \dfrac{11}{5} - \dfrac{2}{5}i$.

> [!ÖRNEK] Örnek 4
> $z + 2\bar{z} = 6 - i$ eşitliğini sağlayan $z$ karmaşık sayısını ve $|z|$'yi bulunuz.

> [!ÇÖZÜM]
> $z = a + bi$: $a + bi + 2a - 2bi = 3a - bi = 6 - i \Rightarrow a = 2$, $b = 1$. $z = 2 + i$, $|z| = \sqrt{5}$.

> [!ÖRNEK] Örnek 5
> $x^2 - 2x + 5 = 0$ denkleminin köklerini bulunuz.

> [!ÇÖZÜM]
> $\Delta = 4 - 20 = -16$. $x = \dfrac{2 \pm 4i}{2} = 1 \pm 2i$. Kökler eşleniktir; toplamları 2, çarpımları $1 + 4 = 5$ ✓.

## Özet

> [!ÖZET]
> - $i^2 = -1$; $i^n$ için üssün 4'e bölümünden kalan.
> - Bölmede paydanın eşleniğiyle genişlet.
> - $|a + bi| = \sqrt{a^2 + b^2}$, $z\bar{z} = |z|^2$.
> - $\Delta < 0$ ise kökler eşlenik karmaşık sayılar.
`,

  "ayt-matematik/parabol": String.raw`
Parabol, $f(x) = ax^2 + bx + c$ ikinci dereceden fonksiyonunun grafiğidir. Tepe noktası, simetri ekseni, eksenleri kestiği noktalar, grafikten denklem yazma, doğru ile parabolün birbirine göre durumu ve en büyük-en küçük değer problemleri AYT'de her yıl sorulur.

## Temel özellikler

> [!FORMÜL]
> $f(x) = ax^2 + bx + c$ için:
> - **Tepe noktası** $T(r, k)$: $\quad r = -\dfrac{b}{2a}$, $\quad k = f(r) = -\dfrac{\Delta}{4a}$
> - **Simetri ekseni:** $x = r$
> - $y$ eksenini kestiği nokta: $(0, c)$
> - $x$ eksenini kestiği noktalar: $f(x) = 0$ denkleminin kökleri

> [!KURAL]
> - $a > 0$ ise kollar **yukarı**, tepe noktası en küçük değer (minimum).
> - $a < 0$ ise kollar **aşağı**, tepe noktası en büyük değer (maksimum).
> - $|a|$ büyüdükçe parabolün kolları daralır.
> - $\Delta > 0$: $x$ eksenini iki noktada keser; $\Delta = 0$: eksene teğet; $\Delta < 0$: ekseni kesmez.

~~~grafik
y = x^2 - 4x + 3
x: -1..5
y: -2..6
nokta: 2, -1 T
nokta: 1, 0
nokta: 3, 0
nokta: 0, 3
dikey: 2
~~~

$y = x^2 - 4x + 3$ parabolünün tepe noktası $T(2, -1)$, simetri ekseni $x = 2$, kökleri 1 ve 3, $y$ eksenini kestiği nokta $(0, 3)$'tür.

## Grafikten denklem yazma

> [!FORMÜL]
> - Kökler ($x_1$, $x_2$) ve bir nokta biliniyorsa: $y = a(x - x_1)(x - x_2)$
> - Tepe noktası ($r$, $k$) ve bir nokta biliniyorsa: $y = a(x - r)^2 + k$
> - Üç nokta biliniyorsa: $y = ax^2 + bx + c$'de yerine koyup denklem sistemi çöz.

## Doğru ile parabolün durumu

> [!KURAL]
> $y = mx + n$ doğrusu ile $y = ax^2 + bx + c$ parabolünü ortak çöz: $ax^2 + (b - m)x + (c - n) = 0$. Bu denklemin diskriminantı:
> - $\Delta > 0$: iki noktada **keser**
> - $\Delta = 0$: **teğettir**
> - $\Delta < 0$: **kesişmez**

## En büyük – en küçük değer problemleri

Bir büyüklüğü tek değişkenli ikinci dereceden fonksiyon olarak yaz; en büyük ya da en küçük değer tepe noktasında oluşur. Tanım aralığı sınırlıysa uç noktaları da kontrol et.

> [!DİKKAT]
> - Tepe noktasının apsisi $-\dfrac{b}{2a}$; işareti unutma.
> - Kapalı bir aralıkta en büyük/en küçük değer sorulduğunda tepe noktası aralığın dışında kalabilir; o zaman uç noktalardaki değerlere bak.
> - $a$'nın işareti grafiğin yönünü, $c$ $y$-kesenini, $b$ ise ($a$ ile birlikte) tepenin hangi tarafta olduğunu belirler.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> Tepe noktası $(1, 2)$ olan ve $(0, 5)$ noktasından geçen parabolün denklemi nedir?

> [!ÇÖZÜM]
> $y = a(x - 1)^2 + 2$; $5 = a + 2 \Rightarrow a = 3$. $y = 3x^2 - 6x + 5$.

> [!ÖRNEK] Örnek 2
> $x$ eksenini $-1$ ve $3$'te kesen, $y$ eksenini $(0, -6)$'da kesen parabolün denklemi nedir?

> [!ÇÖZÜM]
> $y = a(x + 1)(x - 3)$; $-6 = a \cdot 1 \cdot (-3) \Rightarrow a = 2$. $y = 2x^2 - 4x - 6$.

> [!ÖRNEK] Örnek 3
> $y = x^2 + 1$ parabolü ile $y = 2x + m$ doğrusu teğet ise $m$ kaçtır?

> [!ÇÖZÜM]
> $x^2 - 2x + 1 - m = 0$; $\Delta = 4 - 4(1 - m) = 4m = 0 \Rightarrow m = 0$. Teğet nokta $(1, 2)$.

> [!ÖRNEK] Örnek 4
> $f(x) = -x^2 + 6x - 5$ fonksiyonunun en büyük değeri kaçtır?

> [!ÇÖZÜM]
> $r = 3$, $f(3) = -9 + 18 - 5 = 4$.

> [!ÖRNEK] Örnek 5
> Çevresi 40 m olan dikdörtgen biçimindeki bir bahçenin alanı en fazla kaç m² olabilir?

> [!ÇÖZÜM]
> Kenarlar $x$ ve $20 - x$: $A(x) = x(20 - x) = -x^2 + 20x$. Tepe $x = 10$, $A = 100$ m² (kare).

> [!ÖRNEK] Örnek 6
> $f(x) = x^2 - 4x + 3$ fonksiyonunun $[3, 5]$ aralığındaki en küçük ve en büyük değerleri nedir?

> [!ÇÖZÜM]
> Tepe $x = 2$ aralığın dışında; fonksiyon bu aralıkta artandır. En küçük $f(3) = 0$, en büyük $f(5) = 8$.

## Özet

> [!ÖZET]
> - Tepe $\left(-\frac{b}{2a}, f(-\frac{b}{2a})\right)$; $a > 0$ minimum, $a < 0$ maksimum.
> - Kökler biliniyorsa $a(x - x_1)(x - x_2)$, tepe biliniyorsa $a(x - r)^2 + k$.
> - Doğru-parabol: ortak denklemin $\Delta$'sı > 0 keser, = 0 teğet, < 0 kesişmez.
> - Sınırlı aralıkta uç noktaları da kontrol et.
`,

  "ayt-matematik/trigonometri": String.raw`
Trigonometri; açı ölçü birimleri, birim çember, trigonometrik oranların işaretleri ve indirgeme, toplam-fark ve iki kat açı formülleri, trigonometrik denklemler, sinüs-kosinüs teoremleri, grafikler ve ters trigonometrik fonksiyonları kapsar. AYT Matematik'te 3-4 soru gelir; ayrıca limit ve türev sorularında da sık kullanılır.

## Açı ölçü birimleri

> [!FORMÜL]
> $$\pi \text{ radyan} = 180^\circ \qquad \frac{D}{180} = \frac{R}{\pi}$$
> **Esas ölçü:** Açının $[0^\circ, 360^\circ)$ aralığındaki karşılığı. $1230^\circ = 3 \cdot 360^\circ + 150^\circ$ ⇒ esas ölçü $150^\circ$. Negatif açılara 360'ın katları eklenir.

## Birim çember ve işaretler

Birim çember üzerindeki $P(\cos\theta, \sin\theta)$ noktasında $\tan\theta = \dfrac{\sin\theta}{\cos\theta}$, $\cot\theta = \dfrac{\cos\theta}{\sin\theta}$.

| Bölge | Açı aralığı | Pozitif olanlar |
|---|---|---|
| I | $0^\circ$–$90^\circ$ | Hepsi |
| II | $90^\circ$–$180^\circ$ | $\sin$ |
| III | $180^\circ$–$270^\circ$ | $\tan$, $\cot$ |
| IV | $270^\circ$–$360^\circ$ | $\cos$ |

## Özel açılar

| | $0^\circ$ | $30^\circ$ | $45^\circ$ | $60^\circ$ | $90^\circ$ |
|---|---|---|---|---|---|
| $\sin$ | $0$ | $\frac{1}{2}$ | $\frac{\sqrt{2}}{2}$ | $\frac{\sqrt{3}}{2}$ | $1$ |
| $\cos$ | $1$ | $\frac{\sqrt{3}}{2}$ | $\frac{\sqrt{2}}{2}$ | $\frac{1}{2}$ | $0$ |
| $\tan$ | $0$ | $\frac{\sqrt{3}}{3}$ | $1$ | $\sqrt{3}$ | tanımsız |

## İndirgeme

> [!KURAL]
> - $180^\circ \pm \theta$ ve $360^\circ - \theta$: fonksiyon **aynı kalır**, işaret açının bölgesine göre konur.
> - $90^\circ \pm \theta$ ve $270^\circ \pm \theta$: fonksiyon **dönüşür** ($\sin \leftrightarrow \cos$, $\tan \leftrightarrow \cot$), işaret bölgeye göre konur.
> - $\sin(-\theta) = -\sin\theta$, $\cos(-\theta) = \cos\theta$, $\tan(-\theta) = -\tan\theta$.
> Örnek: $\sin 150^\circ = \sin(180^\circ - 30^\circ) = \sin 30^\circ = \frac{1}{2}$; $\cos 120^\circ = -\cos 60^\circ = -\frac{1}{2}$; $\tan 225^\circ = \tan 45^\circ = 1$.

## Temel özdeşlikler ve formüller

> [!FORMÜL]
> - $\sin^2 x + \cos^2 x = 1$, $\quad 1 + \tan^2 x = \dfrac{1}{\cos^2 x}$, $\quad \tan x \cdot \cot x = 1$
> - $\sin(a \pm b) = \sin a \cos b \pm \cos a \sin b$
> - $\cos(a \pm b) = \cos a \cos b \mp \sin a \sin b$
> - $\tan(a \pm b) = \dfrac{\tan a \pm \tan b}{1 \mp \tan a \tan b}$
> - $\sin 2a = 2 \sin a \cos a$
> - $\cos 2a = \cos^2 a - \sin^2 a = 2\cos^2 a - 1 = 1 - 2\sin^2 a$
> - $\tan 2a = \dfrac{2\tan a}{1 - \tan^2 a}$

## Trigonometrik denklemler

> [!KURAL] ($k \in \mathbb{Z}$)
> - $\sin x = \sin\alpha \Rightarrow x = \alpha + 2k\pi$ veya $x = \pi - \alpha + 2k\pi$
> - $\cos x = \cos\alpha \Rightarrow x = \pm\alpha + 2k\pi$
> - $\tan x = \tan\alpha \Rightarrow x = \alpha + k\pi$
> Soruda verilen aralıktaki kökleri $k$'ya değer vererek bul.

## Sinüs ve kosinüs teoremleri

> [!FORMÜL]
> - **Sinüs teoremi:** $\dfrac{a}{\sin A} = \dfrac{b}{\sin B} = \dfrac{c}{\sin C} = 2R$ ($R$: çevrel çemberin yarıçapı)
> - **Kosinüs teoremi:** $a^2 = b^2 + c^2 - 2bc\cos A$
> - Alan: $A = \dfrac{1}{2} bc \sin A$

## Grafikler ve periyot

> [!KURAL]
> - $y = a\sin(bx + c) + d$ ve $y = a\cos(bx + c) + d$: periyot $\dfrac{2\pi}{|b|}$, en büyük değer $d + |a|$, en küçük $d - |a|$.
> - $y = \tan(bx + c)$ ve $y = \cot(bx + c)$: periyot $\dfrac{\pi}{|b|}$.
> - $\sin^n$ ve $\cos^n$ için $n$ çiftse periyot yarıya iner.

~~~grafik
f(x) = sin(x)
g(x) = cos(x)
x: 0..6.3
y: -1.5..1.5
~~~

Grafikte $\sin x$ ve $\cos x$ fonksiyonları $[0, 2\pi]$ aralığında gösterilmiştir. Kosinüs grafiği, sinüs grafiğinin $\frac{\pi}{2}$ birim sola ötelenmişidir.

## Ters trigonometrik fonksiyonlar

| Fonksiyon | Tanım kümesi | Değer kümesi |
|---|---|---|
| $\arcsin x$ | $[-1, 1]$ | $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ |
| $\arccos x$ | $[-1, 1]$ | $[0, \pi]$ |
| $\arctan x$ | $\mathbb{R}$ | $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ |

> [!DİKKAT]
> - Radyan ve derece karıştırılmamalı; $\sin 30$ yazıldığında birim belirtilmemişse soruya göre değerlendir.
> - İkinci bölgede yalnız sinüs pozitiftir: $\cos 120^\circ < 0$.
> - $\arcsin\left(\sin\frac{5\pi}{6}\right) = \frac{\pi}{6}$'dır, $\frac{5\pi}{6}$ değil (değer kümesine dikkat).

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> $\sin 75^\circ$ değerini bulunuz.

> [!ÇÖZÜM]
> $\sin(45^\circ + 30^\circ) = \dfrac{\sqrt{2}}{2} \cdot \dfrac{\sqrt{3}}{2} + \dfrac{\sqrt{2}}{2} \cdot \dfrac{1}{2} = \dfrac{\sqrt{6} + \sqrt{2}}{4}$.

> [!ÖRNEK] Örnek 2
> $x$ dar açı ve $\sin x = \dfrac{3}{5}$ ise $\sin 2x$ ve $\cos 2x$ kaçtır?

> [!ÇÖZÜM]
> $\cos x = \dfrac{4}{5}$. $\sin 2x = 2 \cdot \dfrac{3}{5} \cdot \dfrac{4}{5} = \dfrac{24}{25}$; $\cos 2x = 1 - 2 \cdot \dfrac{9}{25} = \dfrac{7}{25}$.

> [!ÖRNEK] Örnek 3
> $2\sin x - 1 = 0$ denkleminin $[0, 2\pi)$ aralığındaki köklerini bulunuz.

> [!ÇÖZÜM]
> $\sin x = \dfrac{1}{2} \Rightarrow x = \dfrac{\pi}{6}$ veya $x = \pi - \dfrac{\pi}{6} = \dfrac{5\pi}{6}$.

> [!ÖRNEK] Örnek 4
> Bir $ABC$ üçgeninde $b = 3$, $c = 5$ ve $A = 120^\circ$ ise $a$ kaçtır?

> [!ÇÖZÜM]
> $a^2 = 9 + 25 - 2 \cdot 3 \cdot 5 \cdot \left(-\dfrac{1}{2}\right) = 34 + 15 = 49 \Rightarrow a = 7$.

> [!ÖRNEK] Örnek 5
> $f(x) = 3\sin(2x - 1) + 2$ fonksiyonunun periyodu, en büyük ve en küçük değeri nedir?

> [!ÇÖZÜM]
> Periyot $\dfrac{2\pi}{2} = \pi$; en büyük $2 + 3 = 5$, en küçük $2 - 3 = -1$.

## Özet

> [!ÖZET]
> - $\pi$ rad $= 180°$; esas ölçü için 360'ın katlarını at.
> - Bölgeler: I hepsi, II sin, III tan-cot, IV cos pozitif.
> - $180°$, $360°$ indirgemede fonksiyon aynı; $90°$, $270°$'de dönüşür.
> - $\sin 2a = 2\sin a\cos a$, $\cos 2a = 1 - 2\sin^2 a$.
> - Periyot: sin-cos $\frac{2\pi}{|b|}$, tan-cot $\frac{\pi}{|b|}$; $a^2 = b^2 + c^2 - 2bc\cos A$.
`,
};
