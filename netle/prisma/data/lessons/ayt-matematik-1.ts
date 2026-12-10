// AYT Matematik konu anlatımları (1): Fonksiyonlar, Polinomlar,
// İkinci Dereceden Denklemler ve Eşitsizlikler

export const aytMatematik1: Record<string, string> = {
  "ayt-matematik/fonksiyonlar": String.raw`
AYT'de fonksiyonlar; en geniş tanım kümesi, birebir-örten fonksiyonlar, bileşke ve ters fonksiyon, grafik dönüşümleri (öteleme, yansıma), tek-çift fonksiyonlar ve parçalı fonksiyonlar üzerinden sorulur. Limit, türev ve integral konularının hepsi fonksiyon kavramına dayandığı için bu konu AYT Matematik'in temelidir.

## En geniş tanım kümesi

> [!KURAL]
> Bir ifade tanımlı olsun diye:
> - **Payda** sıfır olamaz: $\dfrac{1}{x - 5}$ için $x \neq 5$.
> - **Çift dereceli kökün** içi negatif olamaz: $\sqrt{x - 2}$ için $x \geq 2$.
> - **Logaritmanın** içi pozitif olmalı: $\log(x + 1)$ için $x > -1$.
> - Tek dereceli kök ($\sqrt[3]{\ }$) ve polinomlar her gerçek sayıda tanımlıdır.
> Birden fazla koşul varsa çözüm kümelerinin **kesişimi** alınır.

## Birebir, örten, ters fonksiyon

> [!TANIM]
> - **Birebir:** $x_1 \neq x_2 \Rightarrow f(x_1) \neq f(x_2)$. Grafiği her yatay doğruyu en fazla bir noktada keser.
> - **Örten:** Görüntü kümesi değer kümesine eşittir.
> - $f$ birebir ve örten ise **tersi** vardır: $f(a) = b \Leftrightarrow f^{-1}(b) = a$.
> - $f$ ile $f^{-1}$'in grafikleri $y = x$ doğrusuna göre simetriktir.

> [!FORMÜL]
> - $f(x) = ax + b \Rightarrow f^{-1}(x) = \dfrac{x - b}{a}$
> - $f(x) = \dfrac{ax + b}{cx + d} \Rightarrow f^{-1}(x) = \dfrac{-dx + b}{cx - a}$
> - $(f \circ g)^{-1} = g^{-1} \circ f^{-1}$, $\quad (f^{-1})^{-1} = f$

## Bileşke fonksiyon

$(f \circ g)(x) = f(g(x))$: içteki fonksiyon önce uygulanır. Bileşke genelde değişmeli değildir ama birleşmelidir. $f \circ g$ ve $f$ bilinip $g$ sorulursa denklem kurulur; $f \circ g$ ve $g$ bilinip $f$ sorulursa $g(x) = t$ dönüşümü yapılır.

## Grafik dönüşümleri

| Dönüşüm | Grafiğe etkisi |
|---|---|
| $y = f(x) + k$ | $k$ birim **yukarı** ($k < 0$ ise aşağı) |
| $y = f(x - a)$ | $a$ birim **sağa** ($a < 0$ ise sola) |
| $y = -f(x)$ | $x$ eksenine göre yansıma |
| $y = f(-x)$ | $y$ eksenine göre yansıma |
| $y = k \cdot f(x)$ | Dikey yönde $k$ kat uzama |
| $y = f(kx)$ | Yatay yönde $\frac{1}{k}$ kat sıkışma |
| $y = \lvert f(x) \rvert$ | $x$ ekseninin altındaki kısım yukarı yansır |
| $y = f(\lvert x \rvert)$ | Sağdaki kısım korunur, $y$ eksenine göre sola yansıtılır |

~~~grafik
f(x) = x^2
g(x) = (x - 2)^2 + 1
x: -3..5
y: -1..9
nokta: 0, 0
nokta: 2, 1 T
~~~

$g(x) = (x - 2)^2 + 1$, $f(x) = x^2$ grafiğinin 2 birim sağa ve 1 birim yukarı ötelenmesidir; tepe noktası $(0, 0)$'dan $(2, 1)$'e taşınır.

~~~grafik
y = abs(x^2 - 4)
x: -4..4
y: -1..8
~~~

$y = |x^2 - 4|$ grafiğinde $x^2 - 4$ parabolünün $x$ ekseni altında kalan $(-2, 2)$ aralığındaki parçası yukarı yansımıştır.

## Tek ve çift fonksiyonlar

> [!KURAL]
> - **Çift fonksiyon:** $f(-x) = f(x)$; grafiği $y$ eksenine göre simetrik. ($x^2$, $\cos x$, $|x|$)
> - **Tek fonksiyon:** $f(-x) = -f(x)$; grafiği orijine göre simetrik. ($x^3$, $\sin x$, $\tan x$)
> - Tek × tek = çift, çift × çift = çift, tek × çift = tek.
> - Polinomda yalnız çift kuvvetler varsa çift, yalnız tek kuvvetler varsa tek fonksiyondur (sabit terim çift kuvvet sayılır).

## Parçalı fonksiyonlar

Farklı aralıklarda farklı kurallarla tanımlanır. Değer hesaplarken önce $x$'in **hangi aralıkta** olduğuna bak. Mutlak değerli ve işaret içeren fonksiyonlar parçalı yazılarak incelenir: $|x - 1| = \begin{cases} x - 1, & x \geq 1 \\ 1 - x, & x < 1 \end{cases}$

> [!DİKKAT]
> - Tanım kümesi sorularında koşulların **kesişimini** al; birleşimini değil.
> - $f(x - a)$ grafiği **sağa** kayar (işaretin tersine); en sık yapılan hata budur.
> - $f^{-1}(x) \neq \dfrac{1}{f(x)}$.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> $f(x) = \dfrac{\sqrt{x - 2}}{x - 5}$ fonksiyonunun en geniş tanım kümesini bulunuz.

> [!ÇÖZÜM]
> $x - 2 \geq 0 \Rightarrow x \geq 2$ ve $x \neq 5$. Tanım kümesi $[2, \infty) \setminus \{5\}$.

> [!ÖRNEK] Örnek 2
> $f(x) = \dfrac{3x - 1}{x + 2}$ olduğuna göre $f^{-1}(x)$ nedir?

> [!ÇÖZÜM]
> $a = 3$, $b = -1$, $c = 1$, $d = 2$: $f^{-1}(x) = \dfrac{-2x - 1}{x - 3}$.
> Kontrol: $f(0) = -\dfrac{1}{2}$, $f^{-1}\left(-\dfrac{1}{2}\right) = \dfrac{1 - 1}{-3{,}5} = 0$ ✓.

> [!ÖRNEK] Örnek 3
> $f(x) = 2x + 3$ ve $(f \circ g)(x) = 6x - 1$ ise $g(x)$ nedir?

> [!ÇÖZÜM]
> $2g(x) + 3 = 6x - 1 \Rightarrow g(x) = 3x - 2$.

> [!ÖRNEK] Örnek 4
> $f(x) = \begin{cases} 2x + 1, & x < 1 \\ x^2, & x \geq 1 \end{cases}$ ise $f(0) + f(2)$ ve $f(f(0))$ kaçtır?

> [!ÇÖZÜM]
> $f(0) = 1$, $f(2) = 4$; toplam 5. $f(f(0)) = f(1) = 1^2 = 1$.

> [!ÖRNEK] Örnek 5
> $f(x) = x^3 - x$, $g(x) = x^4 + x^2$, $h(x) = x^2 + x$ fonksiyonlarının tek ya da çift olup olmadığını belirleyiniz.

> [!ÇÖZÜM]
> $f$ tek (yalnız tek kuvvetler), $g$ çift, $h$ ne tek ne çifttir: $h(-x) = x^2 - x$.

## Özet

> [!ÖZET]
> - Tanım kümesi: payda ≠ 0, çift kök içi ≥ 0, log içi > 0; kesişim al.
> - $f(x - a) + k$: $a$ sağa, $k$ yukarı; $-f(x)$ ve $f(-x)$ yansımalar.
> - Çift: $y$ eksenine simetrik; tek: orijine simetrik.
> - $\frac{ax + b}{cx + d}$'nin tersi $\frac{-dx + b}{cx - a}$.
`,

  "ayt-matematik/polinomlar": String.raw`
AYT'de polinomlar; derece ve katsayılar, polinom bölmesi ve kalan teoremi, çarpanlara ayırma ve kökler ile kökler-katsayılar arasındaki ilişki (üçüncü dereceden polinomlar dahil) üzerinden sorulur. Kalan teoremi ve Vieta bağıntıları uzun işlemleri birkaç satıra indirir.

## Temel kavramlar

> [!TANIM]
> $P(x) = a_n x^n + \cdots + a_1 x + a_0$ ($a_n \neq 0$, $n \in \mathbb{N}$): $n$. dereceden polinom.
> - Sabit terim $P(0)$, katsayılar toplamı $P(1)$.
> - Çift dereceli terimlerin katsayıları toplamı $\dfrac{P(1) + P(-1)}{2}$, tek dereceliler $\dfrac{P(1) - P(-1)}{2}$.

## Bölme ve kalan teoremi

> [!FORMÜL]
> $P(x) = B(x) \cdot Q(x) + K(x)$, $\quad \text{der}K < \text{der}B$
> - $x - a$ ile bölümden kalan: $P(a)$
> - $ax + b$ ile bölümden kalan: $P\!\left(-\dfrac{b}{a}\right)$
> - İkinci dereceden bölende kalan $K(x) = mx + n$ biçimindedir; bölenin köklerinde $P$'nin değerleri kullanılarak $m$ ve $n$ bulunur.

## Çarpanlara ayırma ve kökler

> [!KURAL]
> - $P(a) = 0 \Leftrightarrow (x - a)$, $P(x)$'in çarpanıdır.
> - Tam sayı katsayılı polinomun **rasyonel kökleri** $\dfrac{p}{q}$ biçimindedir: $p$ sabit terimin, $q$ baş katsayının bölenidir. Tam sayı köklerini sabit terimin bölenleri arasında ara.
> - Kökleri $x_1, \ldots, x_n$ olan polinom: $P(x) = a(x - x_1)(x - x_2)\cdots(x - x_n)$.
> - **Tek katlı kökte** grafik $x$ eksenini **keser**, **çift katlı kökte** eksene **teğet** olur.

~~~grafik
y = (x + 1)(x - 2)^2
x: -2..4
y: -5..6
nokta: -1, 0
nokta: 2, 0
~~~

$P(x) = (x + 1)(x - 2)^2$ grafiği tek katlı kök $-1$'de ekseni keser, çift katlı kök $2$'de eksene teğettir.

## Kökler ile katsayılar arasındaki ilişki

> [!FORMÜL]
> $ax^3 + bx^2 + cx + d = 0$ denkleminin kökleri $x_1, x_2, x_3$ ise:
> $$x_1 + x_2 + x_3 = -\frac{b}{a} \qquad x_1x_2 + x_1x_3 + x_2x_3 = \frac{c}{a} \qquad x_1x_2x_3 = -\frac{d}{a}$$
> İkinci dereceden denklemde: $x_1 + x_2 = -\dfrac{b}{a}$, $x_1x_2 = \dfrac{c}{a}$.

> [!DİKKAT]
> - Üçüncü dereceden denklemde kökler çarpımı $-\dfrac{d}{a}$'dır (ikinci derecedeki $\dfrac{c}{a}$ ile karıştırma; işaretler sırayla $-, +, -$).
> - Kalan sorularında bölenin derecesinden **bir küçük** dereceli kalan yaz.
> - $P(x)$'in $(x - 1)^2$ ile tam bölünmesi demek $x = 1$'in **çift katlı** kök olmasıdır.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> $P(x) = x^3 - 6x^2 + 11x - 6$ polinomunun köklerini bulunuz.

> [!ÇÖZÜM]
> $P(1) = 1 - 6 + 11 - 6 = 0$: $x - 1$ çarpan. Bölüm $x^2 - 5x + 6 = (x - 2)(x - 3)$. Kökler 1, 2, 3.
> Kontrol (Vieta): toplam $6 = -\frac{-6}{1}$ ✓, çarpım $6 = -\frac{-6}{1}$ ✓.

> [!ÖRNEK] Örnek 2
> $P(x)$'in $x - 1$ ile bölümünden kalan 3, $x + 2$ ile bölümünden kalan 6'dır. $P(x)$'in $x^2 + x - 2$ ile bölümünden kalan nedir?

> [!ÇÖZÜM]
> $x^2 + x - 2 = (x - 1)(x + 2)$. Kalan $K(x) = ax + b$:
> $P(1) = a + b = 3$, $P(-2) = -2a + b = 6$ ⇒ $3a = -3$, $a = -1$, $b = 4$. Kalan $-x + 4$.

> [!ÖRNEK] Örnek 3
> $P(x) = x^3 + ax + 2$ polinomunun bir çarpanı $x - 1$ ise $a$ kaçtır? Polinomu çarpanlarına ayırınız.

> [!ÇÖZÜM]
> $P(1) = 1 + a + 2 = 0 \Rightarrow a = -3$. $x^3 - 3x + 2 = (x - 1)^2(x + 2)$.
> Kontrol: $(x^2 - 2x + 1)(x + 2) = x^3 - 3x + 2$ ✓. $x = 1$ çift katlı köktür.

> [!ÖRNEK] Örnek 4
> $2x^3 - 4x^2 + 6x - 8 = 0$ denkleminin kökleri $x_1, x_2, x_3$ ise $x_1 + x_2 + x_3$, $x_1x_2 + x_1x_3 + x_2x_3$ ve $x_1x_2x_3$ kaçtır?

> [!ÇÖZÜM]
> $-\dfrac{-4}{2} = 2$; $\dfrac{6}{2} = 3$; $-\dfrac{-8}{2} = 4$.

> [!ÖRNEK] Örnek 5
> Örnek 4'teki kökler için $\dfrac{1}{x_1} + \dfrac{1}{x_2} + \dfrac{1}{x_3}$ kaçtır?

> [!ÇÖZÜM]
> $\dfrac{x_1x_2 + x_1x_3 + x_2x_3}{x_1x_2x_3} = \dfrac{3}{4}$.

## Özet

> [!ÖZET]
> - $x - a$ ile bölümden kalan $P(a)$; ikinci dereceden bölende kalan $mx + n$.
> - $P(a) = 0 \Leftrightarrow (x - a)$ çarpan; tam sayı kökler sabit terimin bölenlerinde.
> - Tek katlı kökte grafik keser, çift katlıda teğet.
> - Üçüncü derece Vieta: $-\frac{b}{a}$, $\frac{c}{a}$, $-\frac{d}{a}$.
`,

  "ayt-matematik/ikinci-dereceden-denklemler-ve-esitsizlikler": String.raw`
Bu konu ikinci dereceden denklemlerin köklerini ve kökler-katsayılar ilişkisini, ikinci dereceden ve rasyonel eşitsizliklerin **işaret tablosu** ile çözümünü ve eşitsizlik sistemlerini kapsar. Parabol, türev ve tanım kümesi sorularının büyük kısmı işaret tablosuna dayanır.

## Denklemler (hızlı tekrar)

> [!FORMÜL]
> $ax^2 + bx + c = 0$ için $\Delta = b^2 - 4ac$, $\quad x_{1,2} = \dfrac{-b \pm \sqrt{\Delta}}{2a}$
> - $\Delta > 0$: iki farklı reel kök; $\Delta = 0$: çakışık kök; $\Delta < 0$: reel kök yok (eşlenik karmaşık kökler).
> - $x_1 + x_2 = -\dfrac{b}{a}$, $\quad x_1 x_2 = \dfrac{c}{a}$, $\quad |x_1 - x_2| = \dfrac{\sqrt{\Delta}}{|a|}$
> - Kökleri verilen denklem: $x^2 - (x_1 + x_2)x + x_1x_2 = 0$

## İşaret tablosu

> [!KURAL]
> 1. Her çarpanın (pay ve paydadaki) köklerini bul, sayı doğrusuna sırala.
> 2. En sağdaki aralığın işareti, **en yüksek dereceli terimlerin katsayılarının çarpımının** işaretidir.
> 3. Sağdan sola giderken **tek katlı** köklerde işaret değişir, **çift katlı** köklerde değişmez.
> 4. Paydanın kökleri çözüm kümesine **asla** dahil edilmez; $\geq$ ya da $\leq$ varsa payın kökleri dahil edilir.

> [!İPUCU] $ax^2 + bx + c$'nin işareti
> - $\Delta > 0$ ise kökler arasında $a$'nın **ters**, kökler dışında $a$'nın **aynı** işareti.
> - $\Delta < 0$ ise her $x$ için $a$ ile aynı işaret. Bu nedenle "**her $x$ için $ax^2 + bx + c > 0$**" ⇔ $a > 0$ ve $\Delta < 0$.

## Eşitsizlik sistemleri

Her eşitsizliği ayrı çöz; çözüm kümelerinin **kesişimini** al. Sayı doğrusunda ortak bölgeyi işaretlemek hatayı önler.

> [!DİKKAT]
> - Eşitsizliğin iki tarafını bilinmeyen içeren bir ifadeyle **çarpma ya da bölme**; işaretini bilmediğin için yön değişip değişmeyeceğini bilemezsin. Her şeyi bir tarafa topla, işaret tablosu kur.
> - $(x - 2)^2 \geq 0$ her zaman doğrudur; $(x - 2)^2 > 0$ ise $x \neq 2$ demektir.
> - Paydayı sıfır yapan değer, eşitsizlik "$\geq$" olsa bile alınmaz.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> $x^2 - x - 6 < 0$ eşitsizliğini çözünüz.

> [!ÇÖZÜM]
> $(x - 3)(x + 2) < 0$. Kökler $-2$ ve $3$; $a > 0$ olduğundan kökler arasında negatif. Çözüm $(-2, 3)$.
> ~~~sayidogrusu
> (-2, 3)
> ~~~

> [!ÖRNEK] Örnek 2
> $\dfrac{(x - 1)(x + 3)}{x - 2} \geq 0$ eşitsizliğini çözünüz.

> [!ÇÖZÜM]
> Kökler $-3$, $1$ (pay) ve $2$ (payda). En sağda işaret $+$; her kök tek katlı, işaret her kökte değişir:
>
> | Aralık | $x < -3$ | $-3 < x < 1$ | $1 < x < 2$ | $x > 2$ |
> |---|---|---|---|---|
> | İşaret | $-$ | $+$ | $-$ | $+$ |
>
> Çözüm: $[-3, 1] \cup (2, \infty)$. ($2$ paydanın kökü olduğu için açık uç.)
> ~~~sayidogrusu
> [-3, 1]
> (2, ∞)
> ~~~

> [!ÖRNEK] Örnek 3
> $x^2 + 2mx + m + 2 > 0$ eşitsizliği her $x$ gerçek sayısı için sağlanıyorsa $m$ hangi aralıktadır?

> [!ÇÖZÜM]
> $a = 1 > 0$, $\Delta < 0$ olmalı: $4m^2 - 4(m + 2) < 0 \Rightarrow m^2 - m - 2 < 0 \Rightarrow (m - 2)(m + 1) < 0$. $-1 < m < 2$.

> [!ÖRNEK] Örnek 4
> $\begin{cases} x^2 - 4 \leq 0 \\ x - 1 > 0 \end{cases}$ sisteminin çözüm kümesi nedir?

> [!ÇÖZÜM]
> Birincisi $[-2, 2]$, ikincisi $(1, \infty)$. Kesişim $(1, 2]$.

> [!ÖRNEK] Örnek 5
> $(x - 2)^2(x + 1) < 0$ eşitsizliğini çözünüz.

> [!ÇÖZÜM]
> $x = 2$ çift katlı kök: işaret değişmez. En sağda $+$; $(-1, 2)$'de de $+$; $x < -1$'de $-$. $x = 2$'de ifade sıfırdır, dahil değil. Çözüm $(-\infty, -1)$.

> [!ÖRNEK] Örnek 6
> $x^2 - 7x + 3 = 0$ denkleminin kökleri $x_1, x_2$ ise $x_1^2 + x_2^2$ kaçtır?

> [!ÇÖZÜM]
> $(x_1 + x_2)^2 - 2x_1x_2 = 49 - 6 = 43$.

## Özet

> [!ÖZET]
> - İşaret tablosu: en sağ işaret baş katsayılardan; tek katlı kökte değişir, çift katlıda değişmez.
> - Paydanın kökü hiçbir zaman çözüme girmez.
> - Her $x$ için $ax^2 + bx + c > 0$ ⇔ $a > 0$, $\Delta < 0$.
> - Sistemlerde kesişim alınır.
`,
};
