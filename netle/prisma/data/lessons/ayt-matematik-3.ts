// AYT Matematik konu anlatımları (3): Üstel ve Logaritmik Fonksiyonlar, Diziler,
// Permütasyon-Kombinasyon-Olasılık

export const aytMatematik3: Record<string, string> = {
  "ayt-matematik/ustel-ve-logaritmik-fonksiyonlar": String.raw`
Üstel fonksiyon $f(x) = a^x$ ve onun tersi olan logaritma fonksiyonu $\log_a x$; nüfus artışı, faiz, radyoaktif bozunma ve deprem büyüklüğü gibi pek çok olayı modeller. AYT'de logaritmanın özellikleri, taban değiştirme, üstel ve logaritmik denklem-eşitsizlikler ile sıralama soruları her yıl çıkar.

## Üstel fonksiyon

> [!TANIM]
> $a > 0$ ve $a \neq 1$ olmak üzere $f: \mathbb{R} \to \mathbb{R}^+$, $f(x) = a^x$ üstel fonksiyondur.
> - Grafik her zaman $(0, 1)$ noktasından geçer; $x$ eksenini kesmez ($a^x > 0$).
> - $a > 1$ ise **artan**, $0 < a < 1$ ise **azalan**dır.
> - Birebir ve örten olduğu için tersi vardır: $\log_a x$.

## Logaritma

> [!TANIM]
> $$\log_a b = c \iff a^c = b \qquad (a > 0,\ a \neq 1,\ b > 0)$$
> - $\log_{10} x = \log x$ (bayağı logaritma), $\log_e x = \ln x$ (doğal logaritma, $e \approx 2{,}718$).
> - $\log_a 1 = 0$, $\quad \log_a a = 1$, $\quad a^{\log_a b} = b$

~~~grafik
f(x) = 2^x
g(x) = ln(x)/ln(2) [0.05..6]
y = x
x: -3..6
y: -3..6
nokta: 0, 1
nokta: 1, 0
~~~

$f(x) = 2^x$ ile tersi $g(x) = \log_2 x$ grafikleri $y = x$ doğrusuna göre simetriktir. Üstel fonksiyon $(0, 1)$'den, logaritma fonksiyonu $(1, 0)$'dan geçer.

## Logaritmanın özellikleri

> [!FORMÜL]
> - $\log_a (x \cdot y) = \log_a x + \log_a y$
> - $\log_a \dfrac{x}{y} = \log_a x - \log_a y$
> - $\log_a x^n = n \log_a x$
> - $\log_{a^m} b^n = \dfrac{n}{m} \log_a b$
> - **Taban değiştirme:** $\log_a b = \dfrac{\log_c b}{\log_c a}$
> - $\log_a b \cdot \log_b a = 1$, $\quad \log_a b \cdot \log_b c = \log_a c$

## Denklemler

> [!KURAL]
> - Üstel denklemlerde **tabanları eşitle**: $a^{f(x)} = a^{g(x)} \Rightarrow f(x) = g(x)$.
> - Tabanlar eşitlenemiyorsa iki tarafın logaritmasını al.
> - Logaritmik denklemlerde bulunan kökleri **tanım şartında** (taban $> 0$, $\neq 1$; içerik $> 0$) mutlaka kontrol et.

## Eşitsizlikler

> [!KURAL]
> - $a > 1$ ise $a^x$ ve $\log_a x$ artandır: eşitsizliğin **yönü korunur**.
> - $0 < a < 1$ ise azalandır: eşitsizliğin **yönü değişir**.
> - Logaritmik eşitsizlikte çözüm, tanım şartı ile **kesiştirilir**.

## Sıralama

Logaritmaları karşılaştırırken ortak tabana getir, tam sayılar arasına yerleştir ya da 1 ile kıyasla: $\log_2 3$, 1 ile 2 arasında; $\log_3 2$, 0 ile 1 arasındadır.

> [!DİKKAT]
> - $\log(x + y) \neq \log x + \log y$.
> - $\log_a x^2 = 2\log_a |x|$; $x$ negatif olabiliyorsa mutlak değeri unutma.
> - Tabanı 1'den küçük olan eşitsizliklerde yön değiştir; tanım şartını eklemeyi unutma.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> $\log_2 32$, $\log_3 \dfrac{1}{9}$ ve $\log 1000$ değerlerini bulunuz.

> [!ÇÖZÜM]
> $2^5 = 32 \Rightarrow 5$; $3^{-2} = \dfrac{1}{9} \Rightarrow -2$; $10^3 = 1000 \Rightarrow 3$.

> [!ÖRNEK] Örnek 2
> $\log 2 = a$ ise $\log 5$, $\log 8$ ve $\log 20$'yi $a$ cinsinden yazınız.

> [!ÇÖZÜM]
> $\log 5 = \log \dfrac{10}{2} = 1 - a$; $\log 8 = 3a$; $\log 20 = \log 2 + \log 10 = a + 1$.

> [!ÖRNEK] Örnek 3
> $2^{x + 1} = 8^{x - 1}$ denklemini çözünüz.

> [!ÇÖZÜM]
> $2^{x + 1} = 2^{3x - 3} \Rightarrow x + 1 = 3x - 3 \Rightarrow x = 2$.

> [!ÖRNEK] Örnek 4
> $\log_3(x - 1) + \log_3(x + 1) = 1$ denklemini çözünüz.

> [!ÇÖZÜM]
> $\log_3(x^2 - 1) = 1 \Rightarrow x^2 - 1 = 3 \Rightarrow x = \pm 2$. Tanım şartı $x > 1$: yalnız $x = 2$.

> [!ÖRNEK] Örnek 5
> $\log_{\frac{1}{2}}(x - 1) > -2$ eşitsizliğini çözünüz.

> [!ÇÖZÜM]
> Taban 1'den küçük, yön değişir: $x - 1 < \left(\dfrac{1}{2}\right)^{-2} = 4$. Tanım şartı $x - 1 > 0$. Çözüm $1 < x < 5$.

> [!ÖRNEK] Örnek 6
> $a = \log_2 3$, $b = \log_3 2$, $c = \log_4 2$ sayılarını sıralayınız.

> [!ÇÖZÜM]
> $c = \dfrac{1}{2}$. $b = \log_3 2$: $3^{1/2} \approx 1{,}73 < 2$ olduğundan $b > \dfrac{1}{2}$, ayrıca $b < 1$. $a > 1$. Sıralama $c < b < a$.

## Özet

> [!ÖZET]
> - $a^x$: $(0, 1)$'den geçer, $a > 1$ artan; tersi $\log_a x$, $(1, 0)$'dan geçer.
> - Çarpım → toplam, bölüm → fark, kuvvet → katsayı; taban değiştirme.
> - Denklemlerde tanım şartını kontrol et.
> - Taban 1'den küçükse eşitsizliğin yönü değişir.
`,

  "ayt-matematik/diziler": String.raw`
Dizi, pozitif tam sayılardan gerçek sayılara tanımlı bir fonksiyondur. AYT'de genel terim, aritmetik ve geometrik diziler, toplam sembolü ($\Sigma$) ve dizi problemleri sorulur. Aritmetik ve geometrik dizilerin "ortadaki terim" özellikleri birçok soruyu tek satırda çözdürür.

## Genel terim

> [!TANIM]
> $(a_n) = (a_1, a_2, a_3, \ldots)$; $a_n$ dizinin **genel terimidir**. Bir dizinin terimlerini bulmak için $n$ yerine 1, 2, 3… yazılır.
> Örnek: $a_n = 2n + 1 \Rightarrow (3, 5, 7, 9, \ldots)$.

## Aritmetik dizi

> [!FORMÜL]
> Ardışık terimler arasındaki fark sabittir: $a_{n+1} - a_n = d$ (ortak fark).
> - Genel terim: $a_n = a_1 + (n - 1)d$
> - İki terim arası: $a_m - a_k = (m - k)d$
> - Ortadaki terim: $a_n = \dfrac{a_{n-k} + a_{n+k}}{2}$
> - İlk $n$ terim toplamı: $S_n = \dfrac{n(a_1 + a_n)}{2} = \dfrac{n[2a_1 + (n - 1)d]}{2}$

## Geometrik dizi

> [!FORMÜL]
> Ardışık terimlerin oranı sabittir: $\dfrac{a_{n+1}}{a_n} = r$ (ortak çarpan).
> - Genel terim: $a_n = a_1 \cdot r^{n-1}$
> - Ortadaki terim: $a_n^2 = a_{n-k} \cdot a_{n+k}$
> - İlk $n$ terim toplamı: $S_n = a_1 \cdot \dfrac{r^n - 1}{r - 1}$ ($r \neq 1$)
> - **Sonsuz geometrik toplam** ($|r| < 1$): $S = \dfrac{a_1}{1 - r}$

## Toplam sembolü

> [!FORMÜL]
> - $\displaystyle\sum_{k=1}^{n} c = n \cdot c$
> - $\displaystyle\sum_{k=1}^{n} k = \frac{n(n + 1)}{2}$
> - $\displaystyle\sum_{k=1}^{n} k^2 = \frac{n(n + 1)(2n + 1)}{6}$
> - $\displaystyle\sum_{k=1}^{n} k^3 = \left[\frac{n(n + 1)}{2}\right]^2$
> - $\displaystyle\sum (a_k \pm b_k) = \sum a_k \pm \sum b_k$, $\quad \sum c \cdot a_k = c \sum a_k$

> [!DİKKAT]
> - Toplam sembolünde terim sayısı **üst sınır − alt sınır + 1**'dir.
> - $\sum a_k b_k \neq \sum a_k \cdot \sum b_k$.
> - Sonsuz geometrik toplam formülü yalnızca $|r| < 1$ iken geçerlidir.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> İlk terimi 3, ortak farkı 4 olan aritmetik dizinin 20. terimi ve ilk 20 teriminin toplamı kaçtır?

> [!ÇÖZÜM]
> $a_{20} = 3 + 19 \cdot 4 = 79$. $S_{20} = \dfrac{20(3 + 79)}{2} = 820$.

> [!ÖRNEK] Örnek 2
> Bir aritmetik dizide $a_3 = 7$ ve $a_7 = 19$ ise $a_{10}$ kaçtır?

> [!ÇÖZÜM]
> $4d = 12 \Rightarrow d = 3$, $a_1 = 1$. $a_{10} = 1 + 27 = 28$.

> [!ÖRNEK] Örnek 3
> İlk terimi 2, ortak çarpanı 3 olan geometrik dizinin 5. terimi ve ilk 5 teriminin toplamı kaçtır?

> [!ÇÖZÜM]
> $a_5 = 2 \cdot 3^4 = 162$. $S_5 = 2 \cdot \dfrac{3^5 - 1}{2} = 242$.

> [!ÖRNEK] Örnek 4
> $8 + 4 + 2 + 1 + \cdots$ sonsuz toplamının değeri kaçtır?

> [!ÇÖZÜM]
> $r = \dfrac{1}{2}$: $\dfrac{8}{1 - \frac{1}{2}} = 16$.

> [!ÖRNEK] Örnek 5
> $\displaystyle\sum_{k=1}^{10} (2k + 1)$ toplamını hesaplayınız.

> [!ÇÖZÜM]
> $2 \cdot \dfrac{10 \cdot 11}{2} + 10 = 110 + 10 = 120$.

> [!ÖRNEK] Örnek 6
> $x - 1$, $x + 3$, $3x + 1$ sayıları bu sırayla bir aritmetik dizinin ardışık terimleri ise $x$ kaçtır?

> [!ÇÖZÜM]
> Ortadaki terim uçların ortalaması: $2(x + 3) = (x - 1) + (3x + 1) \Rightarrow 2x + 6 = 4x \Rightarrow x = 3$. Terimler 2, 6, 10 ✓.

## Özet

> [!ÖZET]
> - Aritmetik: $a_n = a_1 + (n-1)d$, $S_n = \frac{n(a_1 + a_n)}{2}$, ortadaki terim ortalama.
> - Geometrik: $a_n = a_1 r^{n-1}$, $S_n = a_1\frac{r^n - 1}{r - 1}$, ortadaki terimin karesi uçların çarpımı.
> - Sonsuz geometrik toplam: $\frac{a_1}{1 - r}$, $|r| < 1$.
> - $\sum k = \frac{n(n+1)}{2}$, $\sum k^2 = \frac{n(n+1)(2n+1)}{6}$.
`,

  "ayt-matematik/permutasyon-kombinasyon-ve-olasilik": String.raw`
AYT'de sayma ve olasılık; sayma kuralları, permütasyon (tekrarlı ve dairesel dahil), kombinasyon, binom açılımı, koşullu olasılık ve bağımsız olaylar üzerinden sorulur. TYT'deki temel bilgilerin üzerine binom açılımı ve koşullu olasılık eklenir.

## Sayma kuralları (tekrar)

> [!KURAL]
> - "ve" → çarpma, "veya" (ayrık durumlar) → toplama.
> - Sıra önemli → permütasyon: $P(n, r) = \dfrac{n!}{(n - r)!}$
> - Sıra önemsiz → kombinasyon: $C(n, r) = \dbinom{n}{r} = \dfrac{n!}{r!(n - r)!}$
> - Tekrarlı permütasyon: $\dfrac{n!}{n_1! \, n_2! \cdots}$; dairesel permütasyon: $(n - 1)!$
> - "En az bir" sorularında: tüm durumlar − hiç olmayan durumlar.

## Binom açılımı

> [!FORMÜL]
> $$(x + y)^n = \sum_{r=0}^{n} \binom{n}{r} x^{n-r} y^r$$
> - Açılımda $n + 1$ terim vardır.
> - Baştan $(r + 1)$. terim: $T_{r+1} = \dbinom{n}{r} x^{n-r} y^r$
> - Katsayılar toplamı: değişkenlerin yerine 1 yazılır.
> - Sabit terim: $x$'in kuvvetinin sıfır olduğu terim.
> - Katsayılar **Pascal üçgeni** ile de bulunabilir: 1; 1 1; 1 2 1; 1 3 3 1; 1 4 6 4 1…

## Koşullu olasılık

> [!FORMÜL]
> $B$ olayının gerçekleştiği bilindiğine göre $A$ olayının olasılığı:
> $$P(A \mid B) = \frac{P(A \cap B)}{P(B)} = \frac{s(A \cap B)}{s(B)}$$
> Koşullu olasılıkta örnek uzay **$B$ olayına daralır**.

## Bağımsız olaylar

> [!KURAL]
> $A$ ve $B$ bağımsız ise birinin gerçekleşmesi diğerini etkilemez:
> $$P(A \cap B) = P(A) \cdot P(B) \qquad P(A \mid B) = P(A)$$
> Geri koyarak yapılan çekilişler ve ayrı ayrı atılan zarlar bağımsızdır.

> [!DİKKAT]
> - Binom açılımında $y$ negatifse $(-1)^r$ işaretini unutma.
> - "Bilindiğine göre", "olduğu bilinirse" ifadeleri koşullu olasılık işaretidir; paydaya koşul olayının sayısı yazılır.
> - $\binom{n}{r} = \binom{n}{n - r}$: aynı katsayılar baştan ve sondan simetriktir.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> MATEMATİK kelimesinin harfleri yer değiştirilerek kaç farklı kelime yazılabilir?

> [!ÇÖZÜM]
> 9 harf; M, A, T ikişer kez: $\dfrac{9!}{2! \cdot 2! \cdot 2!} = \dfrac{362\,880}{8} = 45\,360$.

> [!ÖRNEK] Örnek 2
> $(2x - 1)^5$ açılımında $x^3$'lü terimin katsayısı kaçtır?

> [!ÇÖZÜM]
> $T = \dbinom{5}{r}(2x)^{5-r}(-1)^r$; $5 - r = 3 \Rightarrow r = 2$. $\dbinom{5}{2} \cdot 8 \cdot 1 = 80$.

> [!ÖRNEK] Örnek 3
> $\left(x + \dfrac{2}{x}\right)^6$ açılımındaki sabit terim kaçtır?

> [!ÇÖZÜM]
> $\dbinom{6}{r} x^{6-r} \left(\dfrac{2}{x}\right)^r = \dbinom{6}{r} 2^r x^{6-2r}$; $6 - 2r = 0 \Rightarrow r = 3$. $20 \cdot 8 = 160$.

> [!ÖRNEK] Örnek 4
> $(3x - 2)^7$ açılımındaki katsayılar toplamı kaçtır?

> [!ÇÖZÜM]
> $x = 1$: $(3 - 2)^7 = 1$.

> [!ÖRNEK] Örnek 5
> İki zar atılıyor. Üst yüzlerdeki sayıların toplamının 8 olduğu bilindiğine göre zarlardan birinin 3 gelmiş olma olasılığı kaçtır?

> [!ÇÖZÜM]
> Toplam 8: (2,6), (3,5), (4,4), (5,3), (6,2) — 5 durum. 3 içerenler (3,5), (5,3): $\dfrac{2}{5}$.

> [!ÖRNEK] Örnek 6
> Hedefi vurma olasılıkları 0,8 ve 0,6 olan iki atıcı birbirinden bağımsız atış yapıyor. Hedefin en az bir kez vurulma olasılığı kaçtır?

> [!ÇÖZÜM]
> İkisinin de ıskalama olasılığı $0{,}2 \cdot 0{,}4 = 0{,}08$. En az bir isabet $1 - 0{,}08 = 0{,}92$.

## Özet

> [!ÖZET]
> - $(x + y)^n$: $n + 1$ terim, $T_{r+1} = \binom{n}{r}x^{n-r}y^r$, katsayılar toplamı için değişkenlere 1 yaz.
> - Koşullu olasılık: $P(A \mid B) = \frac{P(A \cap B)}{P(B)}$; örnek uzay daralır.
> - Bağımsızlık: $P(A \cap B) = P(A)P(B)$.
> - "En az bir" → $1 - P(\text{hiç})$.
`,
};
