// AYT Matematik konu anlatımları (4): Limit ve Süreklilik, Türev, İntegral

export const aytMatematik4: Record<string, string> = {
  "ayt-matematik/limit-ve-sureklilik": String.raw`
Limit, bir fonksiyonun $x$ bir değere yaklaşırken hangi değere yaklaştığını inceler; türev ve integralin temelidir. AYT'de grafikten limit okuma, belirsizlik durumları (0/0 ve ∞/∞), trigonometrik limitler, parçalı fonksiyonlarda limit ve süreklilik her yıl sorulur.

## Limit kavramı

> [!TANIM]
> - **Soldan limit** $\lim\limits_{x \to a^-} f(x)$: $x$, $a$'ya küçük değerlerden yaklaşırken $f(x)$'in yaklaştığı değer.
> - **Sağdan limit** $\lim\limits_{x \to a^+} f(x)$: $x$, $a$'ya büyük değerlerden yaklaşırken.
> - Sağdan ve soldan limitler **eşitse** limit vardır ve bu ortak değere eşittir.
> - Limitin var olması için $f(a)$'nın tanımlı olması **gerekmez**; $f(a)$'nın değeri limiti etkilemez.

~~~grafik
f(x) = x + 1 [-2..1]
g(x) = 4 - x [1..4]
x: -2..4
y: -2..5
bos: 1, 2
bos: 1, 3
nokta: 1, 1
~~~

Grafikteki fonksiyonda $x \to 1^-$ iken değerler 2'ye, $x \to 1^+$ iken 3'e yaklaşır. Sağdan ve soldan limitler farklı olduğu için $\lim\limits_{x \to 1} f(x)$ **yoktur**; $f(1) = 1$ olması bunu değiştirmez.

## Limit özellikleri

> [!KURAL]
> Limitler varsa toplamın, farkın, çarpımın, bölümün (payda limiti sıfır değilse) ve kuvvetin limiti, limitlerin toplamı, farkı, çarpımı, bölümü ve kuvvetidir. Polinom, köklü (tanımlı olduğu yerde), trigonometrik ve üstel fonksiyonlarda **doğrudan yerine koyma** yapılabilir.

## 0/0 belirsizliği

> [!KURAL]
> Yerine koyunca $\dfrac{0}{0}$ çıkıyorsa:
> - **Çarpanlara ayır** ve sadeleştir: $\lim\limits_{x \to 2} \dfrac{x^2 - 4}{x - 2} = \lim\limits_{x \to 2} (x + 2) = 4$.
> - Köklü ifadelerde **eşlenikle** çarp.
> - (Türev bilgisiyle) **L'Hospital kuralı**: $\lim \dfrac{f}{g} = \lim \dfrac{f'}{g'}$.

~~~grafik
y = x + 2
x: -1..4
y: 0..6
bos: 2, 4
~~~

$f(x) = \dfrac{x^2 - 4}{x - 2}$ fonksiyonu $x = 2$'de tanımsızdır; grafiği $y = x + 2$ doğrusunun $(2, 4)$ noktası çıkarılmış hâlidir. Limit yine de 4'tür.

## Sonsuzda limit ve ∞/∞

> [!FORMÜL]
> Rasyonel fonksiyonlarda $x \to \pm\infty$ iken en yüksek dereceli terimler karşılaştırılır:
> - Pay derecesi < payda derecesi: limit **0**
> - Dereceler eşit: limit **baş katsayıların oranı**
> - Pay derecesi > payda derecesi: limit $\pm\infty$
> Ayrıca $\lim\limits_{x \to \infty} \dfrac{1}{x} = 0$.

## Trigonometrik limitler

> [!FORMÜL]
> $$\lim_{x \to 0} \frac{\sin x}{x} = 1 \qquad \lim_{x \to 0} \frac{\tan x}{x} = 1 \qquad \lim_{x \to 0} \frac{\sin ax}{bx} = \frac{a}{b}$$
> (Açılar radyan cinsindendir.)

## Süreklilik

> [!KURAL]
> $f$ fonksiyonu $x = a$'da süreklidir ⇔
> 1. $f(a)$ tanımlı,
> 2. $\lim\limits_{x \to a} f(x)$ var,
> 3. $\lim\limits_{x \to a} f(x) = f(a)$.
> Polinomlar her yerde süreklidir. Rasyonel fonksiyonlar paydayı sıfır yapan noktalarda süreksizdir. Parçalı fonksiyonlarda **kritik noktalardaki** sağ-sol limit ve fonksiyon değerine bakılır.

> [!DİKKAT]
> - $\dfrac{0}{0}$ bir sonuç değil, belirsizliktir; sadeleştirmeden sonuç yazma.
> - $\dfrac{k}{0}$ ($k \neq 0$) biçimi belirsizlik değildir; limit $\pm\infty$ olur ya da (sağ-sol farklıysa) yoktur.
> - Sinüs limitinde açının radyan olduğunu unutma.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> $\lim\limits_{x \to 3} \dfrac{x^2 - 9}{x - 3}$ değeri kaçtır?

> [!ÇÖZÜM]
> $\dfrac{(x - 3)(x + 3)}{x - 3} = x + 3 \to 6$.

> [!ÖRNEK] Örnek 2
> $\lim\limits_{x \to 0} \dfrac{\sqrt{x + 4} - 2}{x}$ değeri kaçtır?

> [!ÇÖZÜM]
> Eşlenikle çarp: $\dfrac{x + 4 - 4}{x(\sqrt{x + 4} + 2)} = \dfrac{1}{\sqrt{x + 4} + 2} \to \dfrac{1}{4}$.

> [!ÖRNEK] Örnek 3
> $\lim\limits_{x \to \infty} \dfrac{3x^2 + 1}{2x^2 - x}$ ve $\lim\limits_{x \to \infty} \dfrac{2x + 1}{x^2 + 3}$ değerleri kaçtır?

> [!ÇÖZÜM]
> Dereceler eşit: $\dfrac{3}{2}$. Pay derecesi küçük: $0$.

> [!ÖRNEK] Örnek 4
> $\lim\limits_{x \to 0} \dfrac{\sin 5x}{2x}$ değeri kaçtır?

> [!ÇÖZÜM]
> $\dfrac{5}{2}$.

> [!ÖRNEK] Örnek 5
> $f(x) = \begin{cases} x^2 + a, & x < 2 \\ 3x - 1, & x \geq 2 \end{cases}$ fonksiyonu her yerde sürekli ise $a$ kaçtır?

> [!ÇÖZÜM]
> Soldan limit $4 + a$, sağdan limit ve $f(2)$: $5$. $4 + a = 5 \Rightarrow a = 1$.

## Özet

> [!ÖZET]
> - Limit var ⇔ sağdan limit = soldan limit; $f(a)$ önemsiz.
> - 0/0: çarpanlara ayır, eşlenikle çarp ya da L'Hospital.
> - ∞/∞: dereceleri karşılaştır.
> - $\lim\limits_{x \to 0} \frac{\sin ax}{bx} = \frac{a}{b}$.
> - Süreklilik: tanımlı + limit var + eşit.
`,

  "ayt-matematik/turev": String.raw`
Türev, bir fonksiyonun anlık değişim hızıdır; geometrik olarak grafiğe çizilen teğetin eğimidir. AYT'de türev alma kuralları, zincir kuralı, teğet denklemi, artan-azalan fonksiyonlar, ekstremum noktaları, ikinci türev ve büküm, $f'$ grafiğinden yorum ve maksimum-minimum problemleri her yıl 5-6 soruyla temsil edilir.

## Türevin tanımı

> [!TANIM]
> $$f'(a) = \lim_{h \to 0} \frac{f(a + h) - f(a)}{h}$$
> $f'(a)$, $f$'nin grafiğine $x = a$ noktasında çizilen teğetin eğimidir. Bir fonksiyonun bir noktada türevli olması için orada **sürekli** olması gerekir; ancak sürekli her fonksiyon türevli değildir ($|x|$ fonksiyonu $x = 0$'da kırık nokta).

## Türev alma kuralları

> [!FORMÜL]
> - $(c)' = 0$, $\quad (x^n)' = n x^{n-1}$, $\quad (c \cdot f)' = c \cdot f'$, $\quad (f \pm g)' = f' \pm g'$
> - **Çarpım:** $(f \cdot g)' = f'g + fg'$
> - **Bölüm:** $\left(\dfrac{f}{g}\right)' = \dfrac{f'g - fg'}{g^2}$
> - **Zincir kuralı:** $\big(f(g(x))\big)' = f'(g(x)) \cdot g'(x)$; özel olarak $\big([u(x)]^n\big)' = n [u(x)]^{n-1} u'(x)$

| Fonksiyon | Türevi |
|---|---|
| $\sin x$ | $\cos x$ |
| $\cos x$ | $-\sin x$ |
| $\tan x$ | $1 + \tan^2 x = \dfrac{1}{\cos^2 x}$ |
| $e^x$ | $e^x$ |
| $a^x$ | $a^x \ln a$ |
| $\ln x$ | $\dfrac{1}{x}$ |
| $\log_a x$ | $\dfrac{1}{x \ln a}$ |

Zincir kuralıyla: $(\sin u)' = u' \cos u$, $(e^u)' = u' e^u$, $(\ln u)' = \dfrac{u'}{u}$.

## Teğet ve normal

> [!FORMÜL]
> $x = a$ noktasındaki teğet: $\quad y - f(a) = f'(a)(x - a)$
> Normal (teğete dik) doğrunun eğimi: $-\dfrac{1}{f'(a)}$

## Artan-azalan fonksiyonlar ve ekstremum

> [!KURAL]
> - Bir aralıkta $f'(x) > 0$ ise $f$ **artan**, $f'(x) < 0$ ise **azalan**dır.
> - $f'(a) = 0$ ve $f'$ bu noktada işaret değiştiriyorsa $a$'da **yerel ekstremum** vardır:
>   - $+$'dan $-$'ye: **yerel maksimum**
>   - $-$'den $+$'ya: **yerel minimum**
> - $f'(a) = 0$ olup işaret değişmiyorsa ekstremum yoktur ($f(x) = x^3$, $x = 0$).

## İkinci türev, konkavlık ve büküm

> [!KURAL]
> - $f''(x) > 0$ ise grafik **yukarı doğru bükük** (konveks, çukur yukarı); $f''(x) < 0$ ise **aşağı doğru bükük** (konkav).
> - $f''$'nin işaret değiştirdiği noktaya **büküm (dönüm) noktası** denir.
> - İkinci türev testi: $f'(a) = 0$ ve $f''(a) < 0$ ise yerel maksimum; $f''(a) > 0$ ise yerel minimum.

~~~grafik
f(x) = x^3 - 3x
f'(x) = 3x^2 - 3
x: -2.5..2.5
y: -4..6
nokta: -1, 2 maks
nokta: 1, -2 min
nokta: 0, 0 büküm
~~~

$f(x) = x^3 - 3x$ için $f'(x) = 3x^2 - 3 = 0 \Rightarrow x = \pm 1$. $f'$ grafiği $x = -1$'de $+$'dan $-$'ye geçer (yerel maksimum $f(-1) = 2$), $x = 1$'de $-$'den $+$'ya geçer (yerel minimum $f(1) = -2$). $f''(x) = 6x$ olduğundan $x = 0$ büküm noktasıdır.

## $f'$ grafiğinden yorum

> [!İPUCU]
> - $f'$ grafiğinin $x$ eksenini **kestiği** noktalar $f$'nin ekstremum noktalarıdır (teğet geçtiği noktalar değil).
> - $f'$ grafiği eksenin **üstündeyse** $f$ artan, **altındaysa** azalandır.
> - $f'$ grafiğinin **tepe ve çukur** noktaları ($f'' = 0$) $f$'nin büküm noktalarıdır.

## Fizikteki anlamı

Konum $x(t)$ ise hız $v(t) = x'(t)$, ivme $a(t) = v'(t) = x''(t)$'dir.

## Maksimum-minimum problemleri

1. En büyük/en küçük yapılacak büyüklüğü tek değişkenli bir fonksiyon olarak yaz.
2. Türevini sıfıra eşitle, kritik noktaları bul.
3. İşaret tablosu ya da ikinci türevle maksimum mu minimum mu olduğuna karar ver; tanım aralığının uçlarını da kontrol et.

> [!DİKKAT]
> - $f'(a) = 0$ olması tek başına ekstremum demek değildir; işaret değişimine bak.
> - Bölüm kuralında paydaki sıra önemlidir: $f'g - fg'$.
> - Zincir kuralında iç fonksiyonun türevini çarpmayı unutma.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> $f(x) = (x^2 + 1)(2x - 3)$ ise $f'(1)$ kaçtır?

> [!ÇÖZÜM]
> $f'(x) = 2x(2x - 3) + 2(x^2 + 1)$. $f'(1) = 2 \cdot (-1) + 2 \cdot 2 = 2$.

> [!ÖRNEK] Örnek 2
> $f(x) = \dfrac{2x + 1}{x - 1}$ fonksiyonunun türevini bulunuz.

> [!ÇÖZÜM]
> $f'(x) = \dfrac{2(x - 1) - (2x + 1)}{(x - 1)^2} = \dfrac{-3}{(x - 1)^2}$.

> [!ÖRNEK] Örnek 3
> $f(x) = (x^2 + 3)^5$, $g(x) = \sin 3x + e^{2x} + \ln(x^2 + 1)$ fonksiyonlarının türevlerini bulunuz.

> [!ÇÖZÜM]
> $f'(x) = 5(x^2 + 3)^4 \cdot 2x = 10x(x^2 + 3)^4$.
> $g'(x) = 3\cos 3x + 2e^{2x} + \dfrac{2x}{x^2 + 1}$.

> [!ÖRNEK] Örnek 4
> $f(x) = x^2 - 3x + 1$ eğrisine $x = 2$ apsisli noktasında çizilen teğetin denklemi nedir?

> [!ÇÖZÜM]
> $f(2) = -1$, $f'(x) = 2x - 3 \Rightarrow f'(2) = 1$. $y + 1 = x - 2 \Rightarrow y = x - 3$.

> [!ÖRNEK] Örnek 5
> Kenarı 12 cm olan kare biçimindeki bir kartonun köşelerinden kenarı $x$ cm olan kareler kesilip üstü açık bir kutu yapılıyor. Kutunun hacmi en fazla kaç cm³ olur?

> [!ÇÖZÜM]
> $V(x) = x(12 - 2x)^2$, $0 < x < 6$.
> $V'(x) = (12 - 2x)^2 - 4x(12 - 2x) = (12 - 2x)(12 - 6x) = 0 \Rightarrow x = 2$ (ya da $x = 6$, hacim sıfır).
> $V(2) = 2 \cdot 8^2 = 128$ cm³.

> [!ÖRNEK] Örnek 6
> Doğrusal bir yolda hareket eden cismin konumu $x(t) = t^3 - 6t^2 + 9t$ (metre) ise cisim hangi anlarda durur? $t = 2$ s'de ivmesi kaçtır?

> [!ÇÖZÜM]
> $v(t) = 3t^2 - 12t + 9 = 3(t - 1)(t - 3) = 0 \Rightarrow t = 1$ ve $t = 3$ s. $a(t) = 6t - 12 \Rightarrow a(2) = 0$.

## Özet

> [!ÖZET]
> - $(x^n)' = nx^{n-1}$; çarpım $f'g + fg'$, bölüm $\frac{f'g - fg'}{g^2}$, zincir $f'(g)g'$.
> - Teğet: $y - f(a) = f'(a)(x - a)$.
> - $f' > 0$ artan; $f'$ işaret değiştiriyorsa ekstremum.
> - $f'' > 0$ yukarı bükük; $f''$ işaret değiştirirse büküm.
> - Konumun türevi hız, hızın türevi ivme.
`,

  "ayt-matematik/integral": String.raw`
İntegral, türevin tersi olan işlemdir ve eğrilerin altındaki alanları hesaplamaya yarar. AYT'de temel integral kuralları, değişken değiştirme, kısmi integrasyon, belirli integral ve özellikleri, Riemann toplamı, eğri ile eksen arasındaki ve iki eğri arasındaki alan soruları çıkar.

## Belirsiz integral

> [!TANIM]
> $F'(x) = f(x)$ ise $\displaystyle\int f(x)\,dx = F(x) + C$. $C$ integral sabitidir.

> [!FORMÜL]
> | İntegral | Sonuç |
> |---|---|
> | $\displaystyle\int x^n\,dx$ ($n \neq -1$) | $\dfrac{x^{n+1}}{n + 1} + C$ |
> | $\displaystyle\int \frac{1}{x}\,dx$ | $\ln \lvert x \rvert + C$ |
> | $\displaystyle\int e^x\,dx$ | $e^x + C$ |
> | $\displaystyle\int a^x\,dx$ | $\dfrac{a^x}{\ln a} + C$ |
> | $\displaystyle\int \sin x\,dx$ | $-\cos x + C$ |
> | $\displaystyle\int \cos x\,dx$ | $\sin x + C$ |
> | $\displaystyle\int \frac{1}{\cos^2 x}\,dx$ | $\tan x + C$ |
> - $\displaystyle\int c \cdot f(x)\,dx = c\int f(x)\,dx$, $\quad \int (f \pm g)\,dx = \int f\,dx \pm \int g\,dx$
> - $\displaystyle\int f(ax + b)\,dx = \frac{1}{a}F(ax + b) + C$

## Değişken değiştirme

> [!KURAL]
> İntegrandın içinde bir fonksiyon ve onun türevi (ya da türevinin katı) varsa $u = g(x)$, $du = g'(x)\,dx$ dönüşümü yapılır.
> $$\int 2x(x^2 + 1)^4\,dx \xrightarrow{u = x^2 + 1} \int u^4\,du = \frac{(x^2 + 1)^5}{5} + C$$

## Kısmi integrasyon

> [!FORMÜL]
> $$\int u\,dv = u \cdot v - \int v\,du$$
> $u$ seçiminde öncelik sırası **LAPTÜ**: **L**ogaritma, **A**rk (ters trigonometrik), **P**olinom, **T**rigonometrik, **Ü**stel.

## Belirli integral

> [!FORMÜL]
> $$\int_a^b f(x)\,dx = F(b) - F(a)$$
> - $\displaystyle\int_a^a f(x)\,dx = 0$, $\quad \int_a^b f = -\int_b^a f$
> - $\displaystyle\int_a^b f + \int_b^c f = \int_a^c f$
> - Tek fonksiyon için $\displaystyle\int_{-a}^{a} f(x)\,dx = 0$; çift fonksiyon için $2\displaystyle\int_0^a f(x)\,dx$.

## Riemann toplamı

$[a, b]$ aralığı $n$ eşit parçaya bölünür ($\Delta x = \frac{b - a}{n}$); her parçada bir dikdörtgen çizilir ve alanlar toplanır: $\displaystyle\sum f(x_i)\,\Delta x$. Parça sayısı arttıkça toplam belirli integrale yaklaşır. Artan bir fonksiyonda sol uç noktalarla hesaplanan **alt toplam**, sağ uç noktalarla hesaplanan **üst toplam** verir.

## Alan hesabı

> [!KURAL]
> - $f(x) \geq 0$ ise $\displaystyle\int_a^b f(x)\,dx$, eğri ile $x$ ekseni arasındaki alandır.
> - Eğri $x$ ekseninin **altındaysa** integral negatif çıkar; alan için mutlak değeri alınır. Eksenin hem üstünde hem altında kalan parçalar ayrı ayrı hesaplanır.
> - İki eğri arasındaki alan: $\displaystyle\int_a^b \big(\text{üstteki} - \text{alttaki}\big)\,dx$; sınırlar genellikle eğrilerin kesişim noktalarıdır.

~~~grafik
y = x^2 - 4
x: -3..3
y: -5..5
alan: -2..2
~~~

$y = x^2 - 4$ eğrisi ile $x$ ekseni arasındaki taralı bölge eksenin altındadır: $\displaystyle\int_{-2}^{2}(x^2 - 4)\,dx = -\dfrac{32}{3}$; alan $\dfrac{32}{3}$ birimkaredir.

~~~grafik
f(x) = x
g(x) = x^2
x: -0.5..1.5
y: -0.5..1.5
alan: 0..1 arası
~~~

$y = x$ ile $y = x^2$ arasındaki bölgede $[0, 1]$ aralığında üstteki eğri $y = x$'tir: alan $\displaystyle\int_0^1 (x - x^2)\,dx = \dfrac{1}{2} - \dfrac{1}{3} = \dfrac{1}{6}$.

## Grafikten belirli integral

Grafiği doğru parçalarından oluşan fonksiyonlarda belirli integral, **geometrik şekillerin** (üçgen, dikdörtgen, yamuk) alanları toplanarak bulunur; $x$ ekseninin altındaki alanlar eksi işaretle alınır.

> [!DİKKAT]
> - Belirsiz integralde $+C$'yi unutma; belirli integralde $C$ sadeleşir.
> - $\int_a^b f(x)\,dx$ "işaretli alan"dır; alan sorulduğunda eksenin altındaki kısmı pozitife çevir.
> - $\int \frac{1}{x}\,dx = \ln|x| + C$; $x^{-1}$ için kuvvet kuralı kullanılmaz.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> $\displaystyle\int (3x^2 - 4x + 5)\,dx$ integralini hesaplayınız.

> [!ÇÖZÜM]
> $x^3 - 2x^2 + 5x + C$.

> [!ÖRNEK] Örnek 2
> $\displaystyle\int x e^x\,dx$ integralini hesaplayınız.

> [!ÇÖZÜM]
> LAPTÜ: $u = x$, $dv = e^x\,dx$ ⇒ $du = dx$, $v = e^x$. $x e^x - \displaystyle\int e^x\,dx = x e^x - e^x + C$.

> [!ÖRNEK] Örnek 3
> $\displaystyle\int_0^2 (x^2 + 1)\,dx$ kaçtır?

> [!ÇÖZÜM]
> $\left[\dfrac{x^3}{3} + x\right]_0^2 = \dfrac{8}{3} + 2 = \dfrac{14}{3}$.

> [!ÖRNEK] Örnek 4
> $\displaystyle\int \sin 2x\,dx$ ve $\displaystyle\int_1^e \frac{1}{x}\,dx$ değerlerini bulunuz.

> [!ÇÖZÜM]
> $-\dfrac{\cos 2x}{2} + C$; $\ln e - \ln 1 = 1$.

> [!ÖRNEK] Örnek 5
> $y = x^2 - 4$ eğrisi ile $x$ ekseni arasında kalan bölgenin alanı kaç birimkaredir?

> [!ÇÖZÜM]
> Kökler $\pm 2$; eğri bu aralıkta eksenin altında. $\displaystyle\int_{-2}^{2}(4 - x^2)\,dx = \left[4x - \dfrac{x^3}{3}\right]_{-2}^{2} = \left(8 - \dfrac{8}{3}\right) - \left(-8 + \dfrac{8}{3}\right) = \dfrac{32}{3}$.

> [!ÖRNEK] Örnek 6
> $f(x) = x$ fonksiyonu için $[0, 2]$ aralığını 4 eşit parçaya bölerek sağ uç noktalarla Riemann toplamını hesaplayınız. Gerçek değerle karşılaştırınız.

> [!ÇÖZÜM]
> $\Delta x = 0{,}5$; sağ uçlar 0,5; 1; 1,5; 2. Toplam $0{,}5(0{,}5 + 1 + 1{,}5 + 2) = 2{,}5$. Gerçek değer $\displaystyle\int_0^2 x\,dx = 2$; fonksiyon artan olduğundan sağ uçlarla üst toplam bulunur ve gerçek değerden büyüktür.

## Özet

> [!ÖZET]
> - $\int x^n dx = \frac{x^{n+1}}{n+1} + C$, $\int \frac{1}{x}dx = \ln|x| + C$.
> - İçteki fonksiyonun türevi varsa değişken değiştir; çarpımda kısmi integrasyon (LAPTÜ).
> - $\int_a^b f = F(b) - F(a)$; tek fonksiyonun simetrik aralıktaki integrali 0.
> - Alan: eksenin altındaki kısmı pozitif al; iki eğri arası $\int (\text{üst} - \text{alt})$.
`,
};
