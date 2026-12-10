// TYT Matematik konu anlatımları (3): Hareket, İşçi-Havuz, Kümeler, Mantık, Fonksiyonlar

export const tytMatematik3: Record<string, string> = {
  "tyt-matematik/hareket-problemleri": String.raw`
Hareket problemleri yol, hız ve zaman arasındaki $x = v \cdot t$ bağıntısına dayanır. Karşılaşma, yetişme, ortalama hız, tren-tünel ve akıntı soruları TYT'de düzenli olarak çıkar. Hepsinin anahtarı, iki hareketlinin hızlarının ne zaman **toplanacağını**, ne zaman **çıkarılacağını** bilmektir.

## Temel bağıntı

> [!FORMÜL]
> $$\text{yol} = \text{hız} \times \text{zaman} \qquad x = v \cdot t$$

> [!DİKKAT]
> Birimleri eşitle: km/sa ile dakika kullanılmaz. 1 saat = 60 dakika; 36 km/sa = 10 m/s (km/sa'i m/s'ye çevirmek için 3,6'ya böl).

## Karşılaşma (zıt yönlü hareket)

İki araç birbirine doğru giderse aralarındaki mesafe her saat $v_1 + v_2$ kadar kapanır.

> [!KURAL]
> $$t_{\text{karşılaşma}} = \frac{\text{aradaki yol}}{v_1 + v_2}$$

## Yetişme (aynı yönlü hareket)

Arkadaki araç öndekine her saat $v_1 - v_2$ kadar yaklaşır.

> [!KURAL]
> $$t_{\text{yetişme}} = \frac{\text{aradaki yol}}{v_1 - v_2} \qquad (v_1 > v_2)$$

## Ortalama hız

> [!FORMÜL]
> $$v_{\text{ort}} = \frac{\text{toplam yol}}{\text{toplam zaman}}$$
> Aynı yol $v_1$ ile gidilip $v_2$ ile dönülürse: $v_{\text{ort}} = \dfrac{2 v_1 v_2}{v_1 + v_2}$

> [!DİKKAT]
> Ortalama hız, hızların aritmetik ortalaması **değildir**. 60 ile gidip 40 ile dönen aracın ortalama hızı 50 değil 48 km/sa'tir; çünkü yavaş giderken daha uzun süre geçer.

## Tren, tünel, köprü

Bir tren tünelden tamamen geçerken aldığı yol **tren boyu + tünel boyu** kadardır. Bir direğin önünden geçerken ise sadece kendi boyu kadar yol alır.

## Akıntı

> [!KURAL]
> Durgun sudaki hızı $v$, akıntı hızı $a$ olan bir tekne için:
> - Akıntı yönünde: $v + a$
> - Akıntıya karşı: $v - a$

## Dairesel pist

Aynı noktadan **zıt yönlerde** başlayanlar, hızları toplamıyla bir tur (pist uzunluğu) kapattıklarında karşılaşır. **Aynı yönde** başlayanlarda hızlı olan, yavaşa bir tur fark attığında yanına gelir: $t = \dfrac{\text{pist}}{v_1 - v_2}$.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> Aralarında 420 km bulunan A ve B kentlerinden saatte 60 km ve 80 km hızla aynı anda birbirine doğru iki araç hareket ediyor. Kaç saat sonra karşılaşırlar?

> [!ÇÖZÜM]
> $t = \dfrac{420}{60 + 80} = 3$ saat.

> [!ÖRNEK] Örnek 2
> Bir kamyon saatte 70 km hızla giderken 40 km gerisinden saatte 90 km hızla bir otomobil aynı yönde hareket ediyor. Otomobil kamyona kaç saatte yetişir?

> [!ÇÖZÜM]
> $t = \dfrac{40}{90 - 70} = 2$ saat.

> [!ÖRNEK] Örnek 3
> Bir araç A'dan B'ye saatte 60 km hızla gidip saatte 40 km hızla dönüyor. Ortalama hızı kaç km/sa'tir?

> [!ÇÖZÜM]
> $v_{\text{ort}} = \dfrac{2 \cdot 60 \cdot 40}{60 + 40} = 48$ km/sa.
> Kontrol: Yol 120 km olsun. Gidiş 2 sa, dönüş 3 sa; $\dfrac{240}{5} = 48$.

> [!ÖRNEK] Örnek 4
> 200 metre uzunluğundaki bir tren saniyede 20 metre hızla 300 metre uzunluğundaki bir tünelden kaç saniyede tamamen geçer?

> [!ÇÖZÜM]
> Alınan yol $200 + 300 = 500$ m. $t = \dfrac{500}{20} = 25$ saniye.

> [!ÖRNEK] Örnek 5
> Durgun sudaki hızı 20 km/sa olan bir tekne, akıntı hızının 4 km/sa olduğu bir nehirde 48 km gidip geri dönüyor. Toplam kaç saat sürer?

> [!ÇÖZÜM]
> Akıntı yönünde 24 km/sa ⇒ 2 saat. Akıntıya karşı 16 km/sa ⇒ 3 saat. Toplam 5 saat.

## Özet

> [!ÖZET]
> - $x = v \cdot t$; birimleri eşitle.
> - Zıt yön: hızlar toplanır; aynı yön: hızlar çıkarılır.
> - Ortalama hız = toplam yol / toplam zaman.
> - Tünel: tren boyu + tünel boyu. Akıntı: $v \pm a$.
`,

  "tyt-matematik/isci-ve-havuz-problemleri": String.raw`
İşçi ve havuz problemleri, bir işin ne kadar sürede bittiğini sorar. Temel fikir, süreyi değil **bir birim zamanda yapılan işi** (iş hızını) toplamaktır: bir işi 6 günde bitiren kişi günde işin $\dfrac{1}{6}$'sını yapar. Havuz problemleri de aynı mantıkla çözülür; tek fark boşaltan musluğun hızının eksi alınmasıdır.

## İş hızı

> [!KURAL]
> - Bir işi $a$ günde bitiren kişi günde işin $\dfrac{1}{a}$'sını yapar.
> - Birlikte çalışırken hızlar toplanır:
> $$\frac{1}{a} + \frac{1}{b} = \frac{1}{t}$$
> - $t$ gün çalışan, işin $\dfrac{t}{a}$'sını yapar.

> [!İPUCU] İki kişi için kısa yol
> $$t = \frac{a \cdot b}{a + b}$$
> Bu formül yalnızca **iki** kişi için geçerlidir; üç kişide hızları topla.

## Havuz problemleri

> [!KURAL]
> Dolduran musluğun hızı **artı**, boşaltan musluğun hızı **eksi** alınır:
> $$\frac{1}{a} - \frac{1}{b} = \frac{1}{t}$$
> Boşaltma hızı doldurma hızından büyükse havuz hiç dolmaz.

## İş miktarını birim seçmek

> [!İPUCU]
> Sürelerin EKOK'unu işin tamamı olarak seç. 6 ve 12 günlük işte işe 12 birim de: biri günde 2, diğeri günde 1 birim yapar. Kesirlerle uğraşmazsın.

## Verim (güç) farkı

"Usta, çıraktan 2 kat hızlı çalışır" gibi ifadelerde hızlara $2r$ ve $r$ de. Usta aynı işi çıraktan yarı sürede bitirir.

> [!DİKKAT]
> - Süreler toplanmaz, hızlar toplanır. 6 ve 12 günlük işçiler birlikte 18 günde değil 4 günde bitirir.
> - Biri işe sonradan katılıyorsa, önce yalnız yapılan işi düş, kalan işi birlikte hesapla.
> - "2 kat hızlı" ile "2 katı sürede" ters anlamdadır.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> Bir işi Ali 6 günde, Veli 12 günde bitiriyor. İkisi birlikte kaç günde bitirir?

> [!ÇÖZÜM]
> $\dfrac{1}{6} + \dfrac{1}{12} = \dfrac{3}{12} = \dfrac{1}{4}$ ⇒ 4 gün.

> [!ÖRNEK] Örnek 2
> Bir musluk boş havuzu 4 saatte dolduruyor, dipteki musluk dolu havuzu 6 saatte boşaltıyor. İkisi birlikte açılırsa boş havuz kaç saatte dolar?

> [!ÇÖZÜM]
> $\dfrac{1}{4} - \dfrac{1}{6} = \dfrac{1}{12}$ ⇒ 12 saat.

> [!ÖRNEK] Örnek 3
> A ve B birlikte bir işi 6 günde, A tek başına 10 günde bitiriyor. B tek başına kaç günde bitirir?

> [!ÇÖZÜM]
> $\dfrac{1}{6} - \dfrac{1}{10} = \dfrac{5 - 3}{30} = \dfrac{1}{15}$ ⇒ 15 gün.

> [!ÖRNEK] Örnek 4
> Bir işi Ali 8 günde bitiriyor. Ali 2 gün çalıştıktan sonra Veli de katılıyor ve iş 3 günde bitiyor. Veli işi tek başına kaç günde bitirir?

> [!ÇÖZÜM]
> Ali 2 günde $\dfrac{2}{8} = \dfrac{1}{4}$'ünü yapar, kalan $\dfrac{3}{4}$.
> Birlikte 3 günde $\dfrac{3}{4}$ ⇒ birlikte hız $\dfrac{1}{4}$. Veli: $\dfrac{1}{4} - \dfrac{1}{8} = \dfrac{1}{8}$ ⇒ 8 gün.

> [!ÖRNEK] Örnek 5
> Bir usta çıraktan 2 kat hızlı çalışıyor. İkisi birlikte bir işi 6 günde bitirdiğine göre usta tek başına kaç günde bitirir?

> [!ÇÖZÜM]
> Çırak hızı $r$, usta $2r$: $3r = \dfrac{1}{6} \Rightarrow r = \dfrac{1}{18}$. Usta $\dfrac{2}{18} = \dfrac{1}{9}$ ⇒ 9 gün.

## Özet

> [!ÖZET]
> - Süreyi değil, hızı ($1/a$) topla.
> - Boşaltan musluk eksi alınır.
> - İşe sürelerin EKOK'u kadar birim demek hesabı kolaylaştırır.
`,

  "tyt-matematik/kumeler": String.raw`
Küme, iyi tanımlanmış nesneler topluluğudur. TYT'de kümeler konusu; alt küme sayısı, birleşim-kesişim-fark işlemleri ve özellikle **eleman sayısı problemleri** (Venn şeması) üzerinden sorulur. Kartezyen çarpım da bu konunun içindedir.

## Temel kavramlar

> [!TANIM]
> - $a \in A$: $a$, $A$ kümesinin elemanıdır.
> - $s(A)$: $A$ kümesinin eleman sayısı.
> - **Boş küme:** Elemanı olmayan küme, $\emptyset$ ya da $\{\}$. $\{\emptyset\}$ boş küme değildir; bir elemanı vardır.
> - **Eşit kümeler:** Aynı elemanlardan oluşan kümeler. Eleman sırası ve tekrarı önemsizdir.

## Alt küme

> [!KURAL]
> $B$'nin her elemanı $A$'da varsa $B \subseteq A$.
> - Her küme kendisinin alt kümesidir; boş küme her kümenin alt kümesidir.
> - $n$ elemanlı kümenin **alt küme sayısı** $2^n$, **öz alt küme sayısı** $2^n - 1$.
> - $n$ elemanlı kümenin $r$ elemanlı alt küme sayısı $\dbinom{n}{r}$.

> [!İPUCU]
> "Belirli $k$ elemanı **içeren**" ya da "**içermeyen**" alt küme sorularında o elemanları sabitleyip kalan $n - k$ elemanla $2^{n-k}$ alt küme yaz.

## Küme işlemleri

| İşlem | Gösterim | Anlamı |
|---|---|---|
| Birleşim | $A \cup B$ | $A$'da **veya** $B$'de olanlar |
| Kesişim | $A \cap B$ | Hem $A$'da **hem** $B$'de olanlar |
| Fark | $A \setminus B$ | $A$'da olup $B$'de olmayanlar |
| Tümleme | $A'$ | Evrensel kümede olup $A$'da olmayanlar |

> [!KURAL] De Morgan kuralları
> $$(A \cup B)' = A' \cap B' \qquad (A \cap B)' = A' \cup B'$$

## Eleman sayısı formülleri

> [!FORMÜL]
> $$s(A \cup B) = s(A) + s(B) - s(A \cap B)$$
> $$s(A \cup B \cup C) = s(A) + s(B) + s(C) - s(A \cap B) - s(A \cap C) - s(B \cap C) + s(A \cap B \cap C)$$
> $$s(A \setminus B) = s(A) - s(A \cap B)$$

> [!İPUCU] Venn şeması
> Problemlerde formül yerine şemayı **içten dışa** doldur: önce kesişim, sonra "sadece A", "sadece B", en son hiçbirinde olmayanlar.

## Kartezyen çarpım

$A \times B = \{(a, b) : a \in A, b \in B\}$ ve $s(A \times B) = s(A) \cdot s(B)$. Genelde $A \times B \neq B \times A$.

> [!DİKKAT]
> - "Futbol oynayanlar" ifadesi, basketbol da oynayanları kapsar; "**yalnız** futbol oynayanlar" ile karıştırma.
> - $\{a, \{a\}\}$ kümesinin 2 elemanı vardır; $\{a\}$ hem eleman hem alt kümedir.
> - Öz alt kümede kümenin kendisi sayılmaz, boş küme sayılır.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> $A = \{1, 2, 3, 4\}$ kümesinin alt küme, öz alt küme ve 2 elemanlı alt küme sayıları kaçtır?

> [!ÇÖZÜM]
> Alt küme $2^4 = 16$, öz alt küme 15, 2 elemanlı alt küme $\dbinom{4}{2} = 6$.

> [!ÖRNEK] Örnek 2
> $\{1, 2, 3, 4, 5\}$ kümesinin alt kümelerinden kaçında 1 bulunur fakat 2 bulunmaz?

> [!ÇÖZÜM]
> 1 kesin var, 2 kesin yok. Kalan 3 eleman serbest: $2^3 = 8$.

> [!ÖRNEK] Örnek 3
> 40 kişilik bir sınıfta 25 kişi futbol, 18 kişi basketbol oynuyor; 7 kişi ikisini de oynamıyor. Her iki sporu oynayan kaç kişidir?

> [!ÇÖZÜM]
> En az birini oynayan $40 - 7 = 33$. $33 = 25 + 18 - x \Rightarrow x = 10$.

> [!ÖRNEK] Örnek 4
> $s(A) = 12$, $s(B) = 9$, $s(A \cup B) = 17$ olduğuna göre $s(A \setminus B)$ kaçtır?

> [!ÇÖZÜM]
> $s(A \cap B) = 12 + 9 - 17 = 4$. $s(A \setminus B) = 12 - 4 = 8$.

> [!ÖRNEK] Örnek 5
> Alt küme sayısı ile öz alt küme sayısının toplamı 127 olan kümenin kaç elemanı vardır?

> [!ÇÖZÜM]
> $2^n + 2^n - 1 = 127 \Rightarrow 2^{n+1} = 128 \Rightarrow n = 6$.

## Özet

> [!ÖZET]
> - Alt küme $2^n$, öz alt küme $2^n - 1$, $r$ elemanlı alt küme $\binom{n}{r}$.
> - $s(A \cup B) = s(A) + s(B) - s(A \cap B)$.
> - Venn şemasını kesişimden başlayarak doldur.
> - De Morgan: tümleme birleşimi kesişime, kesişimi birleşime çevirir.
`,

  "tyt-matematik/mantik": String.raw`
Mantık konusu önermeler, bağlaçlar (ve, veya, ise, ancak ve ancak), doğruluk tabloları ve niceleyicilerle ilgilidir. TYT'de genellikle bir bileşik önermenin doğruluk değerini bulmak, denk önermeleri tanımak ya da "her" ve "bazı" içeren bir önermenin değilini yazmak istenir.

## Önerme

> [!TANIM]
> Doğru ya da yanlış olduğu kesin olarak söylenebilen ifadeye **önerme** denir. Doğru önermenin değeri 1, yanlışın 0'dır.
> "Bugün hava çok güzel." kişiden kişiye değiştiği için önerme değildir; "7 bir asal sayıdır." önermedir.

## Bağlaçlar ve doğruluk tablosu

| $p$ | $q$ | $p'$ | $p \wedge q$ | $p \vee q$ | $p \Rightarrow q$ | $p \Leftrightarrow q$ |
|---|---|---|---|---|---|---|
| 1 | 1 | 0 | 1 | 1 | 1 | 1 |
| 1 | 0 | 0 | 0 | 1 | 0 | 0 |
| 0 | 1 | 1 | 0 | 1 | 1 | 0 |
| 0 | 0 | 1 | 0 | 0 | 1 | 1 |

> [!KURAL] Akılda tutmanın yolu
> - **ve** ($\wedge$): ikisi de doğruysa doğru.
> - **veya** ($\vee$): ikisi de yanlışsa yanlış.
> - **ise** ($\Rightarrow$): yalnızca **1 ⇒ 0** durumunda yanlış.
> - **ancak ve ancak** ($\Leftrightarrow$): değerler aynıysa doğru.

## Önemli denklikler

> [!FORMÜL]
> - $(p')' \equiv p$
> - De Morgan: $(p \wedge q)' \equiv p' \vee q'$ ve $(p \vee q)' \equiv p' \wedge q'$
> - $p \Rightarrow q \equiv p' \vee q$
> - $(p \Rightarrow q)' \equiv p \wedge q'$
> - $p \Rightarrow q \equiv q' \Rightarrow p'$ (karşıt ters)
> - $p \vee p' \equiv 1$, $p \wedge p' \equiv 0$
> - $p \wedge 1 \equiv p$, $p \vee 0 \equiv p$, $p \vee 1 \equiv 1$, $p \wedge 0 \equiv 0$

## Koşullu önermenin türevleri

| Ad | Önerme | Asıl önermeye denk mi? |
|---|---|---|
| Asıl | $p \Rightarrow q$ | — |
| Karşıt | $q \Rightarrow p$ | Hayır |
| Ters | $p' \Rightarrow q'$ | Hayır |
| Karşıt ters | $q' \Rightarrow p'$ | **Evet** |

## Totoloji ve çelişki

Her durumda doğru olan bileşik önerme **totoloji**, her durumda yanlış olan **çelişki**dir. Örneğin $p \Rightarrow (q \Rightarrow p)$ totolojidir: $p = 1$ iken sağ taraf $q \Rightarrow 1 = 1$, $p = 0$ iken öncül yanlış olduğundan önerme doğrudur.

## Niceleyiciler

> [!KURAL]
> - $\forall$: "her", $\exists$: "bazı / en az bir".
> - Değilini alırken niceleyici değişir, önerme değillenir:
> $$(\forall x,\ p(x))' \equiv \exists x,\ p(x)' \qquad (\exists x,\ p(x))' \equiv \forall x,\ p(x)'$$

> [!DİKKAT]
> - "Her öğrenci çalışkandır." önermesinin değili "Hiçbir öğrenci çalışkan değildir." **değil**, "Bazı öğrenciler çalışkan değildir."dir.
> - Değillemede $<$ işaretinin değili $\geq$'dir, $>$ değil.
> - $p \Rightarrow q$ yanlışsa $p = 1$, $q = 0$ kesindir; bu bilgi soruların çoğunun kilididir.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> $p \Rightarrow q$ önermesi yanlış olduğuna göre $(p \vee q) \wedge q'$ önermesinin değeri nedir?

> [!ÇÖZÜM]
> $p = 1$, $q = 0$. $(1 \vee 0) \wedge 1 = 1 \wedge 1 = 1$.

> [!ÖRNEK] Örnek 2
> $(p' \Rightarrow q)'$ önermesinin en sade denkini bulunuz.

> [!ÇÖZÜM]
> $(a \Rightarrow b)' \equiv a \wedge b'$ olduğundan $(p' \Rightarrow q)' \equiv p' \wedge q'$, De Morgan ile $\equiv (p \vee q)'$.

> [!ÖRNEK] Örnek 3
> "$\forall x \in \mathbb{R},\ x^2 \geq 0$" önermesinin değilini yazınız.

> [!ÇÖZÜM]
> $\exists x \in \mathbb{R},\ x^2 < 0$. (Asıl önerme doğru olduğundan değili yanlıştır.)

> [!ÖRNEK] Örnek 4
> $(p \wedge q) \Rightarrow r$ önermesi yanlış olduğuna göre $p$, $q$, $r$ nedir?

> [!ÇÖZÜM]
> "İse" yalnızca 1 ⇒ 0 iken yanlıştır: $p \wedge q = 1$, $r = 0$. Yani $p = 1$, $q = 1$, $r = 0$.

> [!ÖRNEK] Örnek 5
> "Yağmur yağarsa yollar ıslanır." önermesinin karşıt tersini yazınız.

> [!ÇÖZÜM]
> "Yollar ıslanmazsa yağmur yağmamıştır." ($q' \Rightarrow p'$). Asıl önermeye denktir.

## Özet

> [!ÖZET]
> - ve: hepsi 1 ise 1; veya: hepsi 0 ise 0; ise: yalnız 1 ⇒ 0 iken 0.
> - $p \Rightarrow q \equiv p' \vee q \equiv q' \Rightarrow p'$.
> - De Morgan ile değil dağıtılır, bağlaç değişir.
> - "Her"in değili "bazı ... değil", "bazı"nın değili "her ... değil".
`,

  "tyt-matematik/fonksiyonlar": String.raw`
Fonksiyon, bir kümenin her elemanını başka bir kümenin yalnızca bir elemanına eşleyen kuraldır. TYT'de fonksiyonlar; değer bulma, $f(ax + b)$ türü ifadeler, bileşke, ters fonksiyon ve grafik okuma üzerinden sorulur. AYT'deki bütün fonksiyon konularının temeli burasıdır.

## Tanım

> [!TANIM]
> $f: A \to B$ bir fonksiyon ise:
> - $A$'nın **her** elemanı eşlenir (boşta eleman kalmaz),
> - her eleman **yalnızca bir** elemanla eşlenir.
>
> $A$ tanım kümesi, $B$ değer kümesi, $f(A)$ görüntü kümesidir ($f(A) \subseteq B$).

> [!İPUCU] Düşey doğru testi
> Bir grafik, her düşey doğru onu en fazla bir noktada kesiyorsa fonksiyon grafiğidir.

## Fonksiyon türleri

| Tür | Anlamı |
|---|---|
| Birebir | Farklı elemanların görüntüleri farklı: $f(a) = f(b) \Rightarrow a = b$ |
| Örten | Görüntü kümesi değer kümesine eşit: $f(A) = B$ |
| İçine | Örten olmayan fonksiyon |
| Sabit | Her elemanı aynı değere götürür: $f(x) = c$ |
| Birim (özdeşlik) | $I(x) = x$ |
| Doğrusal | $f(x) = ax + b$ |

> [!İPUCU] Yatay doğru testi
> Her yatay doğru grafiği en fazla bir noktada kesiyorsa fonksiyon birebirdir.

## Değer bulma

$f(2x - 1) = 4x + 3$ verilip $f(5)$ sorulursa, parantezin içini 5'e eşitle: $2x - 1 = 5 \Rightarrow x = 3$, $f(5) = 15$. Kuralın kendisi istenirse $2x - 1 = t$ deyip $x$'i $t$ cinsinden yaz.

## Bileşke fonksiyon

> [!TANIM]
> $(f \circ g)(x) = f(g(x))$: önce $g$, sonra $f$ uygulanır.

> [!KURAL]
> - Genelde $f \circ g \neq g \circ f$.
> - $(f \circ g) \circ h = f \circ (g \circ h)$ (birleşme özelliği).
> - $f \circ I = I \circ f = f$.

## Ters fonksiyon

> [!TANIM]
> $f$ birebir ve örten ise $f(a) = b \Leftrightarrow f^{-1}(b) = a$.
> Bulmak için $y = f(x)$ yaz, $x$'i yalnız bırak, sonra $x$ ile $y$'nin yerini değiştir.

> [!FORMÜL]
> - $f(x) = ax + b \Rightarrow f^{-1}(x) = \dfrac{x - b}{a}$
> - $f(x) = \dfrac{ax + b}{cx + d} \Rightarrow f^{-1}(x) = \dfrac{-dx + b}{cx - a}$ ($a$ ile $d$ yer ve işaret değiştirir)
> - $(f \circ f^{-1})(x) = x$, $(f \circ g)^{-1} = g^{-1} \circ f^{-1}$

$f$ ile $f^{-1}$'in grafikleri $y = x$ doğrusuna göre simetriktir:

~~~grafik
f(x) = 2x - 1
g(x) = (x + 1)/2
y = x
x: -3..4
y: -3..4
~~~

> [!DİKKAT]
> - $f^{-1}(x)$ ile $\dfrac{1}{f(x)}$ aynı şey değildir.
> - $f^{-1}(9)$ sorulduğunda tersini bulmana gerek yok: $f(x) = 9$ denklemini çöz.
> - $(f \circ g)(x)$ hesaplarken içten dışa doğru git.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> $f(x) = 3x - 2$ olduğuna göre $f(2x + 1)$ ifadesini bulunuz.

> [!ÇÖZÜM]
> $f(2x + 1) = 3(2x + 1) - 2 = 6x + 1$.

> [!ÖRNEK] Örnek 2
> $f(2x - 1) = 4x + 3$ olduğuna göre $f(x)$ nedir?

> [!ÇÖZÜM]
> $2x - 1 = t \Rightarrow x = \dfrac{t + 1}{2}$. $f(t) = 4 \cdot \dfrac{t + 1}{2} + 3 = 2t + 5$. Yani $f(x) = 2x + 5$ (kontrol: $f(5) = 15$ ✓).

> [!ÖRNEK] Örnek 3
> $f(x) = 2x + 1$ ve $g(x) = x^2$ olduğuna göre $(f \circ g)(3)$ ve $(g \circ f)(3)$ kaçtır?

> [!ÇÖZÜM]
> $(f \circ g)(3) = f(9) = 19$. $(g \circ f)(3) = g(7) = 49$. Sonuçlar farklı: bileşke değişmeli değildir.

> [!ÖRNEK] Örnek 4
> $f(x) = \dfrac{2x + 3}{x - 1}$ olduğuna göre $f^{-1}(x)$ nedir?

> [!ÇÖZÜM]
> $y(x - 1) = 2x + 3 \Rightarrow yx - 2x = y + 3 \Rightarrow x = \dfrac{y + 3}{y - 2}$.
> $f^{-1}(x) = \dfrac{x + 3}{x - 2}$.

> [!ÖRNEK] Örnek 5
> $f(x) = 3x - 6$ olduğuna göre $f^{-1}(9)$ kaçtır?

> [!ÇÖZÜM]
> $3x - 6 = 9 \Rightarrow x = 5$. $f^{-1}(9) = 5$.

## Özet

> [!ÖZET]
> - Fonksiyonda her eleman eşlenir ve tek bir görüntüsü olur.
> - $f(ax + b)$ sorularında parantez içini istenen değere eşitle.
> - $(f \circ g)(x) = f(g(x))$; içten dışa hesapla.
> - $f^{-1}(b) = a \Leftrightarrow f(a) = b$; grafikleri $y = x$'e göre simetrik.
`,
};
