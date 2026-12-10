// TYT Matematik konu anlatımları (1): Sayı Basamakları, EBOB-EKOK, Rasyonel Sayılar,
// Basit Eşitsizlikler, Mutlak Değer, Çarpanlara Ayırma
// Not: String.raw içinde ters tırnak yazılamadığı için grafik blokları ~~~ ile açılır.

export const tytMatematik1: Record<string, string> = {
  "tyt-matematik/sayi-basamaklari": String.raw`
Sayı basamakları konusu, bir sayının rakamlarını harflerle gösterip **çözümleme** yaparak problem kurmayı öğretir. TYT'de neredeyse her yıl rakam ve basamak bilgisiyle çözülen en az bir soru çıkar; çözümlemeyi rahatça yapabilen öğrenci bu soruları bir dakikanın altında bitirir.

## Rakam, sayı ve basamak

> [!TANIM]
> **Rakam:** Sayıları yazmak için kullanılan 10 sembol: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9.
> **Sayı:** Rakamların bir çokluğu ifade edecek şekilde yan yana yazılmasıyla oluşan ifade.

- Her rakam bir sayıdır ama her sayı bir rakam değildir (12 bir sayıdır, rakam değildir).
- Çok basamaklı bir sayının **ilk basamağı 0 olamaz**. "Üç basamaklı abc sayısı" deniyorsa $a \neq 0$'dır.
- Harfler aksi söylenmedikçe aynı rakamı gösterebilir. "Birbirinden farklı rakamlar" ifadesi varsa harfler farklı rakamlardır.

## Basamak değeri ve sayı değeri

4725 sayısında 7 rakamının **sayı değeri** 7, **basamak değeri** 700'dür.

| Basamak | Binler | Yüzler | Onlar | Birler |
|---|---|---|---|---|
| Rakam | 4 | 7 | 2 | 5 |
| Basamak değeri | 4000 | 700 | 20 | 5 |

## Çözümleme

Konunun anahtarı budur. Harflerle verilen sayıyı basamak değerlerinin toplamı olarak yazarız.

> [!FORMÜL] Çözümleme
> $$\overline{ab} = 10a + b \qquad \overline{abc} = 100a + 10b + c$$
> $$\overline{abcd} = 1000a + 100b + 10c + d$$

Çözümlemeden çıkan çok kullanışlı sonuçlar:

> [!KURAL] Rakamların yer değiştirmesi
> - $\overline{ab} + \overline{ba} = 11(a + b)$
> - $\overline{ab} - \overline{ba} = 9(a - b)$
> - $\overline{abc} - \overline{cba} = 99(a - c)$
> - $\overline{abc} + \overline{cba}$ hesaplanırken çözümleme yapılır: $101(a + c) + 20b$

## Sayının sağına ve soluna rakam yazmak

- Bir sayının **sağına** bir rakam yazmak sayıyı 10 ile çarpıp o rakamı eklemektir: $\overline{ab}$ sayısının sağına 5 yazılırsa $10 \cdot \overline{ab} + 5$ olur.
- İki basamaklı bir sayının **soluna** 3 yazılırsa $300 + \overline{ab}$ olur.
- Bir sayının sağına iki sıfır yazmak sayıyı 100 ile çarpar.

## En büyük ve en küçük sayı soruları

> [!İPUCU]
> En büyük sayıyı ararken **soldan** başla ve her basamağa koşulu bozmayan en büyük rakamı yaz. En küçük sayıda da yine soldan başla; ilk basamağa 0 yazamayacağını unutma.

| İstenen | Cevap |
|---|---|
| Rakamları farklı üç basamaklı en büyük sayı | 987 |
| Rakamları farklı üç basamaklı en küçük sayı | 102 |
| Rakamları farklı üç basamaklı en büyük tek sayı | 987 |
| Rakamları farklı üç basamaklı en küçük çift sayı | 102 |
| Rakamları farklı dört basamaklı en küçük tek sayı | 1023 |

## Kaç tane sayı yazılabilir?

Her basamağa kaç farklı rakam gelebileceğini bulup çarparız.

- Üç basamaklı sayıların sayısı: $9 \cdot 10 \cdot 10 = 900$ (100'den 999'a).
- Rakamları farklı üç basamaklı sayılar: $9 \cdot 9 \cdot 8 = 648$ (ilk basamak 0 hariç 9 seçenek; ikincisi kalan 9 rakam; üçüncüsü 8).

> [!DİKKAT]
> - İlk basamağa 0 gelemez; bu yüzden yüzler basamağı için seçenek 10 değil 9'dur.
> - "Birbirinden farklı" yazmıyorsa rakamlar tekrar edebilir. Soruyu okurken bu ifadeyi mutlaka ara.
> - $\overline{ab}$ ile $a \cdot b$ aynı şey değildir. Çözümleme yaparken çarpım yazma.

## Sınavda nasıl sorulur?

- İki basamaklı bir sayıyla rakamları yer değiştirmiş halinin toplamı/farkı verilir.
- Sayının sağına/soluna rakam yazılınca oluşan değişim sorulur.
- Koşullu en büyük/en küçük değer veya rakamlar toplamı istenir.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> İki basamaklı $\overline{AB}$ sayısı ile $\overline{BA}$ sayısının toplamı 132'dir. $A + B$ kaçtır?

> [!ÇÖZÜM]
> $\overline{AB} + \overline{BA} = 11(A + B) = 132 \Rightarrow A + B = 12$.

> [!ÖRNEK] Örnek 2
> İki basamaklı bir sayının sağına 5 yazıldığında sayı 482 artıyor. Bu sayı kaçtır?

> [!ÇÖZÜM]
> Sayıya $x$ diyelim. Sağına 5 yazınca $10x + 5$ olur.
> $$10x + 5 - x = 482 \Rightarrow 9x = 477 \Rightarrow x = 53$$
> Kontrol: $535 - 53 = 482$.

> [!ÖRNEK] Örnek 3
> $\overline{AB} - \overline{BA} = 27$ olduğuna göre $\overline{AB}$ sayısı en çok kaçtır?

> [!ÇÖZÜM]
> $9(A - B) = 27 \Rightarrow A - B = 3$. $A$'yı en büyük seçeriz: $A = 9$, $B = 6$. Cevap 96.

> [!ÖRNEK] Örnek 4
> Rakamları birbirinden farklı üç basamaklı kaç tane çift sayı vardır?

> [!ÇÖZÜM]
> Birler basamağı 0 ise: yüzler 9, onlar 8 seçenek → $9 \cdot 8 = 72$.
> Birler basamağı 2, 4, 6 veya 8 ise (4 seçenek): yüzler basamağına 0 ve seçilen rakam gelemez → 8 seçenek; onlar 8 seçenek → $4 \cdot 8 \cdot 8 = 256$.
> Toplam $72 + 256 = 328$.

## Özet

> [!ÖZET]
> - $\overline{abc} = 100a + 10b + c$; ilk basamak 0 olamaz.
> - $\overline{ab} + \overline{ba} = 11(a + b)$, $\overline{ab} - \overline{ba} = 9(a - b)$.
> - Sağa rakam yazmak: $10x + r$. En büyük/en küçük sorularında soldan başla.
`,

  "tyt-matematik/ebob-ekok": String.raw`
EBOB (en büyük ortak bölen) ve EKOK (en küçük ortak kat), sayıları asal çarpanlarına ayırarak bulunur. TYT'de genellikle doğrudan hesap olarak değil, **tarla bölme, fidan dikme, zil çalma, kalan** gibi problemlerin içinde sorulur. Hangi problemde EBOB, hangisinde EKOK kullanılacağını ayırt etmek konunun özüdür.

## Asal çarpanlara ayırma

> [!TANIM]
> Bir sayıyı asal sayıların çarpımı olarak yazmaya **asal çarpanlara ayırma** denir.
> $$360 = 2^3 \cdot 3^2 \cdot 5$$

Bölen sayısı da buradan bulunur: $a^m \cdot b^n \cdot c^k$ şeklindeki bir sayının pozitif bölen sayısı $(m+1)(n+1)(k+1)$'dir. 360'ın pozitif bölen sayısı $4 \cdot 3 \cdot 2 = 24$'tür.

## EBOB ve EKOK nasıl bulunur?

> [!KURAL]
> - **EBOB:** Ortak asal çarpanların **en küçük** üslüleri çarpılır.
> - **EKOK:** Bütün asal çarpanların **en büyük** üslüleri çarpılır.

$24 = 2^3 \cdot 3$ ve $36 = 2^2 \cdot 3^2$ için:

- EBOB(24, 36) $= 2^2 \cdot 3 = 12$
- EKOK(24, 36) $= 2^3 \cdot 3^2 = 72$

> [!FORMÜL] İki sayı için
> $$\text{EBOB}(a, b) \cdot \text{EKOK}(a, b) = a \cdot b$$

Kontrol: $12 \cdot 72 = 864 = 24 \cdot 36$. Bu eşitlik **sadece iki sayı** için geçerlidir.

> [!DİKKAT]
> - Aralarında asal iki sayının EBOB'u 1, EKOK'u çarpımlarıdır: EBOB(8, 15) = 1, EKOK(8, 15) = 120.
> - EBOB her iki sayıdan da küçük ya da eşittir; EKOK her iki sayıdan da büyük ya da eşittir.
> - Üç sayı için "EBOB · EKOK = çarpım" formülü kullanılamaz.

## Hangi problemde hangisi?

| Problem dili | Kullanılan |
|---|---|
| Parçalara **bölmek**, eşit **paylaştırmak**, en büyük kare parsel, en az sayıda kutu | EBOB |
| Tekrar **buluşmak**, birlikte çalmak, en küçük kare oluşturmak, en az kaç tane ile birleşir | EKOK |

Kısa bir hatırlatma: **Küçülterek bölüyorsan EBOB, büyüterek birleştiriyorsan EKOK.**

## Fidan dikme problemleri

Eşit aralıklarla ve köşelere de dikilecek şekilde fidan dikilecekse aralık, kenarların EBOB'udur.

- **Kapalı şekil** (dikdörtgen bahçe çevresi): fidan sayısı $= \dfrac{\text{çevre}}{\text{aralık}}$
- **Açık yol** (düz bir yolun bir kenarı): fidan sayısı $= \dfrac{\text{uzunluk}}{\text{aralık}} + 1$

## Kalan problemleri

> [!KURAL]
> - Bir sayı $a$, $b$, $c$ ile bölündüğünde **hep aynı kalan** $k$ kalıyorsa: sayı $= \text{EKOK}(a, b, c) \cdot n + k$
> - Kalanlar bölenlerden **hep aynı miktar eksikse** (ör. 4'e bölünce 3, 5'e bölünce 4): sayı $= \text{EKOK} \cdot n - 1$

## Sınavda nasıl sorulur?

- Dikdörtgen tarla eşit kare parsellere ayrılır, en az parsel sayısı sorulur (EBOB).
- Farklı aralıklarla çalan ziller ya da kalkan otobüsler, ne zaman tekrar birlikte olacak (EKOK)?
- Kutulara eşit sayıda ve karıştırmadan yerleştirme (EBOB).
- Belirli kalanlar veren en küçük sayı (EKOK ± kalan).

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> Kenarları 120 m ve 84 m olan dikdörtgen bir tarla, birbirine eş ve olabildiğince büyük kare parsellere ayrılıyor. Kaç parsel elde edilir?

> [!ÇÖZÜM]
> $120 = 2^3 \cdot 3 \cdot 5$, $84 = 2^2 \cdot 3 \cdot 7$. EBOB $= 2^2 \cdot 3 = 12$.
> Parsel sayısı: $\dfrac{120}{12} \cdot \dfrac{84}{12} = 10 \cdot 7 = 70$.

> [!ÖRNEK] Örnek 2
> Üç zil sırasıyla 6, 8 ve 10 dakikada bir çalıyor. Üçü birlikte çaldıktan en az kaç dakika sonra yine birlikte çalarlar?

> [!ÇÖZÜM]
> EKOK(6, 8, 10) $= 2^3 \cdot 3 \cdot 5 = 120$ dakika, yani 2 saat sonra.

> [!ÖRNEK] Örnek 3
> 4, 6 ve 9 ile bölündüğünde her seferinde 3 kalanını veren, 3'ten büyük en küçük doğal sayı kaçtır?

> [!ÇÖZÜM]
> EKOK(4, 6, 9) $= 36$. Sayı $36n + 3$ şeklindedir; $n = 1$ için 39.

> [!ÖRNEK] Örnek 4
> 4'e bölündüğünde 3, 5'e bölündüğünde 4, 6'ya bölündüğünde 5 kalanını veren en küçük pozitif sayı kaçtır?

> [!ÇÖZÜM]
> Her kalan, bölenden 1 eksik. Sayıya 1 eklersek 4, 5 ve 6'ya tam bölünür. EKOK(4, 5, 6) $= 60 \Rightarrow$ sayı $60 - 1 = 59$.

> [!ÖRNEK] Örnek 5
> Kenarları 60 m ve 40 m olan dikdörtgen bir bahçenin çevresine, köşelere de gelecek şekilde eşit aralıklarla en az kaç fidan dikilir?

> [!ÇÖZÜM]
> Aralık EBOB(60, 40) $= 20$ m. Çevre $= 2(60 + 40) = 200$ m. Kapalı şekil olduğu için fidan sayısı $\dfrac{200}{20} = 10$.

## Özet

> [!ÖZET]
> - EBOB: ortakların en küçük üssü; EKOK: hepsinin en büyük üssü.
> - İki sayı için EBOB · EKOK = çarpım.
> - Bölme/paylaştırma → EBOB; buluşma/birleştirme → EKOK.
> - Aynı kalan → EKOK·n + k; "bir eksik" kalanlar → EKOK·n − 1.
`,

  "tyt-matematik/rasyonel-sayilar": String.raw`
Rasyonel sayılar, $\dfrac{a}{b}$ biçiminde yazılabilen sayılardır. Kesirlerle dört işlem, sıralama, ondalık ve devirli ondalık sayılar bu konunun içindedir. TYT'de işlem sorusu olarak ve diğer konuların (problemler, oran-orantı) içinde sürekli karşına çıkar; işlem hızın burada kazanılır.

## Tanım

> [!TANIM]
> $a$ ve $b$ tam sayı ve $b \neq 0$ olmak üzere $\dfrac{a}{b}$ biçiminde yazılabilen sayılara **rasyonel sayı** denir. Rasyonel sayılar kümesi $\mathbb{Q}$ ile gösterilir.

- Her tam sayı rasyoneldir: $5 = \dfrac{5}{1}$.
- $\sqrt{2}$, $\pi$ gibi sayılar rasyonel değildir (irrasyonel).
- Payda hiçbir zaman 0 olamaz.

## Sadeleştirme ve genişletme

Pay ve payda aynı sayıyla (0 hariç) çarpılır ya da bölünürse kesrin değeri değişmez: $\dfrac{12}{18} = \dfrac{2}{3}$.

## Dört işlem

> [!KURAL]
> - **Toplama/çıkarma:** Paydalar eşitlenir, paylar toplanır: $\dfrac{1}{4} + \dfrac{2}{3} = \dfrac{3}{12} + \dfrac{8}{12} = \dfrac{11}{12}$
> - **Çarpma:** Pay paya, payda paydaya: $\dfrac{2}{5} \cdot \dfrac{3}{4} = \dfrac{6}{20} = \dfrac{3}{10}$
> - **Bölme:** İkinci kesir ters çevrilip çarpılır: $\dfrac{2}{3} : \dfrac{4}{9} = \dfrac{2}{3} \cdot \dfrac{9}{4} = \dfrac{3}{2}$

İşlem önceliği: parantez → üs → çarpma/bölme (soldan sağa) → toplama/çıkarma (soldan sağa).

## Merdiven (basamaklı) kesirler

En alttan başlayarak yukarı doğru çözülür.
$$1 + \dfrac{1}{1 + \dfrac{1}{2}} = 1 + \dfrac{1}{\dfrac{3}{2}} = 1 + \dfrac{2}{3} = \dfrac{5}{3}$$

## Sıralama

> [!İPUCU] Hızlı sıralama yolları
> - **Paylar eşitse:** Paydası küçük olan büyüktür: $\dfrac{5}{7} > \dfrac{5}{9}$
> - **Paydalar eşitse:** Payı büyük olan büyüktür.
> - **Pay ile payda arasındaki fark eşitse** ($\dfrac{7}{8}, \dfrac{8}{9}, \dfrac{9}{10}$): 1'e uzaklıklarına bak. $1 - \dfrac{7}{8} = \dfrac{1}{8}$ en uzak olduğu için en küçük odur.
> - Diğer durumlarda çapraz çarpım yap ya da ondalığa çevir.

Pozitif ve 1'den küçük kesirlerde "pay ile paydaya aynı sayı eklenirse kesir büyür"; 1'den büyük kesirlerde küçülür.

## Ondalık sayılar

- Virgülden sonraki basamak sayısı kadar sıfırla kesre çevrilir: $0{,}25 = \dfrac{25}{100} = \dfrac{1}{4}$
- Çarpmada virgülden sonraki basamak sayıları toplanır: $0{,}3 \cdot 0{,}02 = 0{,}006$
- Bölmede pay ve payda 10'un aynı kuvvetiyle genişletilir: $\dfrac{0{,}6}{0{,}03} = \dfrac{60}{3} = 20$

## Devirli ondalık sayılar

Virgülden sonra bir veya daha fazla rakamın sürekli tekrar ettiği sayılardır. $0{,}333\ldots = 0{,}\overline{3}$.

> [!FORMÜL] Devirli ondalığı kesre çevirme
> $$\text{kesir} = \frac{\text{sayının tamamı} - \text{devretmeyen kısım}}{\text{devreden basamak kadar 9, devretmeyen basamak kadar 0}}$$

| Sayı | Hesap | Kesir |
|---|---|---|
| $0{,}\overline{3}$ | $\dfrac{3 - 0}{9}$ | $\dfrac{1}{3}$ |
| $1{,}\overline{2}$ | $\dfrac{12 - 1}{9}$ | $\dfrac{11}{9}$ |
| $0{,}1\overline{2}$ | $\dfrac{12 - 1}{90}$ | $\dfrac{11}{90}$ |
| $2{,}\overline{45}$ | $\dfrac{245 - 2}{99}$ | $\dfrac{243}{99} = \dfrac{27}{11}$ |

> [!DİKKAT]
> - $0{,}\overline{9} = 1$'dir. $\dfrac{9 - 0}{9} = 1$.
> - Paydadaki 0'ların sayısı, virgülden sonra **devretmeyen** basamak sayısıdır; tam kısmı sayma.
> - Kesirleri toplarken payları ve paydaları ayrı ayrı toplama: $\dfrac{1}{2} + \dfrac{1}{3} \neq \dfrac{2}{5}$.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> $a = \dfrac{7}{8}$, $b = \dfrac{8}{9}$, $c = \dfrac{9}{10}$ sayılarını sıralayınız.

> [!ÇÖZÜM]
> 1'e uzaklıklar: $\dfrac{1}{8} > \dfrac{1}{9} > \dfrac{1}{10}$. 1'e en uzak olan en küçüktür: $a < b < c$.

> [!ÖRNEK] Örnek 2
> $2{,}\overline{4} + 0{,}\overline{5}$ işleminin sonucu kaçtır?

> [!ÇÖZÜM]
> $2{,}\overline{4} = \dfrac{24 - 2}{9} = \dfrac{22}{9}$, $0{,}\overline{5} = \dfrac{5}{9}$. Toplam $\dfrac{27}{9} = 3$.

> [!ÖRNEK] Örnek 3
> $\dfrac{0{,}12}{0{,}004} + \dfrac{1{,}5}{0{,}3}$ işleminin sonucu kaçtır?

> [!ÇÖZÜM]
> $\dfrac{0{,}12}{0{,}004} = \dfrac{120}{4} = 30$ ve $\dfrac{1{,}5}{0{,}3} = \dfrac{15}{3} = 5$. Toplam 35.

> [!ÖRNEK] Örnek 4
> $\left(1 - \dfrac{1}{2}\right)\left(1 - \dfrac{1}{3}\right)\left(1 - \dfrac{1}{4}\right) \cdots \left(1 - \dfrac{1}{10}\right)$ çarpımı kaçtır?

> [!ÇÖZÜM]
> $\dfrac{1}{2} \cdot \dfrac{2}{3} \cdot \dfrac{3}{4} \cdots \dfrac{9}{10}$. Ardışık paylar ve paydalar sadeleşir, geriye $\dfrac{1}{10}$ kalır.

## Özet

> [!ÖZET]
> - Toplamada payda eşitle; bölmede ikinciyi ters çevir.
> - Merdiven kesirleri alttan çöz.
> - Devirli ondalık: (tamamı − devretmeyen) / (devreden kadar 9, devretmeyen kadar 0).
> - Sıralamada önce kısa yolları dene: eşit pay, eşit payda, 1'e uzaklık.
`,

  "tyt-matematik/basit-esitsizlikler": String.raw`
Eşitsizlikler, bir bilinmeyenin tek bir değer yerine bir **aralıkta** olduğunu anlatır. TYT'de aralık bulma, iki değişkenli ifadenin en büyük/en küçük değeri ve tam sayı çözüm sayısı sorulur. Kuralların çoğu denklemle aynıdır; tek kritik fark **negatif sayıyla çarpınca yönün değişmesi**dir.

## Semboller

| Sembol | Okunuşu | Sayı doğrusunda uç nokta |
|---|---|---|
| $<$ | küçüktür | içi boş daire (dahil değil) |
| $\leq$ | küçük eşittir | dolu daire (dahil) |
| $>$ | büyüktür | içi boş daire |
| $\geq$ | büyük eşittir | dolu daire |

$-2 \leq x < 3$ eşitsizliği sayı doğrusunda şöyle gösterilir:

~~~sayidogrusu
[-2, 3)
~~~

## Temel kurallar

> [!KURAL]
> - Eşitsizliğin her iki yanına aynı sayı eklenebilir/çıkarılabilir; yön değişmez.
> - Pozitif bir sayıyla çarpılır/bölünürse yön **değişmez**.
> - Negatif bir sayıyla çarpılır/bölünürse yön **değişir**: $-2x < 6 \Rightarrow x > -3$.
> - Aynı yönlü iki eşitsizlik **taraf tarafa toplanabilir**.
> - Eşitsizlikler taraf tarafa **çıkarılmaz**; çıkarılacak olanı $-1$ ile çarpıp toplarsın.

## İki değişkenli ifadelerin aralığı

$-2 < x < 3$ ve $1 < y < 4$ ise $2x - y$'nin aralığını bulalım:

- $2x$: $-4 < 2x < 6$
- $-y$: $-4 < -y < -1$ (yön değişti)
- Topla: $-8 < 2x - y < 5$

> [!İPUCU] Çarpım ve kare
> - $x \cdot y$ aralığı için uç değerlerin dört çarpımına bakılır; en küçüğü ve en büyüğü aralığın uçlarıdır.
> - $x^2$'nin aralığında $x$'in 0'ı içerip içermediğine dikkat et. $-2 < x < 3$ ise $0 \leq x^2 < 9$ olur, $4 < x^2 < 9$ değil.

## Negatif sayılarla sıralama

$a < b < 0$ ise:

- $a^2 > b^2$ (ör. $a = -3$, $b = -2$: $9 > 4$)
- $\dfrac{1}{a} > \dfrac{1}{b}$ (ör. $-\dfrac{1}{3} > -\dfrac{1}{2}$)
- $a^3 < b^3$ (tek kuvvet sıralamayı korur)

> [!DİKKAT]
> - Bir değişkenin işaretini bilmeden eşitsizliği o değişkenle çarpma ya da bölme.
> - "Tam sayı" ile "gerçek sayı" farkına bak: $-2 < x < 3$ için tam sayı değerleri $-1, 0, 1, 2$'dir; uç noktalar dahil değil.
> - Kareye ya da tersine geçerken işaret aralığını kontrol et.

## Sınavda nasıl sorulur?

- Verilen aralıklardan bir ifadenin en büyük/en küçük **tam sayı** değeri sorulur.
- Sıralama verilip ($a < b < 0 < c$) bir ifadenin işareti sorulur.
- Eşitsizliği sağlayan tam sayıların toplamı ya da sayısı istenir.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> $3 - 2x \geq -5$ eşitsizliğini sağlayan en büyük tam sayı kaçtır?

> [!ÇÖZÜM]
> $-2x \geq -8$. $-2$ ile bölünce yön değişir: $x \leq 4$. En büyük tam sayı 4.

> [!ÖRNEK] Örnek 2
> $-2 < x < 3$ ve $1 < y < 4$ olduğuna göre $x \cdot y$ hangi aralıktadır?

> [!ÇÖZÜM]
> Uç çarpımlar: $(-2)(1) = -2$, $(-2)(4) = -8$, $3 \cdot 1 = 3$, $3 \cdot 4 = 12$. En küçük $-8$, en büyük 12: $-8 < xy < 12$.

> [!ÖRNEK] Örnek 3
> $-1 \leq 2x + 3 < 9$ eşitsizliğini sağlayan tam sayıların toplamı kaçtır?

> [!ÇÖZÜM]
> 3 çıkar: $-4 \leq 2x < 6$; 2'ye böl: $-2 \leq x < 3$. Tam sayılar $-2, -1, 0, 1, 2$; toplam 0.

> [!ÖRNEK] Örnek 4
> $x$ ve $y$ tam sayı, $-3 < x < 2$ ve $-1 < y < 5$ olduğuna göre $x^2 - y$ en az kaçtır?

> [!ÇÖZÜM]
> En küçük değer için $x^2$ en küçük, $y$ en büyük olmalı. $x = 0 \Rightarrow x^2 = 0$; $y$'nin en büyük tam sayı değeri 4. Cevap $0 - 4 = -4$.

## Özet

> [!ÖZET]
> - Negatifle çarpınca/bölünce yön değişir.
> - Eşitsizlikler toplanır, çıkarılmaz.
> - Çarpımda uç değerlerin dört çarpımına bak; karede 0'ı unutma.
> - Tam sayı sorularında uç noktaların dahil olup olmadığını kontrol et.
`,

  "tyt-matematik/mutlak-deger": String.raw`
Mutlak değer, bir sayının sayı doğrusunda **0'a olan uzaklığıdır**; bu yüzden hiçbir zaman negatif olamaz. TYT'de mutlak değerli denklem, eşitsizlik ve işaret incelemesiyle sadeleştirme soruları çıkar. "Mutlak değer = uzaklık" fikrini oturtan öğrenci soruların çoğunu çizimle çözer.

## Tanım

> [!TANIM]
> $$|x| = \begin{cases} x, & x \geq 0 \\ -x, & x < 0 \end{cases}$$
> $|5| = 5$, $|-5| = 5$, $|0| = 0$.

$|x - a|$ ifadesi, sayı doğrusunda $x$ ile $a$ arasındaki uzaklıktır. Örneğin $|x - 3|$, $x$'in 3'e uzaklığıdır.

## Özellikler

> [!KURAL]
> - $|x| \geq 0$ ve $|x| = |-x|$
> - $|a \cdot b| = |a| \cdot |b|$, $\left|\dfrac{a}{b}\right| = \dfrac{|a|}{|b|}$
> - $|a - b| = |b - a|$
> - $|a + b| \leq |a| + |b|$ (üçgen eşitsizliği)
> - $\sqrt{x^2} = |x|$

## İçeriğin işaretine göre mutlaktan çıkarma

Mutlak değerin içi **pozitif ya da sıfırsa** aynen, **negatifse** başına eksi koyarak çıkar.

$a < 0 < b$ ise $|a| + |b - a| - |b|$:

- $a < 0 \Rightarrow |a| = -a$
- $b - a > 0 \Rightarrow |b - a| = b - a$
- $b > 0 \Rightarrow |b| = b$

Sonuç: $-a + b - a - b = -2a$.

## Mutlak değerli denklemler

> [!KURAL]
> $|x| = a$ denkleminde:
> - $a > 0$ ise $x = a$ veya $x = -a$ (iki çözüm)
> - $a = 0$ ise $x = 0$
> - $a < 0$ ise çözüm yoktur

$|2x - 3| = 7 \Rightarrow 2x - 3 = 7$ veya $2x - 3 = -7 \Rightarrow x = 5$ veya $x = -2$.

## Mutlak değerli eşitsizlikler

> [!KURAL] $a > 0$ için
> - $|x| < a \iff -a < x < a$ (0'a uzaklığı $a$'dan az)
> - $|x| > a \iff x < -a$ veya $x > a$

$|x - 2| \geq 3$ eşitsizliğinin çözümü: $x - 2 \leq -3$ veya $x - 2 \geq 3$, yani $x \leq -1$ veya $x \geq 5$.

~~~sayidogrusu
(-∞, -1]
[5, ∞)
~~~

## İki mutlak değerin toplamı

$|x - a| + |x - b|$ ifadesi, $x$'in $a$'ya ve $b$'ye uzaklıklarının toplamıdır.

> [!İPUCU]
> $|x - a| + |x - b|$ ifadesinin **en küçük değeri** $|a - b|$'dir ve $x$, $a$ ile $b$ arasındayken elde edilir. $|x + 2| + |x - 4|$'ün en küçük değeri $4 - (-2) = 6$'dır.

> [!DİKKAT]
> - $|a + b| = |a| + |b|$ her zaman doğru değildir: $|3 + (-5)| = 2$ ama $|3| + |-5| = 8$.
> - $|x| = -3$ gibi negatif bir sayıya eşit olan mutlak değer denkleminin çözümü yoktur.
> - $\sqrt{x^2} = x$ değil, $|x|$'tir.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> $|2x - 3| = 7$ denkleminin köklerinin toplamı kaçtır?

> [!ÇÖZÜM]
> Kökler 5 ve $-2$; toplam 3.

> [!ÖRNEK] Örnek 2
> $|x - 2| < 3$ eşitsizliğini sağlayan kaç tam sayı vardır?

> [!ÇÖZÜM]
> $-3 < x - 2 < 3 \Rightarrow -1 < x < 5$. Tam sayılar $0, 1, 2, 3, 4$: 5 tane.

> [!ÖRNEK] Örnek 3
> $1 < x < 3$ olmak üzere $|x - 1| + |x - 3|$ ifadesinin değeri kaçtır?

> [!ÇÖZÜM]
> $x - 1 > 0 \Rightarrow |x - 1| = x - 1$; $x - 3 < 0 \Rightarrow |x - 3| = 3 - x$. Toplam $x - 1 + 3 - x = 2$.

> [!ÖRNEK] Örnek 4
> $|x - 5| = 2x - 1$ denklemini çözünüz.

> [!ÇÖZÜM]
> Sağ taraf negatif olamaz: $2x - 1 \geq 0 \Rightarrow x \geq \dfrac{1}{2}$.
> 1. durum: $x - 5 = 2x - 1 \Rightarrow x = -4$. Şartı sağlamıyor.
> 2. durum: $x - 5 = -(2x - 1) \Rightarrow 3x = 6 \Rightarrow x = 2$. Şartı sağlıyor.
> Çözüm $x = 2$. Kontrol: $|2 - 5| = 3 = 2 \cdot 2 - 1$.

## Özet

> [!ÖZET]
> - Mutlak değer = uzaklık; asla negatif değildir.
> - İçi negatifse başına eksi koyarak çıkar.
> - $|x| < a$: arasında; $|x| > a$: dışında.
> - Sağ tarafında değişken olan denklemlerde bulduğun kökleri mutlaka kontrol et.
`,

  "tyt-matematik/carpanlara-ayirma": String.raw`
Çarpanlara ayırma, bir ifadeyi daha basit ifadelerin çarpımı olarak yazmaktır. Rasyonel ifadeleri sadeleştirmek, denklemleri çözmek ve büyük sayılarla pratik hesap yapmak için kullanılır. TYT'de doğrudan sadeleştirme sorusu olarak çıkar; AYT'de polinom, limit ve türev sorularının neredeyse hepsinin içinde gizlidir.

## Ortak çarpan parantezine alma

Her terimde ortak olan çarpan dışarı alınır:
$$6x^2 - 9x = 3x(2x - 3) \qquad ab + ac = a(b + c)$$

**Gruplama:** Dört terimli ifadelerde ikişerli grup yapılır.
$$ax + ay + bx + by = a(x + y) + b(x + y) = (a + b)(x + y)$$

## Özdeşlikler

> [!FORMÜL] Bilmen gereken özdeşlikler
> - İki kare farkı: $a^2 - b^2 = (a - b)(a + b)$
> - Tam kare: $(a + b)^2 = a^2 + 2ab + b^2$ ve $(a - b)^2 = a^2 - 2ab + b^2$
> - Küp farkı: $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$
> - Küp toplamı: $a^3 + b^3 = (a + b)(a^2 - ab + b^2)$
> - $(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$

Özdeşliklerden türeyen ve çok sorulan ilişkiler:

- $a^2 + b^2 = (a + b)^2 - 2ab$
- $a^3 + b^3 = (a + b)^3 - 3ab(a + b)$
- $x^2 + \dfrac{1}{x^2} = \left(x - \dfrac{1}{x}\right)^2 + 2 = \left(x + \dfrac{1}{x}\right)^2 - 2$

## $x^2 + bx + c$ biçimindeki üç terimliler

Çarpımı $c$, toplamı $b$ olan iki sayı bulunur.
$$x^2 - 5x + 6 = (x - 2)(x - 3) \quad \text{çünkü } (-2)(-3) = 6,\; (-2) + (-3) = -5$$

## $ax^2 + bx + c$ biçimindeki üç terimliler

Çapraz (kesişme) yöntemi: $ax^2$'yi ve $c$'yi çarpanlarına ayırıp çapraz çarpımların toplamının $bx$ etmesini sağlarız.

$2x^2 + x - 3$: $2x^2 = 2x \cdot x$, $-3 = 3 \cdot (-1)$. Çapraz: $2x \cdot (-1) + x \cdot 3 = x$. Sonuç $(2x + 3)(x - 1)$.

Kontrol: $(2x + 3)(x - 1) = 2x^2 - 2x + 3x - 3 = 2x^2 + x - 3$.

## Pratik hesaplama

> [!İPUCU]
> - $101^2 - 99^2 = (101 - 99)(101 + 99) = 2 \cdot 200 = 400$
> - $49 \cdot 51 = (50 - 1)(50 + 1) = 2500 - 1 = 2499$
> - $998^2 = (1000 - 2)^2 = 1000000 - 4000 + 4 = 996004$

## Rasyonel ifadeleri sadeleştirme

Pay ve payda çarpanlarına ayrılır, **ortak çarpanlar** sadeleşir. Sadece çarpım halindeki ifadeler sadeleşebilir; toplam halindeki terimler sadeleştirilemez.
$$\frac{x^2 - 9}{x^2 + x - 6} = \frac{(x - 3)(x + 3)}{(x + 3)(x - 2)} = \frac{x - 3}{x - 2}$$

> [!DİKKAT]
> - $\dfrac{x + 3}{x} \neq 3$. Toplam halindeki $x$ sadeleşmez.
> - $(a + b)^2 \neq a^2 + b^2$. Ortadaki $2ab$ terimini unutma.
> - $a^2 + b^2$ gerçek sayılarda çarpanlarına ayrılmaz.

## Sınavda nasıl sorulur?

- Kesirli bir ifade verilir, sadeleşmiş hali istenir.
- $a + b$ ve $ab$ verilir; $a^2 + b^2$, $a^3 + b^3$, $(a - b)^2$ gibi ifadeler sorulur.
- Büyük sayılarla yapılacak bir işlemin kısa yoldan sonucu istenir.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> $a + b = 5$ ve $ab = 3$ olduğuna göre $a^2 + b^2$ ve $a^3 + b^3$ kaçtır?

> [!ÇÖZÜM]
> $a^2 + b^2 = 25 - 2 \cdot 3 = 19$.
> $a^3 + b^3 = 5^3 - 3 \cdot 3 \cdot 5 = 125 - 45 = 80$.

> [!ÖRNEK] Örnek 2
> $x - \dfrac{1}{x} = 3$ olduğuna göre $x^2 + \dfrac{1}{x^2}$ kaçtır?

> [!ÇÖZÜM]
> Her iki tarafın karesi: $x^2 - 2 + \dfrac{1}{x^2} = 9 \Rightarrow x^2 + \dfrac{1}{x^2} = 11$.

> [!ÖRNEK] Örnek 3
> $\dfrac{x^3 - 8}{x^2 - 4}$ ifadesinin sadeleşmiş hali nedir?

> [!ÇÖZÜM]
> $x^3 - 8 = (x - 2)(x^2 + 2x + 4)$, $x^2 - 4 = (x - 2)(x + 2)$.
> Sonuç: $\dfrac{x^2 + 2x + 4}{x + 2}$.

> [!ÖRNEK] Örnek 4
> $\dfrac{2023^2 - 2022^2}{4045}$ işleminin sonucu kaçtır?

> [!ÇÖZÜM]
> İki kare farkı: $(2023 - 2022)(2023 + 2022) = 1 \cdot 4045$. Sonuç 1.

## Özet

> [!ÖZET]
> - Önce ortak çarpan, sonra özdeşlik, sonra üç terimli.
> - $a^2 - b^2 = (a - b)(a + b)$ en çok kullanılan özdeşliktir.
> - $a + b$ ve $ab$ verildiğinde $a^2 + b^2 = (a + b)^2 - 2ab$.
> - Sadece çarpanlar sadeleşir, terimler sadeleşmez.
`,
};
