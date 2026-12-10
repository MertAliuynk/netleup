// Elle yazılmış konu anlatımları. Anahtar: "<ders-slug>/<konu-slug>"
// String.raw kullanıyoruz ki LaTeX'teki ters eğik çizgiler bozulmasın.
// Ders ders dosyalar: lessons/ klasörü. Grafik/kod blokları için ``` yerine ~~~ kullanılır
// (String.raw içinde ters tırnak yazılamaz).

import { tytMatematik } from "./lessons/tyt-matematik";
import { tytGeometri1 } from "./lessons/tyt-geometri-1";
import { tytGeometri2 } from "./lessons/tyt-geometri-2";
import { tytTurkce1 } from "./lessons/tyt-turkce-1";
import { tytTurkce2 } from "./lessons/tyt-turkce-2";
import { tytFizik1 } from "./lessons/tyt-fizik-1";
import { tytFizik2 } from "./lessons/tyt-fizik-2";
import { tytKimya1 } from "./lessons/tyt-kimya-1";
import { tytKimya2 } from "./lessons/tyt-kimya-2";
import { tytBiyoloji1 } from "./lessons/tyt-biyoloji-1";
import { tytBiyoloji2 } from "./lessons/tyt-biyoloji-2";
import { tytTarih1 } from "./lessons/tyt-tarih-1";
import { tytTarih2 } from "./lessons/tyt-tarih-2";
import { tytCografya1 } from "./lessons/tyt-cografya-1";
import { tytCografya2 } from "./lessons/tyt-cografya-2";
import { tytFelsefe1 } from "./lessons/tyt-felsefe-1";
import { tytFelsefe2 } from "./lessons/tyt-felsefe-2";
import { tytDin } from "./lessons/tyt-din";
import { aytMatematik1 } from "./lessons/ayt-matematik-1";
import { aytMatematik2 } from "./lessons/ayt-matematik-2";
import { aytMatematik3 } from "./lessons/ayt-matematik-3";
import { aytMatematik4 } from "./lessons/ayt-matematik-4";
import { aytFizik1 } from "./lessons/ayt-fizik-1";
import { aytFizik2 } from "./lessons/ayt-fizik-2";
import { aytFizik3 } from "./lessons/ayt-fizik-3";
import { aytKimya1 } from "./lessons/ayt-kimya-1";
import { aytKimya2 } from "./lessons/ayt-kimya-2";
import { aytKimya3 } from "./lessons/ayt-kimya-3";
import { aytBiyoloji1 } from "./lessons/ayt-biyoloji-1";
import { aytBiyoloji2 } from "./lessons/ayt-biyoloji-2";
import { aytBiyoloji3 } from "./lessons/ayt-biyoloji-3";
import { aytEdebiyat1 } from "./lessons/ayt-edebiyat-1";
import { aytEdebiyat2 } from "./lessons/ayt-edebiyat-2";
import { aytGeometri1 } from "./lessons/ayt-geometri-1";
import { aytGeometri2 } from "./lessons/ayt-geometri-2";
import { aytTarih1 } from "./lessons/ayt-tarih-1";
import { aytTarih2 } from "./lessons/ayt-tarih-2";
import { aytTarih3 } from "./lessons/ayt-tarih-3";
import { aytCografya1 } from "./lessons/ayt-cografya-1";
import { aytCografya2 } from "./lessons/ayt-cografya-2";
import { aytFelsefeGrubu1 } from "./lessons/ayt-felsefe-grubu-1";
import { aytFelsefeGrubu2 } from "./lessons/ayt-felsefe-grubu-2";
import { aytDin } from "./lessons/ayt-din";

