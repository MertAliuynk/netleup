// TYT Fizik konu anlatımları (1): Fizik Bilimine Giriş, Madde ve Özellikleri, Hareket ve Kuvvet,
// İş-Güç-Enerji, Isı ve Sıcaklık, Elektrostatik

export const tytFizik1: Record<string, string> = {
  "tyt-fizik/fizik-bilimine-giris": String.raw`
Fizik, madde ve enerji arasındaki etkileşimi inceleyen bilim dalıdır. Bu giriş konusu; fiziğin alt dallarını, temel ve türetilmiş büyüklükleri, skaler ve vektörel büyüklükleri, ölçme ve bilimsel yöntemi kapsar. TYT'de genellikle bir olayın hangi alt dalla ilgili olduğu ya da bir büyüklüğün türü sorulur.

## Fiziğin alt dalları

| Alt dal | İnceleme alanı |
|---|---|
| Mekanik | Hareket, kuvvet, denge |
| Termodinamik | Isı, sıcaklık, enerji dönüşümleri |
| Elektromanyetizma | Elektrik ve manyetizma |
| Optik | Işık ve ışık olayları |
| Katıhal fiziği | Katıların yapısı, yarı iletkenler |
| Atom fiziği | Atomun yapısı ve enerji düzeyleri |
| Nükleer fizik | Çekirdek, radyoaktivite, fisyon-füzyon |
| Yüksek enerji ve plazma fiziği | Temel parçacıklar, plazma hâli |

> [!İPUCU]
> Bir olayı sınıflandırırken **asıl incelenen büyüklüğe** bak: Gökkuşağı oluşumu optik, termos şişesinin ısıyı koruması termodinamik, pusulanın yön göstermesi elektromanyetizma, güneşte enerji üretimi (füzyon) nükleer fiziktir.

## Temel ve türetilmiş büyüklükler

> [!TANIM]
> Uluslararası Birim Sistemi'nde (SI) 7 temel büyüklük vardır:

| Büyüklük | Birim | Sembol |
|---|---|---|
| Uzunluk | metre | m |
| Kütle | kilogram | kg |
| Zaman | saniye | s |
| Elektrik akımı | amper | A |
| Sıcaklık | kelvin | K |
| Madde miktarı | mol | mol |
| Işık şiddeti | kandela | cd |

Temel büyüklüklerden elde edilenler **türetilmiş** büyüklüklerdir: hız (m/s), ivme (m/s²), kuvvet (N = kg·m/s²), enerji (J = N·m), basınç (Pa = N/m²).

## Skaler ve vektörel büyüklükler

> [!KURAL]
> - **Skaler:** Yalnızca sayı ve birimle ifade edilir: kütle, zaman, sıcaklık, enerji, iş, sürat, hacim, özkütle, alınan yol.
> - **Vektörel:** Sayı ve birimin yanında **yön** de gerekir: kuvvet, hız, ivme, yer değiştirme, ağırlık, momentum, elektrik alan.

> [!DİKKAT]
> - **Kütle** skaler, **ağırlık** vektöreldir (yönü Dünya'nın merkezine doğru). Kütle her yerde aynıdır; ağırlık bulunulan yerin çekim ivmesine göre değişir.
> - **İş** ve **enerji** skalerdir, kuvvet vektörel olsa da.

## Bilimsel yöntem

1. Problemin belirlenmesi ve gözlem
2. **Hipotez** kurma (sınanabilir öngörü)
3. Deney ve veri toplama
4. Verilerin analizi ve sonuç
5. Hipotez doğrulanırsa **teori**; evrensel geçerlilik kazanmış, matematiksel olarak ifade edilen ilişkiler **kanun** (yasa)

> [!DİKKAT]
> Teori kanuna dönüşmez; ikisi farklı şeylerdir. Kanun bir olayın **nasıl** gerçekleştiğini, teori **neden** gerçekleştiğini açıklar. Bilimsel bilgi yeni kanıtlarla değişebilir.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> Kütle, hız, enerji, kuvvet ve sıcaklık büyüklüklerinden hangileri vektöreldir?

> [!ÇÖZÜM]
> Hız ve kuvvet. Kütle, enerji ve sıcaklık skalerdir.

> [!ÖRNEK] Örnek 2
> Kuvvetin birimi olan newton (N), temel birimler cinsinden nasıl yazılır?

> [!ÇÖZÜM]
> $F = m \cdot a \Rightarrow \text{N} = \text{kg} \cdot \dfrac{\text{m}}{\text{s}^2}$.

> [!ÖRNEK] Örnek 3
> Güneş panelleri ile elektrik üretimi ve LED lambaların çalışması hangi alt dalın araştırma alanıdır?

> [!ÇÖZÜM]
> Yarı iletkenlerle ilgilidir: **katıhal fiziği**.

## Özet

> [!ÖZET]
> - 7 temel büyüklük: uzunluk, kütle, zaman, akım, sıcaklık, madde miktarı, ışık şiddeti.
> - Skaler: sadece büyüklük; vektörel: büyüklük + yön.
> - Kütle skaler, ağırlık vektörel.
> - Hipotez → teori; kanun ayrı bir kavramdır.
`,

  "tyt-fizik/madde-ve-ozellikleri": String.raw`
Madde; kütlesi, hacmi ve eylemsizliği olan her şeydir. Bu konu özkütle hesapları, karışımların özkütlesi, dayanıklılık, adezyon-kohezyon ve kılcallık olaylarını kapsar. TYT'de özellikle kütle-hacim grafikleri ve karışım özkütlesi soruları sık çıkar.

## Kütle, hacim, özkütle

> [!FORMÜL]
> $$d = \frac{m}{V}$$
> Birimi g/cm³ ya da kg/m³'tür. (1 g/cm³ = 1000 kg/m³; suyun özkütlesi 1 g/cm³.)

> [!KURAL]
> - Özkütle maddeler için **ayırt edici** bir özelliktir (aynı sıcaklık ve basınçta).
> - Kütle-hacim grafiğinde doğrunun eğimi özkütleyi verir: dik olan doğru daha yoğun maddedir.
> - Kütle ve hacim ayırt edici değildir.

~~~grafik
K(x) = 3x [0..4]
L(x) = x [0..4]
x: 0..4
y: 0..12
eksen: V, m
~~~

Grafikte $K$ maddesinin özkütlesi 3, $L$'nin 1 birimdir; $K$ daha yoğundur.

## Karışımların özkütlesi

> [!FORMÜL]
> - Genel: $d_{\text{karışım}} = \dfrac{m_1 + m_2}{V_1 + V_2}$
> - **Eşit hacimde** karışım: $d = \dfrac{d_1 + d_2}{2}$
> - **Eşit kütlede** karışım: $d = \dfrac{2 d_1 d_2}{d_1 + d_2}$
> - Karışımın özkütlesi her zaman iki özkütlenin **arasındadır** ve miktarı (hacmi) fazla olana yakındır.

## Dayanıklılık

> [!KURAL]
> $$\text{dayanıklılık} \propto \frac{\text{kesit alanı}}{\text{hacim}}$$
> Bir cismin boyutları $k$ katına çıkarılırsa dayanıklılığı $\dfrac{1}{k}$ katına düşer. Bu yüzden küçük canlılar kendi ağırlıklarının katlarını taşıyabilir; filler ise kalın bacaklıdır.

## Adezyon, kohezyon, kılcallık, yüzey gerilimi

> [!TANIM]
> - **Kohezyon:** Aynı tür moleküller arasındaki çekim.
> - **Adezyon:** Farklı tür moleküller arasındaki çekim.
> - **Kılcallık:** İnce borularda sıvının yükselmesi ya da alçalması.
>   - Adezyon > kohezyon ise sıvı borunun çeperini ıslatır, yükselir, yüzeyi çukur olur (su-cam).
>   - Kohezyon > adezyon ise sıvı alçalır, yüzeyi tümsek olur (cıva-cam).
>   - Boru inceldikçe kılcallık etkisi artar.
> - **Yüzey gerilimi:** Sıvı yüzeyinin gerilmiş bir zar gibi davranması (su üstünde duran böcekler). Sıcaklık artınca ve deterjan eklenince azalır.

> [!DİKKAT]
> - Özkütle sıcaklıkla değişir; su en büyük özkütlesine **+4 °C**'ta ulaşır. Bu yüzden göller yüzeyden donar.
> - Karışım özkütlesi soruları için önce kütleleri ve hacimleri ayrı ayrı topla; özkütleleri doğrudan toplama.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> Kütlesi 60 g, hacmi 20 cm³ olan cismin özkütlesi kaç g/cm³'tür?

> [!ÇÖZÜM]
> $d = \dfrac{60}{20} = 3$ g/cm³.

> [!ÖRNEK] Örnek 2
> Özkütleleri 2 ve 4 g/cm³ olan iki sıvı eşit hacimde ve eşit kütlede karıştırılıyor. Her iki durumda karışımın özkütlesi kaçtır?

> [!ÇÖZÜM]
> Eşit hacim: $\dfrac{2 + 4}{2} = 3$ g/cm³. Eşit kütle: $\dfrac{2 \cdot 2 \cdot 4}{2 + 4} = \dfrac{16}{6} = \dfrac{8}{3}$ g/cm³.

> [!ÖRNEK] Örnek 3
> 40 g su ($d = 1$ g/cm³) ile 60 g sıvı ($d = 3$ g/cm³) karıştırılıyor. Karışımın özkütlesi kaçtır?

> [!ÇÖZÜM]
> Hacimler 40 ve 20 cm³. $d = \dfrac{100}{60} = \dfrac{5}{3}$ g/cm³.

> [!ÖRNEK] Örnek 4
> Kenarı $a$ olan bir küpün kenarı $2a$ yapılırsa dayanıklılığı nasıl değişir?

> [!ÇÖZÜM]
> Kesit alanı/hacim $= \dfrac{a^2}{a^3} = \dfrac{1}{a}$. Kenar 2 katına çıkınca dayanıklılık yarıya iner.

## Özet

> [!ÖZET]
> - $d = m / V$; kütle-hacim grafiğinde eğim özkütledir.
> - Eşit hacim: aritmetik ortalama; eşit kütle: $\frac{2d_1d_2}{d_1+d_2}$.
> - Boyut $k$ kat artınca dayanıklılık $1/k$ kat.
> - Adezyon > kohezyon: sıvı yükselir (su); tersi: alçalır (cıva).
`,

  "tyt-fizik/hareket-ve-kuvvet": String.raw`
Hareket ve kuvvet, mekaniğin temelidir. Konum, yer değiştirme, hız ve ivme kavramları; düzgün ve düzgün hızlanan hareket; hareket grafikleri ve Newton'un üç hareket yasası bu konunun içeriğidir. TYT'de özellikle grafik yorumlama ve net kuvvet-ivme soruları her yıl çıkar.

## Temel kavramlar

> [!TANIM]
> - **Yer değiştirme (vektörel):** İlk konumdan son konuma çizilen vektör.
> - **Alınan yol (skaler):** Hareketlinin izlediği yolun toplam uzunluğu.
> - **Sürat (skaler):** Alınan yol / geçen zaman.
> - **Hız (vektörel):** Yer değiştirme / geçen zaman.
> - **İvme (vektörel):** Hızdaki değişim / geçen zaman: $a = \dfrac{\Delta v}{\Delta t}$ (m/s²).

## Düzgün doğrusal hareket

Hız sabittir, ivme sıfırdır: $x = v \cdot t$.

## Düzgün hızlanan (yavaşlayan) hareket

> [!FORMÜL]
> $$v = v_0 + a t \qquad x = v_0 t + \frac{1}{2} a t^2 \qquad v^2 = v_0^2 + 2 a x$$
> Yavaşlayan harekette $a$ negatif alınır.

## Hareket grafikleri

> [!KURAL]
> | Grafik | Eğim | Alan |
> |---|---|---|
> | Konum-zaman ($x$-$t$) | Hız | — |
> | Hız-zaman ($v$-$t$) | İvme | Yer değiştirme |
> | İvme-zaman ($a$-$t$) | — | Hız değişimi |

~~~grafik
v = 5x [0..4]
x: 0..5
y: 0..25
alan: 0..4
eksen: t, v
~~~

Grafikteki cisim durgun hâlden 4 saniyede 20 m/s hıza ulaşır: ivme $\dfrac{20}{4} = 5$ m/s², taralı alan (yer değiştirme) $\dfrac{4 \cdot 20}{2} = 40$ m.

## Newton'un hareket yasaları

> [!KURAL]
> 1. **Eylemsizlik:** Net kuvvet sıfırsa cisim duruyorsa durur, hareket ediyorsa sabit hızla doğrusal hareketine devam eder.
> 2. **Temel yasa:** $F_{\text{net}} = m \cdot a$. İvme net kuvvetle aynı yöndedir.
> 3. **Etki-tepki:** A cismi B'ye kuvvet uygularsa B de A'ya eşit büyüklükte, zıt yönde kuvvet uygular. Bu kuvvetler **farklı cisimlere** etki eder, birbirini dengelemez.

## Sürtünme kuvveti

> [!FORMÜL]
> $$f_s = k \cdot N$$
> $k$ sürtünme katsayısı, $N$ yüzeyin tepki kuvvetidir (yatay düzlemde $N = mg$). Sürtünme kuvveti harekete (ya da hareket eğilimine) zıt yöndedir ve yüzey alanına bağlı değildir.

## Serbest düşme

Hava direnci ihmal edildiğinde bırakılan cisim $g \approx 10$ m/s² ivmeyle düşer: $v = g t$, $h = \dfrac{1}{2} g t^2$. Düşme süresi **kütleye bağlı değildir**.

> [!DİKKAT]
> - Sabit hızla giden bir cisme etki eden net kuvvet **sıfırdır**; hareket için kuvvet gerekmez.
> - Etki-tepki kuvvetleri aynı cisme etki etmediği için dengelenmez.
> - $v$-$t$ grafiğinde eksenin altındaki alan, ters yöndeki yer değiştirmedir.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> Kütlesi 2 kg olan cisme sürtünmesiz yatay düzlemde 10 N'luk yatay kuvvet uygulanıyor. İvmesi kaç m/s²'dir?

> [!ÇÖZÜM]
> $a = \dfrac{10}{2} = 5$ m/s².

> [!ÖRNEK] Örnek 2
> Kütlesi 4 kg olan cisim, sürtünme katsayısı 0,5 olan yatay düzlemde 30 N'luk yatay kuvvetle çekiliyor. İvmesi kaçtır? ($g = 10$ m/s²)

> [!ÇÖZÜM]
> $N = 40$ N, $f_s = 0{,}5 \cdot 40 = 20$ N. $F_{\text{net}} = 30 - 20 = 10$ N, $a = \dfrac{10}{4} = 2{,}5$ m/s².

> [!ÖRNEK] Örnek 3
> Serbest bırakılan bir cisim 3 saniye sonra yere çarpıyor. Çarpma hızı ve bırakıldığı yükseklik nedir? ($g = 10$ m/s²)

> [!ÇÖZÜM]
> $v = 10 \cdot 3 = 30$ m/s. $h = \dfrac{1}{2} \cdot 10 \cdot 9 = 45$ m.

> [!ÖRNEK] Örnek 4
> 10 m/s hızla giden bir araç 2 m/s² ivmeyle yavaşlıyor. Kaç saniyede durur ve durana kadar kaç metre yol alır?

> [!ÇÖZÜM]
> $0 = 10 - 2t \Rightarrow t = 5$ s. $x = \dfrac{10^2}{2 \cdot 2} = 25$ m.

## Özet

> [!ÖZET]
> - $x$-$t$ eğimi hız; $v$-$t$ eğimi ivme, alanı yer değiştirme.
> - $v = v_0 + at$, $x = v_0 t + \frac{1}{2}at^2$, $v^2 = v_0^2 + 2ax$.
> - $F_{\text{net}} = ma$; net kuvvet sıfırsa hız sabit.
> - $f_s = kN$; etki-tepki farklı cisimlere etki eder.
`,

  "tyt-fizik/is-guc-ve-enerji": String.raw`
İş, bir kuvvetin cismi kendi doğrultusunda hareket ettirmesidir; enerji ise iş yapabilme yeteneğidir. Kinetik ve potansiyel enerji, enerjinin korunumu, güç ve verim TYT Fizik'in en sık sorulan konularındandır. Enerji kaynakları ve enerji dönüşümleri de bu konunun içindedir.

## İş

> [!FORMÜL]
> $$W = F \cdot x \cdot \cos\theta$$
> Birimi joule (J). $\theta$, kuvvet ile yer değiştirme arasındaki açıdır.

> [!KURAL]
> - Kuvvet hareket yönündeyse iş pozitif, zıt yöndeyse negatiftir (sürtünmenin işi negatiftir).
> - Kuvvet harekete **dik** ise iş **sıfırdır**: Yatay yolda çanta taşıyan kişi, çantaya karşı fiziksel anlamda iş yapmaz.
> - Cisim hareket etmiyorsa iş yapılmaz.

## Enerji türleri

> [!FORMÜL]
> - Kinetik enerji: $E_k = \dfrac{1}{2} m v^2$
> - Yer çekimi potansiyel enerjisi: $E_p = m g h$
> - Esneklik potansiyel enerjisi: $E_e = \dfrac{1}{2} k x^2$

## Enerjinin korunumu

> [!KURAL]
> Enerji yoktan var edilemez, var olan enerji yok edilemez; yalnızca bir türden diğerine dönüşür.
> Sürtünmesiz ortamda mekanik enerji ($E_k + E_p$) korunur. Sürtünme varsa kaybolan mekanik enerji **ısıya** dönüşür:
> $$E_{\text{ilk}} = E_{\text{son}} + W_{\text{sürtünme}}$$

## Güç ve verim

> [!FORMÜL]
> - Güç: $P = \dfrac{W}{t}$, birimi watt (W = J/s).
> - Verim: $\eta = \dfrac{\text{yararlı enerji}}{\text{harcanan enerji}} \times 100$
> Hiçbir makinenin verimi %100 olamaz; enerjinin bir kısmı ısıya dönüşür.

## Enerji kaynakları

| Yenilenebilir | Yenilenemez |
|---|---|
| Güneş, rüzgâr, hidroelektrik, jeotermal, biyokütle, dalga | Kömür, petrol, doğal gaz, nükleer |

> [!DİKKAT]
> - $E_k$, hızın **karesiyle** orantılıdır: hız 2 katına çıkınca kinetik enerji 4 katına çıkar.
> - Potansiyel enerjide yükseklik, seçilen **referans düzeyine** göre ölçülür.
> - "Güçlü" makine daha çok iş yapan değil, aynı işi **daha kısa sürede** yapandır.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> Bir cisme yatay 20 N'luk kuvvet uygulanarak cisim kuvvet yönünde 5 m çekiliyor. Yapılan iş kaç J'dür?

> [!ÇÖZÜM]
> $W = 20 \cdot 5 = 100$ J.

> [!ÖRNEK] Örnek 2
> Kütlesi 2 kg olan bir cisim 10 m/s hızla hareket ediyor. Kinetik enerjisi kaç J'dür? Hızı 20 m/s olursa ne olur?

> [!ÇÖZÜM]
> $E_k = \dfrac{1}{2} \cdot 2 \cdot 100 = 100$ J. Hız 2 katına çıkınca $E_k = 400$ J (4 katı).

> [!ÖRNEK] Örnek 3
> 2 kg kütleli bir cisim 20 m yükseklikten serbest bırakılıyor. Sürtünme yoksa yere çarpma hızı kaç m/s'dir? ($g = 10$ m/s²)

> [!ÇÖZÜM]
> $mgh = \dfrac{1}{2}mv^2 \Rightarrow 400 = v^2 \Rightarrow v = 20$ m/s. (Sonuç kütleden bağımsızdır.)

> [!ÖRNEK] Örnek 4
> Bir motor 1200 J'lük işi 4 saniyede yapıyor. Gücü kaç W'tır?

> [!ÇÖZÜM]
> $P = \dfrac{1200}{4} = 300$ W.

> [!ÖRNEK] Örnek 5
> Bir makineye 500 J enerji veriliyor ve makine 400 J yararlı iş yapıyor. Verimi yüzde kaçtır?

> [!ÇÖZÜM]
> $\eta = \dfrac{400}{500} \cdot 100 = \%80$. Kalan 100 J ısıya dönüşür.

## Özet

> [!ÖZET]
> - $W = Fx\cos\theta$; dik kuvvet iş yapmaz.
> - $E_k = \frac{1}{2}mv^2$, $E_p = mgh$, $E_e = \frac{1}{2}kx^2$.
> - Sürtünmesiz ortamda mekanik enerji korunur; sürtünme enerjiyi ısıya çevirir.
> - $P = W/t$; verim yararlı/harcanan.
`,

  "tyt-fizik/isi-ve-sicaklik": String.raw`
Isı, sıcaklık farkı nedeniyle bir maddeden diğerine aktarılan enerjidir; sıcaklık ise maddenin taneciklerinin ortalama kinetik enerjisinin ölçüsüdür. Isı alışverişi, hâl değişimi, ısıl denge, genleşme ve ısının yayılma yolları TYT'de her yıl sorulur.

## Isı ve sıcaklık farkı

> [!TANIM]
> - **Sıcaklık:** Taneciklerin ortalama kinetik enerjisiyle ilgilidir; termometreyle ölçülür. Birimi °C, K, °F.
> - **Isı:** Aktarılan enerjidir; kalorimetre kabıyla ölçülür. Birimi joule (J) ya da kalori (cal). 1 cal ≈ 4,18 J.
> - Isı bir enerji türüdür, sıcaklık ise bir enerji değildir.

## Termometreler

> [!FORMÜL]
> $$\frac{C}{100} = \frac{F - 32}{180} = \frac{K - 273}{100}$$
> Suyun donma noktası 0 °C = 32 °F = 273 K; kaynama noktası 100 °C = 212 °F = 373 K.

## Isı alışverişi

> [!FORMÜL]
> - Sıcaklık değişimi: $Q = m \cdot c \cdot \Delta T$
> - Hâl değişimi: $Q = m \cdot L$ ($L$: erime ya da buharlaşma ısısı)
> - Isı sığası: $m \cdot c$ (maddenin sıcaklığını 1 °C artırmak için gereken ısı)

> [!KURAL]
> - **Öz ısı ($c$):** 1 g maddenin sıcaklığını 1 °C artırmak için gereken ısı; ayırt edicidir. Suyun öz ısısı 1 cal/g°C.
> - Hâl değişimi sırasında **sıcaklık sabit** kalır; verilen ısı tanecikler arası bağları koparmaya harcanır.
> - Öz ısısı büyük olan madde geç ısınır, geç soğur (deniz kenarında iklimin ılıman olması).

## Isıl denge

> [!FORMÜL]
> Sıcak madde ısı verir, soğuk madde alır; ısı kaybı yoksa:
> $$Q_{\text{verilen}} = Q_{\text{alınan}}$$
> Aynı maddeden iki kütle karışırsa: $T_{\text{denge}} = \dfrac{m_1 T_1 + m_2 T_2}{m_1 + m_2}$

## Genleşme

Maddeler ısıtılınca genleşir: $\Delta L = L_0 \cdot \lambda \cdot \Delta T$ ($\lambda$: boyca uzama katsayısı, ayırt edicidir). Demiryolu raylarındaki boşluklar ve köprü derzleri genleşme payıdır. Su 0-4 °C arasında **ters genleşir** (ısıtılınca büzülür).

## Isının yayılma yolları

| Yol | Ortam | Örnek |
|---|---|---|
| İletim | Katılarda, tanecik titreşimleriyle | Metal kaşığın ucunun ısınması |
| Konveksiyon (taşıma) | Akışkanlarda, madde akışıyla | Kalorifer peteğinin odayı ısıtması |
| Işıma | Ortam gerektirmez (boşlukta da olur) | Güneş'in Dünya'yı ısıtması |

> [!DİKKAT]
> - Isı her zaman sıcak maddeden soğuğa akar; "soğuk" diye bir enerji akışı yoktur.
> - Hâl değişim grafiğindeki **yatay bölgeler** erime/donma ve kaynama/yoğuşmadır.
> - Isıl dengede maddelerin **sıcaklıkları** eşitlenir, ısıları değil.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> 25 °C kaç °F ve kaç K'dir?

> [!ÇÖZÜM]
> $\dfrac{25}{100} = \dfrac{F - 32}{180} \Rightarrow F = 77$ °F. $K = 25 + 273 = 298$ K.

> [!ÖRNEK] Örnek 2
> 200 g suyun sıcaklığını 20 °C'tan 70 °C'a çıkarmak için kaç kalori ısı gerekir? ($c_{\text{su}} = 1$ cal/g°C)

> [!ÇÖZÜM]
> $Q = 200 \cdot 1 \cdot 50 = 10\,000$ cal.

> [!ÖRNEK] Örnek 3
> 80 °C'taki 100 g su ile 20 °C'taki 300 g su karıştırılıyor. Isı kaybı yoksa denge sıcaklığı kaç °C'tır?

> [!ÇÖZÜM]
> $T = \dfrac{100 \cdot 80 + 300 \cdot 20}{400} = \dfrac{14\,000}{400} = 35$ °C.

> [!ÖRNEK] Örnek 4
> 0 °C'taki 50 g buzu tamamen eritmek için kaç kalori gerekir? ($L_{\text{erime}} = 80$ cal/g)

> [!ÇÖZÜM]
> $Q = 50 \cdot 80 = 4000$ cal. Erime boyunca sıcaklık 0 °C'ta kalır.

## Özet

> [!ÖZET]
> - Sıcaklık ortalama kinetik enerji, ısı aktarılan enerji.
> - $Q = mc\Delta T$; hâl değişiminde $Q = mL$ ve sıcaklık sabit.
> - Isıl dengede verilen ısı = alınan ısı.
> - İletim (katı), konveksiyon (akışkan), ışıma (boşlukta da).
`,

  "tyt-fizik/elektrostatik": String.raw`
Elektrostatik, durgun elektrik yüklerini ve aralarındaki etkileşimi inceler. Elektriklenme çeşitleri (sürtünme, dokunma, etki), yük paylaşımı, elektroskop ve Coulomb yasası bu konunun temelidir. TYT'de genellikle dokunma sonrası yük dağılımı ve Coulomb kuvvetinin uzaklıkla değişimi sorulur.

## Elektrik yükü

> [!TANIM]
> - Proton pozitif (+), elektron negatif (−) yüklüdür; nötr cisimde proton ve elektron sayıları eşittir.
> - Cisimler **elektron alışverişiyle** yüklenir: elektron alan negatif, veren pozitif olur. Protonlar yer değiştirmez.
> - Yük birimi coulomb (C). Temel yük $e = 1{,}6 \cdot 10^{-19}$ C; her yük bunun tam katıdır.
> - Aynı işaretli yükler birbirini **iter**, zıt işaretliler **çeker**.

## Elektriklenme çeşitleri

| Yol | Sonuç |
|---|---|
| Sürtünme | Cisimler **zıt** işaretle, eşit miktarda yüklenir (cam-ipek: cam +, ebonit-yün: ebonit −). |
| Dokunma | İletken cisimler **aynı** işaretle yüklenir; toplam yük korunur. |
| Etki (indüksiyon) | Yüklü cisim yaklaştırılınca iletkende yük ayrışması olur; yakın uç **zıt**, uzak uç aynı işaretle yüklenir. Topraklanırsa cisim zıt yükle kalır. |

## Dokunmada yük paylaşımı

> [!KURAL]
> - Toplam yük korunur: $q_1 + q_2 = q_1' + q_2'$.
> - İletken **küreler** dokunursa yükler **yarıçaplarıyla orantılı** paylaşılır.
> - **Özdeş** küreler dokunursa toplam yük eşit bölünür: $q' = \dfrac{q_1 + q_2}{2}$.
> - Yüklü bir iletken **toprağa** bağlanırsa nötr olur (Dünya çok büyük bir küre gibidir).

## Coulomb yasası

> [!FORMÜL]
> $$F = k \frac{q_1 \cdot q_2}{d^2} \qquad k = 9 \cdot 10^9 \ \text{N·m}^2/\text{C}^2$$
> Kuvvet, yüklerin çarpımıyla doğru, aradaki uzaklığın **karesiyle** ters orantılıdır. İki yük birbirine eşit büyüklükte, zıt yönlü kuvvet uygular (etki-tepki).

## Elektroskop

Yüklü olup olmadığını ve yükün işaretini anlamaya yarar. Yapraklar aynı işaretle yüklenince açılır. Yüklü elektroskoba **aynı** işaretli cisim yaklaştırılırsa yapraklar daha çok açılır; **zıt** işaretli yaklaştırılırsa kapanır (ya da kapanıp yeniden açılır).

> [!DİKKAT]
> - Yüklenme her zaman elektron alışverişiyle olur; "proton geçti" ifadesi yanlıştır.
> - Uzaklık 2 katına çıkarsa kuvvet 2 değil **4** kat azalır.
> - Yalıtkanlarda yük yalnızca bulunduğu bölgede kalır; dokunmayla paylaşılmaz.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> $+6q$ ve $-2q$ yüklü özdeş iki iletken küre birbirine dokundurulup ayrılıyor. Son yükleri nedir?

> [!ÇÖZÜM]
> Toplam $+4q$, eşit paylaşım: her biri $+2q$.

> [!ÖRNEK] Örnek 2
> Yarıçapı $r$ olan $K$ küresi $+9q$ yüklü, yarıçapı $2r$ olan $L$ küresi nötrdür. Küreler dokundurulursa son yükler ne olur?

> [!ÇÖZÜM]
> Yarıçaplarla orantılı ($1 : 2$): $K$'de $+3q$, $L$'de $+6q$.

> [!ÖRNEK] Örnek 3
> Aralarında $d$ uzaklık bulunan iki yük birbirine $F$ kuvveti uyguluyor. Uzaklık $2d$ yapılırsa kuvvet ne olur?

> [!ÇÖZÜM]
> $F' = \dfrac{F}{4}$.

> [!ÖRNEK] Örnek 4
> $2\ \mu$C ve $3\ \mu$C yüklü iki cisim arasındaki uzaklık 3 m'dir. Aralarındaki elektriksel kuvvet kaç N'dur?

> [!ÇÖZÜM]
> $F = 9 \cdot 10^9 \cdot \dfrac{2 \cdot 10^{-6} \cdot 3 \cdot 10^{-6}}{9} = 6 \cdot 10^{-3}$ N. Yükler aynı işaretli olduğundan itme kuvvetidir.

## Özet

> [!ÖZET]
> - Yüklenme elektron alışverişiyle olur; toplam yük korunur.
> - Sürtünme: zıt işaret; dokunma: aynı işaret; etki: yakın uç zıt.
> - Özdeş kürelerde yük eşit, farklı kürelerde yarıçapla orantılı paylaşılır.
> - $F = k q_1 q_2 / d^2$.
`,
};
