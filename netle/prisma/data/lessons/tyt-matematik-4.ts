// TYT Matematik konu anlatımları (4): Permütasyon-Kombinasyon, Olasılık, Veri ve İstatistik,
// Polinomlar, İkinci Dereceden Denklemler

export const tytMatematik4: Record<string, string> = {
  "tyt-matematik/permutasyon-ve-kombinasyon": String.raw`
Sayma konusu, bir işin kaç farklı şekilde yapılabileceğini sorar. Toplama ve çarpma ilkeleri, faktöriyel, permütasyon (sıralama) ve kombinasyon (seçme) bu konunun dört temel aracıdır. Sorulardaki en kritik karar şudur: **sıra önemli mi?** Önemliyse permütasyon, değilse kombinasyon.

## Sayma ilkeleri

> [!KURAL]
> - **Toplama ilkesi:** Bir iş ya $m$ yolla ya da (ayrık olarak) $n$ yolla yapılıyorsa $m + n$ yolla yapılır. ("veya")
> - **Çarpma ilkesi:** Bir iş art arda $m$ ve $n$ yollu iki adımdan oluşuyorsa $m \cdot n$ yolla yapılır. ("ve")

## Faktöriyel

$n! = n \cdot (n - 1) \cdots 2 \cdot 1$ ve $0! = 1$. Örneğin $5! = 120$, $6! = 720$.

> [!İPUCU]
> $\dfrac{8!}{6!} = 8 \cdot 7 = 56$. Büyük faktöriyelleri sonuna kadar açma, küçüğe kadar açıp sadeleştir.

## Permütasyon (sıralama)

> [!FORMÜL]
> - $n$ farklı nesnenin sıralanışı: $n!$
> - $n$ nesneden $r$ tanesinin sıralanışı: $P(n, r) = \dfrac{n!}{(n - r)!}$
> - Tekrarlı permütasyon (aynı nesneler var): $\dfrac{n!}{n_1! \cdot n_2! \cdots}$
> - Dairesel permütasyon: $(n - 1)!$

> [!İPUCU] Yan yana olma
> Yan yana olması istenenleri **tek blok** say, bloğu ve diğerlerini sırala, sonra blok içini sırala. "Yan yana olmasın" isteniyorsa tümünden yan yana olanları çıkar.

## Kombinasyon (seçme)

> [!FORMÜL]
> $$C(n, r) = \binom{n}{r} = \frac{n!}{r!\,(n - r)!}$$
> - $\dbinom{n}{0} = \dbinom{n}{n} = 1$, $\dbinom{n}{1} = n$
> - $\dbinom{n}{r} = \dbinom{n}{n - r}$
> - $\dbinom{n}{0} + \dbinom{n}{1} + \cdots + \dbinom{n}{n} = 2^n$

> [!DİKKAT]
> - Komisyon, takım, grup seçmek → **kombinasyon**. Başkan, yardımcı, sekreter gibi **görevli** seçmek → permütasyon.
> - Rakamlarla sayı yazarken ilk basamağa 0 gelemez; işe ilk basamaktan başla.
> - "En az bir" sorularında tümünden "hiç olmayan" durumu çıkarmak çoğunlukla daha kısadır.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> {0, 1, 2, 3, 4} rakamları kullanılarak rakamları farklı üç basamaklı kaç sayı yazılabilir?

> [!ÇÖZÜM]
> Yüzler basamağı 0 olamaz: 4 seçenek. Onlar: kalan 4 rakam. Birler: 3. $4 \cdot 4 \cdot 3 = 48$.

> [!ÖRNEK] Örnek 2
> ANANAS kelimesinin harfleriyle anlamlı ya da anlamsız kaç farklı kelime yazılabilir?

> [!ÇÖZÜM]
> 6 harf; A üç, N iki kez: $\dfrac{6!}{3! \cdot 2!} = \dfrac{720}{12} = 60$.

> [!ÖRNEK] Örnek 3
> 5 kişi bir sıraya, belirli iki kişi yan yana olmak koşuluyla kaç farklı şekilde oturabilir?

> [!ÇÖZÜM]
> İkisi tek blok: 4 birim $4! = 24$, blok içi $2! = 2$. $24 \cdot 2 = 48$.

> [!ÖRNEK] Örnek 4
> 5 kız ve 4 erkek arasından 2 kız ve 2 erkekten oluşan 4 kişilik bir ekip kaç farklı şekilde seçilir?

> [!ÇÖZÜM]
> $\dbinom{5}{2} \cdot \dbinom{4}{2} = 10 \cdot 6 = 60$.

> [!ÖRNEK] Örnek 5
> 6 kişi yuvarlak bir masa etrafına kaç farklı şekilde oturabilir?

> [!ÇÖZÜM]
> $(6 - 1)! = 120$.

> [!ÖRNEK] Örnek 6
> 7 kişilik bir gruptan bir başkan ve bir yardımcı kaç şekilde seçilir? 2 kişilik bir temsilci heyeti kaç şekilde seçilir?

> [!ÇÖZÜM]
> Görevler farklı, sıra önemli: $P(7, 2) = 42$. Heyette sıra önemsiz: $\dbinom{7}{2} = 21$.

## Özet

> [!ÖZET]
> - "ve" çarpılır, "veya" toplanır.
> - Sıra önemli → permütasyon $\frac{n!}{(n-r)!}$; önemsiz → kombinasyon $\binom{n}{r}$.
> - Tekrarlı nesnelerde tekrarların faktöriyeline böl; dairede $(n-1)!$.
> - Yan yana olanları blok yap; "en az bir"de tümleyeni çıkar.
`,

  "tyt-matematik/olasilik": String.raw`
Olasılık, bir olayın gerçekleşme şansını 0 ile 1 arasında bir sayıyla ifade eder. TYT'de zar, para, torbadan top çekme ve sayma bilgisi gerektiren sorular sorulur. Çözümün çoğu, istenen durumların sayısını tüm durumların sayısına bölmektir; geri kalanı bağımsız olaylar ve tümleyen kuralıdır.

## Temel kavramlar

> [!TANIM]
> - **Deney:** Sonucu önceden kesin bilinmeyen işlem (zar atmak).
> - **Örnek uzay ($E$):** Tüm olası sonuçların kümesi.
> - **Olay ($A$):** Örnek uzayın bir alt kümesi.

> [!FORMÜL]
> Eş olasılıklı örnek uzayda:
> $$P(A) = \frac{s(A)}{s(E)} = \frac{\text{istenen durum sayısı}}{\text{tüm durumların sayısı}}$$

| Deney | $s(E)$ |
|---|---|
| Bir zar | 6 |
| İki zar | 36 |
| Bir para | 2 |
| $n$ para | $2^n$ |

## Olasılığın özellikleri

> [!KURAL]
> - $0 \leq P(A) \leq 1$, $P(\emptyset) = 0$, $P(E) = 1$
> - **Tümleyen:** $P(A') = 1 - P(A)$
> - $P(A \cup B) = P(A) + P(B) - P(A \cap B)$
> - Ayrık olaylarda ($A \cap B = \emptyset$): $P(A \cup B) = P(A) + P(B)$
> - **Bağımsız** olaylarda: $P(A \cap B) = P(A) \cdot P(B)$

## Geri koyarak – geri koymadan

Torbadan art arda çekilişlerde top geri konursa her çekilişte olasılıklar aynı kalır. Geri konmazsa ikinci çekilişte hem toplam hem ilgili renk sayısı azalır.

> [!İPUCU]
> Aynı anda birden fazla top çekmek, geri koymadan art arda çekmekle aynı sonucu verir. Kombinasyonla hesapla: $\dfrac{\binom{\text{kırmızı}}{k}}{\binom{\text{toplam}}{k}}$.

> [!DİKKAT]
> - "En az bir" sorularında $1 - P(\text{hiç})$ kullan.
> - İki zarda (2, 5) ile (5, 2) **farklı** sonuçlardır.
> - Ayrık olay ile bağımsız olayı karıştırma: ayrık olaylar (olasılıkları sıfırdan büyükse) bağımsız olamaz.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> Bir zar atılıyor. Üst yüze asal sayı gelme olasılığı kaçtır?

> [!ÇÖZÜM]
> Asallar {2, 3, 5}: $\dfrac{3}{6} = \dfrac{1}{2}$.

> [!ÖRNEK] Örnek 2
> İki zar atılıyor. Üst yüzlerdeki sayıların toplamının 7 olma olasılığı kaçtır?

> [!ÇÖZÜM]
> (1,6), (2,5), (3,4), (4,3), (5,2), (6,1): 6 durum. $\dfrac{6}{36} = \dfrac{1}{6}$.

> [!ÖRNEK] Örnek 3
> Üç para atılıyor. En az birinin yazı gelme olasılığı kaçtır?

> [!ÇÖZÜM]
> Hiç yazı gelmemesi (TTT) $\dfrac{1}{8}$. $1 - \dfrac{1}{8} = \dfrac{7}{8}$.

> [!ÖRNEK] Örnek 4
> Bir torbada 4 kırmızı, 6 mavi top var. Aynı anda çekilen iki topun ikisinin de kırmızı olma olasılığı kaçtır?

> [!ÇÖZÜM]
> $\dfrac{\binom{4}{2}}{\binom{10}{2}} = \dfrac{6}{45} = \dfrac{2}{15}$.
> Art arda geri koymadan: $\dfrac{4}{10} \cdot \dfrac{3}{9} = \dfrac{12}{90} = \dfrac{2}{15}$ (aynı sonuç).

> [!ÖRNEK] Örnek 5
> Aynı torbadan geri koymadan art arda iki top çekiliyor. Birincinin kırmızı, ikincinin mavi olma olasılığı kaçtır?

> [!ÇÖZÜM]
> $\dfrac{4}{10} \cdot \dfrac{6}{9} = \dfrac{24}{90} = \dfrac{4}{15}$.

> [!ÖRNEK] Örnek 6
> $A$ ve $B$ bağımsız olaylar, $P(A) = 0{,}3$ ve $P(B) = 0{,}5$ ise $P(A \cup B)$ kaçtır?

> [!ÇÖZÜM]
> $P(A \cap B) = 0{,}15$. $P(A \cup B) = 0{,}3 + 0{,}5 - 0{,}15 = 0{,}65$.

## Özet

> [!ÖZET]
> - $P(A) = s(A) / s(E)$; iki zarda $s(E) = 36$.
> - "En az bir" → $1 - P(\text{hiç})$.
> - Bağımsız olaylarda olasılıklar çarpılır.
> - Geri koymadan çekilişte paydaları azaltmayı unutma.
`,

  "tyt-matematik/veri-ve-istatistik": String.raw`
Veri analizi; bir veri grubunu ortalama, ortanca, tepe değer, açıklık ve standart sapma gibi ölçülerle özetlemeyi ve verileri uygun grafikle göstermeyi kapsar. TYT'de grafik okuma soruları her yıl çıkar; merkezi eğilim ölçüleri ise sayısal hesap olarak sorulur.

## Merkezi eğilim ölçüleri

> [!TANIM]
> - **Aritmetik ortalama:** Verilerin toplamı / veri sayısı.
> - **Ortanca (medyan):** Veriler sıralandığında ortadaki değer. Veri sayısı çiftse ortadaki iki değerin ortalaması.
> - **Tepe değer (mod):** En çok tekrar eden değer. Birden fazla olabilir ya da hiç olmayabilir.

> [!KURAL]
> - Her veriye $k$ eklenirse ortalama, ortanca ve tepe değer $k$ artar; açıklık ve standart sapma değişmez.
> - Her veri $k$ ile çarpılırsa hepsi (açıklık ve standart sapma dahil) $|k|$ kat değişir.
> - Ortalama, uç değerlerden çok etkilenir; ortanca etkilenmez.

## Merkezi yayılım ölçüleri

> [!TANIM]
> - **Açıklık (ranj):** En büyük değer − en küçük değer.
> - **Çeyrekler açıklığı:** $Q_3 - Q_1$ (üst çeyrek − alt çeyrek). $Q_1$, verinin küçük yarısının ortancası; $Q_3$, büyük yarısının ortancasıdır.
> - **Standart sapma:** Verilerin ortalamadan ortalama uzaklığının ölçüsü.

> [!FORMÜL] Standart sapma
> $$s = \sqrt{\frac{\sum (x_i - \bar{x})^2}{n - 1}}$$
> Ders kitaplarında örneklem için payda $n - 1$ alınır. Standart sapma küçükse veriler ortalamaya yakın, yani daha **tutarlıdır**.

## Grafikler

| Grafik | Ne zaman kullanılır? |
|---|---|
| Sütun grafiği | Kategorileri karşılaştırmak |
| Daire grafiği | Bütünün parçalarını göstermek |
| Çizgi grafiği | Zamana bağlı değişim |
| Histogram | Gruplandırılmış sayısal veri |
| Kutu grafiği | En küçük, $Q_1$, ortanca, $Q_3$, en büyük değeri birlikte göstermek |
| Serpme (saçılım) grafiği | İki değişken arasındaki ilişki |

> [!FORMÜL] Daire grafiği
> $$\text{merkez açı} = \frac{\text{parça}}{\text{bütün}} \cdot 360^\circ$$

> [!DİKKAT]
> - Ortancayı bulmadan önce verileri **sırala**.
> - Daire grafiğinde açıları değil oranları karşılaştır; 90° bütünün dörtte biridir.
> - Grafiklerde eksenin sıfırdan başlayıp başlamadığına ve birimine bak.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> 8, 3, 12, 7, 5 verilerinin ortalaması, ortancası ve açıklığı kaçtır?

> [!ÇÖZÜM]
> Sıralı: 3, 5, 7, 8, 12. Ortalama $\dfrac{35}{5} = 7$, ortanca 7, açıklık $12 - 3 = 9$.

> [!ÖRNEK] Örnek 2
> 2, 4, 4, 5, 7, 8 verilerinin ortancası, tepe değeri ve ortalaması kaçtır?

> [!ÇÖZÜM]
> Ortanca $\dfrac{4 + 5}{2} = 4{,}5$; tepe değer 4; ortalama $\dfrac{30}{6} = 5$.

> [!ÖRNEK] Örnek 3
> 5 sayının ortalaması 12'dir. Sayılardan biri çıkarılınca kalanların ortalaması 11 oluyor. Çıkarılan sayı kaçtır?

> [!ÇÖZÜM]
> Toplam $5 \cdot 12 = 60$, kalan toplam $4 \cdot 11 = 44$. Çıkarılan $60 - 44 = 16$.

> [!ÖRNEK] Örnek 4
> 120 öğrencinin 30'u basketbolu seçmiştir. Daire grafiğinde basketbola ait merkez açı kaç derecedir?

> [!ÇÖZÜM]
> $\dfrac{30}{120} \cdot 360^\circ = 90^\circ$.

> [!ÖRNEK] Örnek 5
> 2, 4, 6 verilerinin standart sapması kaçtır?

> [!ÇÖZÜM]
> Ortalama 4. Farklar $-2, 0, 2$; kareleri toplamı $4 + 0 + 4 = 8$.
> $s = \sqrt{\dfrac{8}{3 - 1}} = \sqrt{4} = 2$.

## Özet

> [!ÖZET]
> - Ortalama: toplam / adet; ortanca: sıralı ortadaki; tepe değer: en sık.
> - Açıklık = en büyük − en küçük; çeyrekler açıklığı $Q_3 - Q_1$.
> - Standart sapma küçükse veri tutarlı.
> - Daire grafiğinde açı = oran × 360°.
`,

  "tyt-matematik/polinomlar": String.raw`
Polinomlar, $x$'in doğal sayı kuvvetlerinden oluşan cebirsel ifadelerdir. TYT'de derece, katsayılar toplamı, sabit terim, polinom eşitliği ve özellikle **kalan bulma** soruları çıkar. Kalan teoremini bilmek, uzun bölme yapmadan çoğu soruyu birkaç satırda çözdürür.

## Tanım

> [!TANIM]
> $n \in \mathbb{N}$ ve $a_n \neq 0$ olmak üzere
> $$P(x) = a_n x^n + a_{n-1} x^{n-1} + \cdots + a_1 x + a_0$$
> ifadesine $n$. dereceden polinom denir.
> - $a_n$: baş katsayı, $a_0$: sabit terim, $n$: derece, $\text{der}[P(x)] = n$.

> [!DİKKAT]
> $x$'in kuvvetleri **doğal sayı** olmalıdır. $\sqrt{x}$, $\dfrac{1}{x}$, $x^{-2}$ içeren ifadeler polinom değildir. $P(x) = 5$ sıfırıncı dereceden polinomdur; $P(x) = 0$ sıfır polinomudur ve derecesi tanımsızdır.

## Önemli değerler

> [!KURAL]
> - Sabit terim: $P(0)$
> - Katsayılar toplamı: $P(1)$
> - Çift dereceli terimlerin katsayıları toplamı: $\dfrac{P(1) + P(-1)}{2}$
> - Tek dereceli terimlerin katsayıları toplamı: $\dfrac{P(1) - P(-1)}{2}$

> [!İPUCU]
> $P(x + 1)$ verilip $P(1)$ sorulursa $x + 1 = 1$ yap, yani $x = 0$ koy. Hangi değeri istiyorsan parantez içini ona eşitle.

## Derece kuralları

| İfade | Derece |
|---|---|
| $P(x) \cdot Q(x)$ | $\text{der}P + \text{der}Q$ |
| $P(x) \pm Q(x)$ | en fazla $\max(\text{der}P, \text{der}Q)$ |
| $P(x^k)$ | $k \cdot \text{der}P$ |
| $[P(x)]^k$ | $k \cdot \text{der}P$ |
| $P(x) / Q(x)$ (tam bölünüyorsa) | $\text{der}P - \text{der}Q$ |

## Polinom eşitliği

İki polinom eşitse aynı dereceli terimlerin katsayıları eşittir: $ax^2 + bx + c \equiv 2x^2 - 3x + 1$ ise $a = 2$, $b = -3$, $c = 1$.

## Bölme ve kalan teoremi

> [!FORMÜL]
> $$P(x) = B(x) \cdot Q(x) + K(x), \qquad \text{der}K < \text{der}B$$

> [!KURAL] Kalan teoremi
> - $P(x)$'in $x - a$ ile bölümünden kalan $P(a)$'dır.
> - $ax + b$ ile bölümünden kalan $P\!\left(-\dfrac{b}{a}\right)$'dır.
> - $P(a) = 0$ ise $x - a$, $P(x)$'in bir çarpanıdır.
> - İkinci dereceden bir böleni olan sorularda, böleni sıfır yapan bağıntıyı ($x^2 = \ldots$) $P(x)$'te yerine koy; kalan birinci dereceden çıkar.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> $P(x) = x^3 - 2x^2 + mx + 4$ polinomunun $x - 2$ ile bölümünden kalan 6 olduğuna göre $m$ kaçtır?

> [!ÇÖZÜM]
> $P(2) = 8 - 8 + 2m + 4 = 6 \Rightarrow m = 1$.

> [!ÖRNEK] Örnek 2
> $P(x + 1) = x^2 + 3x + 5$ olduğuna göre $P(x)$'in katsayılar toplamı ve sabit terimi kaçtır?

> [!ÇÖZÜM]
> Katsayılar toplamı $P(1)$: $x = 0 \Rightarrow 5$.
> Sabit terim $P(0)$: $x = -1 \Rightarrow 1 - 3 + 5 = 3$.

> [!ÖRNEK] Örnek 3
> $P(x) = (2x - 1)^4$ polinomunun katsayılar toplamı ve sabit terimi kaçtır?

> [!ÇÖZÜM]
> $P(1) = 1^4 = 1$; $P(0) = (-1)^4 = 1$.

> [!ÖRNEK] Örnek 4
> $P(x) = x^5 + 2x + 3$ polinomunun $x^2 - 1$ ile bölümünden kalan nedir?

> [!ÇÖZÜM]
> $x^2 = 1$ koy: $x^5 = x \cdot (x^2)^2 = x$. Kalan $x + 2x + 3 = 3x + 3$.

> [!ÖRNEK] Örnek 5
> $P(x)$ üçüncü, $Q(x)$ ikinci dereceden polinomlardır. $P(x^2) \cdot Q(x)$ polinomunun derecesi kaçtır?

> [!ÇÖZÜM]
> $\text{der}P(x^2) = 6$, toplam derece $6 + 2 = 8$.

## Özet

> [!ÖZET]
> - Kuvvetler doğal sayı olmalı.
> - $P(0)$ sabit terim, $P(1)$ katsayılar toplamı.
> - $x - a$ ile bölümden kalan $P(a)$.
> - İkinci dereceden bölende $x^2$'yi yerine koy.
`,

  "tyt-matematik/ikinci-dereceden-denklemler": String.raw`
İkinci dereceden denklemler $ax^2 + bx + c = 0$ biçimindedir. Kökleri çarpanlara ayırarak ya da diskriminantla bulmak, köklerin toplamı ve çarpımı (Vieta bağıntıları) ve kökleri verilen denklemi kurmak bu konunun temelidir. Parabol, eşitsizlikler ve AYT'deki birçok soru bu bilgilerin üzerine kurulur.

## Tanım

> [!TANIM]
> $a, b, c \in \mathbb{R}$ ve $a \neq 0$ olmak üzere $ax^2 + bx + c = 0$ ikinci dereceden bir bilinmeyenli denklemdir. Denklemi sağlayan değerlere **kök** denir.

## Çözüm yolları

**1. Çarpanlara ayırma:** $x^2 - 5x + 6 = (x - 2)(x - 3) = 0 \Rightarrow x = 2$ veya $x = 3$.

**2. Diskriminant:**

> [!FORMÜL]
> $$\Delta = b^2 - 4ac \qquad x_{1,2} = \frac{-b \pm \sqrt{\Delta}}{2a}$$

| $\Delta$ | Kökler |
|---|---|
| $\Delta > 0$ | İki farklı reel kök |
| $\Delta = 0$ | Çakışık (eşit) iki reel kök: $x = -\dfrac{b}{2a}$ |
| $\Delta < 0$ | Reel kök yok |

Köklerin yeri, $y = ax^2 + bx + c$ parabolünün $x$ eksenini kestiği noktalardır:

~~~grafik
y = x^2 - 5x + 6
x: -1..6
y: -2..8
nokta: 2, 0 x₁
nokta: 3, 0 x₂
~~~

## Kökler ile katsayılar arasındaki bağıntılar

> [!FORMÜL] Vieta
> $$x_1 + x_2 = -\frac{b}{a} \qquad x_1 \cdot x_2 = \frac{c}{a} \qquad |x_1 - x_2| = \frac{\sqrt{\Delta}}{|a|}$$

> [!KURAL] Sık kullanılan ifadeler
> - $x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1 x_2$
> - $\dfrac{1}{x_1} + \dfrac{1}{x_2} = \dfrac{x_1 + x_2}{x_1 x_2}$
> - $x_1^3 + x_2^3 = (x_1 + x_2)^3 - 3x_1 x_2 (x_1 + x_2)$

## Kökleri verilen denklemi kurma

> [!FORMÜL]
> Kökleri $x_1$ ve $x_2$ olan denklem: $x^2 - (x_1 + x_2)x + x_1 x_2 = 0$

## Köklerin işaretleri

- $x_1 x_2 < 0$ ise kökler zıt işaretlidir (bu durumda $\Delta > 0$ kendiliğinden sağlanır).
- Kökler zıt işaretli ve $x_1 + x_2 > 0$ ise pozitif kökün mutlak değeri daha büyüktür.
- Simetrik kökler ($x_1 = -x_2$) için $b = 0$ ve $\dfrac{c}{a} < 0$ olmalıdır.

> [!DİKKAT]
> - $a$ parametreye bağlıysa $a \neq 0$ koşulunu unutma; $a = 0$ olursa denklem ikinci dereceden olmaz.
> - $x^2 = 4x$ denkleminde iki tarafı $x$'e bölme; $x = 0$ kökünü kaybedersin. Doğrusu $x(x - 4) = 0$.
> - "Gerçek kökü vardır" demek $\Delta \geq 0$; "iki farklı gerçek kök" demek $\Delta > 0$.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> $2x^2 - 3x - 2 = 0$ denkleminin köklerini bulunuz.

> [!ÇÖZÜM]
> $\Delta = 9 + 16 = 25$. $x = \dfrac{3 \pm 5}{4} \Rightarrow x_1 = 2$, $x_2 = -\dfrac{1}{2}$.
> Çarpanlarla: $(2x + 1)(x - 2) = 0$.

> [!ÖRNEK] Örnek 2
> $x^2 - 6x + m = 0$ denkleminin çakışık iki kökü olduğuna göre $m$ kaçtır?

> [!ÇÖZÜM]
> $\Delta = 36 - 4m = 0 \Rightarrow m = 9$. Kök $x = 3$.

> [!ÖRNEK] Örnek 3
> $x^2 - 7x + 3 = 0$ denkleminin kökleri $x_1$ ve $x_2$ ise $x_1^2 + x_2^2$ ve $\dfrac{1}{x_1} + \dfrac{1}{x_2}$ kaçtır?

> [!ÇÖZÜM]
> $x_1 + x_2 = 7$, $x_1 x_2 = 3$.
> $x_1^2 + x_2^2 = 49 - 6 = 43$; $\dfrac{1}{x_1} + \dfrac{1}{x_2} = \dfrac{7}{3}$.

> [!ÖRNEK] Örnek 4
> Kökleri 3 ve $-2$ olan ikinci dereceden denklemi yazınız.

> [!ÇÖZÜM]
> Toplam 1, çarpım $-6$: $x^2 - x - 6 = 0$.

> [!ÖRNEK] Örnek 5
> $x^2 + 2x + m = 0$ denkleminin iki farklı reel kökü olması için $m$ hangi aralıkta olmalıdır?

> [!ÇÖZÜM]
> $\Delta = 4 - 4m > 0 \Rightarrow m < 1$.

## Özet

> [!ÖZET]
> - $\Delta = b^2 - 4ac$; işareti kök sayısını belirler.
> - Toplam $-b/a$, çarpım $c/a$.
> - Kökleri verilen denklem: $x^2 - (\text{toplam})x + \text{çarpım} = 0$.
> - Bilinmeyene bölerek kök kaybetme; $a \neq 0$ koşulunu unutma.
`,
};