const base: Record<string, string> = {
  "tyt-matematik/temel-kavramlar": String.raw`
## Sayı kümeleri

| Küme | Gösterim | Elemanlar |
|---|---|---|
| Rakamlar | | 0, 1, 2, ..., 9 (10 tane) |
| Doğal sayılar | $\mathbb{N}$ | 0, 1, 2, 3, ... |
| Sayma sayıları | $\mathbb{N}^+$ | 1, 2, 3, ... |
| Tam sayılar | $\mathbb{Z}$ | ..., −2, −1, 0, 1, 2, ... |
| Rasyonel sayılar | $\mathbb{Q}$ | $\frac{a}{b}$ şeklinde yazılabilen sayılar ($b \neq 0$) |
| Reel sayılar | $\mathbb{R}$ | Sayı doğrusundaki bütün sayılar |

**0 bir tam sayıdır ama ne pozitif ne negatiftir.** Sorularda "pozitif tam sayı" deniyorsa 0 dahil değildir.

## Tek ve çift sayılar

Çift sayılar 2 ile tam bölünür: $2k$. Tek sayılar: $2k + 1$.

| İşlem | Sonuç |
|---|---|
| Tek ± Tek | Çift |
| Çift ± Çift | Çift |
| Tek ± Çift | Tek |
| Tek · Tek | Tek |
| Çift · herhangi bir sayı | Çift |

Bir çarpımın tek olması için **bütün çarpanların tek** olması gerekir. Tek bir çift çarpan bile sonucu çift yapar.

## Ardışık sayılar

- Ardışık sayıların toplamı: $\text{(terim sayısı)} \cdot \text{(ortanca terim)}$
- $1 + 2 + \dots + n = \dfrac{n(n+1)}{2}$
- $2 + 4 + \dots + 2n = n(n+1)$
- $1 + 3 + \dots + (2n-1) = n^2$

Ardışık üç tek sayının toplamı 63 ise ortanca sayı $63 / 3 = 21$, sayılar 19, 21, 23'tür.

## Asal sayılar

1'den ve kendisinden başka pozitif böleni olmayan, 1'den büyük doğal sayılardır: 2, 3, 5, 7, 11, 13, ...

- **1 asal değildir.**
- **2, tek çift asal sayıdır.**
- İki basamaklı en küçük asal 11, en büyük asal 97'dir.

**Aralarında asal:** 1'den başka ortak böleni olmayan sayılar. 8 ile 15 asal değildir ama aralarında asaldır.

## Rakam soruları

"Birbirinden farklı rakamlar" ifadesi gördüğünde aynı rakamı iki kez kullanamazsın. En büyük toplamı isteyen sorularda en büyük rakamlardan başla (9, 8, 7, ...), en küçükte ise 0'ı unutma (eğer sayının ilk basamağı değilse).

## Dikkat

- "Pozitif" ve "doğal sayı" farkı: doğal sayılar 0'ı içerir, pozitif tam sayılar içermez.
- Eşitsizliklerle verilen aralıklarda uç noktaların dahil olup olmadığına bak: $-3 < x < 4$ ise $x = -3$ ve $x = 4$ dahil **değildir**.
- Negatif sayılarla çalışırken "en büyük" ve "en küçük" ters dönebilir: −2, −7'den büyüktür.

## Özet

Bu konu diğer bütün konuların temeli. Tek-çift tablosunu, ardışık sayı formüllerini ve asal sayıların özel durumlarını (1 asal değil, 2 tek çift asal) ezbere bilmelisin.
`,

  "tyt-matematik/bolme-ve-bolunebilme": String.raw`
## Bölme algoritması

$$A = B \cdot C + K \qquad (0 \le K < B)$$

Burada $A$ bölünen, $B$ bölen, $C$ bölüm, $K$ kalandır. **Kalan her zaman bölenden küçüktür.**

Örnek: Bir sayı 7 ile bölündüğünde kalan 5 ise sayı $7k + 5$ şeklindedir.

## Ardışık bölme

$A = 7B + 5$ ve $B = 4C + 3$ ise $A$'yı $C$ cinsinden yazabilirsin:

$$A = 7(4C + 3) + 5 = 28C + 26$$

Yani $A$'nın 28 ile bölümünden kalan 26'dır.

## Bölünebilme kuralları

| Sayı | Kural |
|---|---|
| 2 | Son rakam çift |
| 3 | Rakamlar toplamı 3'ün katı |
| 4 | Son iki basamağın oluşturduğu sayı 4'ün katı |
| 5 | Son rakam 0 veya 5 |
| 8 | Son üç basamak 8'in katı |
| 9 | Rakamlar toplamı 9'un katı |
| 10 | Son rakam 0 |
| 11 | Sağdan başlayarak rakamlara +, −, +, ... işaretleri verilip toplandığında sonuç 11'in katı |

**Birleşik kurallar:** 6 ile bölünme için hem 2 hem 3; 12 için hem 3 hem 4; 15 için hem 3 hem 5; 36 için hem 4 hem 9 kuralı sağlanmalı. Kullanılan sayılar **aralarında asal** olmalı (12 için "2 ve 6" kullanılmaz).

## Kalan bulma

Kalan, toplama ve çarpmaya "taşınır":

- $A$'nın 6 ile bölümünden kalan 4 ise $3A$'nın 6 ile bölümünden kalan, $3 \cdot 4 = 12$'nin 6 ile bölümünden kalandır, yani **0**.
- Kalanı bulduktan sonra bölenden büyükse bir kez daha böl.

## Aralıkta kat sayma

1'den $n$'ye kadar $k$'nin kat sayısı: $\left\lfloor \dfrac{n}{k} \right\rfloor$ (tam kısım).

"4 ile bölünüp 6 ile bölünmeyen" sayıları sayarken: 4'ün katlarından, hem 4'e hem 6'ya bölünenleri yani **EKOK(4, 6) = 12**'nin katlarını çıkar.

## Dikkat

- Kalan negatif olamaz ve bölenden küçük olmalı.
- Rakam bilinmeyenli sorularda her bilinmeyenin 0-9 arasında olduğunu unutma; ilk basamak 0 olamaz.
- Son rakam için iki seçenek varsa (5 ile bölünmede 0 veya 5) **ikisini de** ayrı ayrı dene.

## Örnek

Dört basamaklı $5a2b$ sayısı 5 ve 9 ile tam bölünüyor. $a$'nın alabileceği değerler toplamı kaçtır?

- 5 ile bölünme: $b = 0$ veya $b = 5$.
- $b = 0$: rakamlar toplamı $7 + a$, 9'un katı olmalı, $a = 2$.
- $b = 5$: rakamlar toplamı $12 + a$, $a = 6$.

Cevap: $2 + 6 = 8$.
`,

  "tyt-matematik/uslu-sayilar": String.raw`
## Tanım

$a^n = \underbrace{a \cdot a \cdots a}_{n \text{ tane}}$. Burada $a$ taban, $n$ üstür.

- $a^0 = 1$ ($a \neq 0$)
- $a^1 = a$
- $a^{-n} = \dfrac{1}{a^n}$

## İşaret

- Negatif sayının **çift** kuvveti pozitif: $(-2)^4 = 16$
- Negatif sayının **tek** kuvveti negatif: $(-2)^3 = -8$
- **Parantez önemli:** $-2^4 = -16$ ama $(-2)^4 = 16$. Parantez yoksa üs sadece 2'ye uygulanır.

## İşlem kuralları

| Kural | Örnek |
|---|---|
| $a^m \cdot a^n = a^{m+n}$ | $2^3 \cdot 2^5 = 2^8$ |
| $\dfrac{a^m}{a^n} = a^{m-n}$ | $\dfrac{3^7}{3^2} = 3^5$ |
| $(a^m)^n = a^{m \cdot n}$ | $(5^2)^3 = 5^6$ |
| $a^n \cdot b^n = (ab)^n$ | $2^4 \cdot 5^4 = 10^4$ |

## Tabanları eşitlemek

Farklı tabanlar aynı sayının kuvvetiyse önce tabanları eşitle:

$$\frac{3^5 \cdot 9^2}{27^2} = \frac{3^5 \cdot 3^4}{3^6} = 3^3 = 27$$

## Üslü denklemler

Tabanlar eşitse üsler eşittir: $2^{x+3} = 64 = 2^6 \Rightarrow x + 3 = 6 \Rightarrow x = 3$.

## Toplama: ortak parantez

Üslü sayılar **toplanırken üsler toplanmaz.**

$$2^{10} + 2^{10} + 2^{10} + 2^{10} = 4 \cdot 2^{10} = 2^2 \cdot 2^{10} = 2^{12}$$

$$3^{x+2} - 3^x = 3^x(9 - 1) = 8 \cdot 3^x$$

## Sıralama

- Tabanlar aynı ve 1'den büyükse: üssü büyük olan büyüktür.
- Üsler aynıysa: tabanı büyük olan büyüktür (pozitif tabanlarda).
- İkisi de farklıysa: ortak üs veya ortak taban bul. Örn. $2^{30}$ ile $3^{20}$: $2^{30} = 8^{10}$, $3^{20} = 9^{10}$, yani $3^{20}$ daha büyük.

## Dikkat

- En sık hata: $a^m + a^n$'yi $a^{m+n}$ sanmak. Toplamada kural yok, ortak paranteze al.
- $0 < a < 1$ ise kuvvet arttıkça sayı **küçülür**: $(0{,}5)^2 = 0{,}25$.
`,

  "tyt-matematik/koklu-sayilar": String.raw`
## Tanım

$\sqrt[n]{a^m} = a^{m/n}$. Kareköklerde $n = 2$ yazılmaz: $\sqrt{a}$.

- Çift dereceli kökün içi negatif olamaz: $\sqrt{-4}$ reel sayı değildir.
- $\sqrt{a^2} = |a|$ (mutlak değer!). Örn. $\sqrt{(-3)^2} = 3$.

## Kök dışına çıkarma

Kökün içindeki sayıyı **tam kare çarpan** ile ayır:

$$\sqrt{50} = \sqrt{25 \cdot 2} = 5\sqrt{2}, \qquad \sqrt{72} = \sqrt{36 \cdot 2} = 6\sqrt{2}$$

Kök içine alırken sayının karesi alınır: $3\sqrt{2} = \sqrt{18}$.

## Toplama ve çıkarma

Sadece **kök içleri aynı** olan terimler toplanır:

$$\sqrt{50} + \sqrt{18} - \sqrt{8} = 5\sqrt{2} + 3\sqrt{2} - 2\sqrt{2} = 6\sqrt{2}$$

$\sqrt{2} + \sqrt{3} \neq \sqrt{5}$. Bu, en sık yapılan hatadır.

## Çarpma ve bölme

$$\sqrt{a} \cdot \sqrt{b} = \sqrt{ab}, \qquad \frac{\sqrt{a}}{\sqrt{b}} = \sqrt{\frac{a}{b}}$$

## Paydayı rasyonel yapma

- $\dfrac{6}{\sqrt{3}} = \dfrac{6\sqrt{3}}{3} = 2\sqrt{3}$
- Payda $\sqrt{a} - \sqrt{b}$ ise **eşleniği** $\sqrt{a} + \sqrt{b}$ ile genişlet:

$$\frac{1}{\sqrt{5} - \sqrt{3}} = \frac{\sqrt{5} + \sqrt{3}}{5 - 3} = \frac{\sqrt{5} + \sqrt{3}}{2}$$

## Ondalık sayıların kökü

Virgülden sonraki basamak sayısı çift olmalı: $\sqrt{0{,}09} = 0{,}3$, $\sqrt{0{,}0016} = 0{,}04$.

## Sıralama

Dereceleri farklı kökleri karşılaştırırken **derecelerin EKOK'una** göre aynı dereceye getir:

$a = \sqrt{3}$, $b = \sqrt[3]{4}$, $c = \sqrt[6]{30}$ için 6. kuvvetler: $a^6 = 27$, $b^6 = 16$, $c^6 = 30$. Sıralama: $b < a < c$.

## Dikkat

- $\sqrt{x}$ içeren denklemlerde bulduğun sonucu mutlaka yerine koyarak kontrol et.
- $\sqrt{a + b} \neq \sqrt{a} + \sqrt{b}$.
`,

  "tyt-matematik/yas-problemleri": String.raw`
## Temel fikir

Yaş problemlerinde üç kural her şeyi çözer:

1. **İki kişi arasındaki yaş farkı hiçbir zaman değişmez.**
2. $t$ yıl geçince **herkes** $t$ yaş büyür.
3. $n$ kişinin yaşları toplamı $t$ yılda $n \cdot t$ artar.

## Değişken seçimi

Genelde küçük olanın yaşına $x$ de. "Annenin yaşı kızının yaşının 4 katı" ise kız $x$, anne $4x$.

| | Şimdi | 6 yıl sonra |
|---|---|---|
| Kız | $x$ | $x + 6$ |
| Anne | $4x$ | $4x + 6$ |

Tablo kurmak hata yapmanı engeller.

## Örnek 1

Annenin yaşı kızının yaşının 4 katı. 6 yıl sonra annenin yaşı kızının yaşının 2,5 katı olacak. Kız kaç yaşında?

$$4x + 6 = 2{,}5(x + 6) \Rightarrow 4x + 6 = 2{,}5x + 15 \Rightarrow 1{,}5x = 9 \Rightarrow x = 6$$

## Örnek 2: Yaş farkı

Ali 15, babası 43 yaşında. Kaç yıl sonra babanın yaşı Ali'ninkinin 2 katı olur?

Yaş farkı her zaman 28. Babanın yaşı Ali'nin 2 katı olduğunda fark Ali'nin yaşına eşittir, yani Ali 28 yaşında olur. $28 - 15 = 13$ yıl sonra.

## Örnek 3: Toplam yaş

Babanın yaşı iki çocuğunun yaşları toplamından 26 fazla. Kaç yıl sonra eşit olurlar?

Her yıl baba 1, çocukların toplamı 2 yaş artar. Aradaki fark her yıl **1** kapanır. Cevap 26 yıl.

## Dikkat

- "Kaç yıl önce" sorularında çıkarma yapacaksın. Bulduğun yaşın negatif olmamasına dikkat et.
- "Doğduğunda" ifadesi, o kişinin yaşının 0 olduğu anı anlatır. O anda diğer kişinin yaşı aradaki farka eşittir.
- Toplam yaş sorularında kişi sayısını unutma: 3 kişinin toplam yaşı 4 yılda $3 \cdot 4 = 12$ artar.
`,

  "tyt-matematik/yuzde-problemleri": String.raw`
## Temel ifade

Bir sayının **%p**'si: $x \cdot \dfrac{p}{100}$.

- %25 = $\frac{1}{4}$, %20 = $\frac{1}{5}$, %50 = $\frac{1}{2}$, %75 = $\frac{3}{4}$. Bu kesirleri bilmek işlemi hızlandırır.

## Artış ve azalış çarpanları

| Durum | Çarpan |
|---|---|
| %20 artış | $1{,}20$ |
| %35 artış | $1{,}35$ |
| %20 azalış | $0{,}80$ |
| %8 azalış | $0{,}92$ |

**Ardışık değişimlerde çarpanlar çarpılır, yüzdeler toplanmaz.** Önce %20 zam, sonra %20 indirim:

$$1{,}2 \cdot 0{,}8 = 0{,}96$$

Yani fiyat **%4 azalmıştır**, eski haline dönmemiştir.

## Bütünü bulmak

"Bir sayının %25'inin %40'ı 18" ise:

$$x \cdot \frac{25}{100} \cdot \frac{40}{100} = 18 \Rightarrow x \cdot \frac{1}{10} = 18 \Rightarrow x = 180$$

## Yüzde farkı

Bir sınıfta öğrencilerin %40'ı kız ise %60'ı erkektir. Erkekler kızlardan 6 fazlaysa bu fark **%20**'ye karşılık gelir: $0{,}2x = 6 \Rightarrow x = 30$.

## Karışım ile bağlantı

Oranlar değişince miktarları ayrı ayrı hesapla. 40 gramlık %15 tuzlu karışımda $40 \cdot 0{,}15 = 6$ gram tuz vardır. 10 gram tuz eklenirse:

$$\frac{6 + 10}{40 + 10} = \frac{16}{50} = \%32$$

## Dikkat

- "%x zam yapıldı, sonra %x indirim" hiçbir zaman başa döndürmez.
- Yüzde, **neyin** yüzdesi olduğuna bağlıdır: "yeni fiyat üzerinden" mi, "ilk fiyat üzerinden" mi? Soruyu dikkatli oku.
- Karışıma madde eklendiğinde toplam miktar da artar; sadece payı değil, paydayı da güncelle.
`,
};

export const lessons: Record<string, string> = {
  ...base,
  ...tytMatematik,
  ...tytGeometri1,
  ...tytGeometri2,
  ...tytTurkce1,
  ...tytTurkce2,
  ...tytFizik1,
  ...tytFizik2,
  ...tytKimya1,
  ...tytKimya2,
  ...tytBiyoloji1,
  ...tytBiyoloji2,
  ...tytTarih1,
  ...tytTarih2,
  ...tytCografya1,
  ...tytCografya2,
  ...tytFelsefe1,
  ...tytFelsefe2,
  ...tytDin,
  ...aytMatematik1,
  ...aytMatematik2,
  ...aytMatematik3,
  ...aytMatematik4,
  ...aytFizik1,
  ...aytFizik2,
  ...aytFizik3,
  ...aytKimya1,
  ...aytKimya2,
  ...aytKimya3,
  ...aytBiyoloji1,
  ...aytBiyoloji2,
  ...aytBiyoloji3,
  ...aytEdebiyat1,
  ...aytEdebiyat2,
  ...aytGeometri1,
  ...aytGeometri2,
  ...aytTarih1,
  ...aytTarih2,
  ...aytTarih3,
  ...aytCografya1,
  ...aytCografya2,
  ...aytFelsefeGrubu1,
  ...aytFelsefeGrubu2,
  ...aytDin,
};
