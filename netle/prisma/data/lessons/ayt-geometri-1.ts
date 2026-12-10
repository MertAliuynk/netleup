// AYT Geometri konu anlatımları (1): Üçgenler, Çokgenler ve Dörtgenler, Çember ve Daire

export const aytGeometri1: Record<string, string> = {
  "ayt-geometri/ucgenler": String.raw`
AYT'de üçgenler; TYT'deki açı, alan ve benzerlik bilgilerinin üzerine kenarortay ve açıortay uzunlukları, iç teğet ve çevrel çember, özel noktalar (ağırlık merkezi, iç teğet merkezi, çevrel merkez, diklik merkezi) ve trigonometrik bağıntılarla derinleşir. Bu konu, çember ve analitik geometri sorularının da temelidir.

## Üçgenin özel noktaları

| Nokta | Kesişen doğrular | Özellik |
|---|---|---|
| **Ağırlık merkezi (G)** | Kenarortaylar | Kenarortayı köşeden itibaren $2 : 1$ oranında böler |
| **İç teğet çemberin merkezi (I)** | İç açıortaylar | Kenarlara eşit uzaklıktadır |
| **Çevrel çemberin merkezi (O)** | Kenar orta dikmeleri | Köşelere eşit uzaklıktadır; dik üçgende hipotenüsün orta noktasıdır |
| **Diklik merkezi (H)** | Yükseklikler | Dik üçgende dik açının köşesidir |

## Kenarortay

> [!FORMÜL]
> $a$ kenarına ait kenarortay uzunluğu:
> $$V_a^2 = \frac{2b^2 + 2c^2 - a^2}{4}$$
> - Kenarortaylar ağırlık merkezinde kesişir: $|AG| = \dfrac{2}{3}V_a$, $|GD| = \dfrac{1}{3}V_a$.
> - Dik üçgende hipotenüse ait kenarortay hipotenüsün yarısıdır.

## Açıortay

> [!FORMÜL]
> - **İç açıortay teoremi:** $[AD]$ iç açıortay ise $\dfrac{|AB|}{|AC|} = \dfrac{|BD|}{|DC|}$
> - **Açıortay uzunluğu:** $|AD|^2 = |AB| \cdot |AC| - |BD| \cdot |DC|$
> - **Dış açıortay teoremi:** Dış açıortay $BC$'nin uzantısını $E$'de keserse $\dfrac{|AB|}{|AC|} = \dfrac{|EB|}{|EC|}$
> - Açıortay üzerindeki her nokta açının kollarına eşit uzaklıktadır.

## İç teğet ve çevrel çember

> [!FORMÜL]
> $u$ yarı çevre, $A$ alan olmak üzere:
> - İç teğet çemberin yarıçapı: $r = \dfrac{A}{u}$
> - Çevrel çemberin yarıçapı: $R = \dfrac{abc}{4A}$, ayrıca sinüs teoreminden $\dfrac{a}{\sin \hat{A}} = 2R$
> - **Dik üçgende:** $r = \dfrac{a + b - c}{2}$ ($c$ hipotenüs), $R = \dfrac{c}{2}$
> - Bir köşeden iç teğet çembere çizilen teğet parçalarının uzunluğu: $u - (\text{karşı kenar})$

## Stewart teoremi

> [!FORMÜL]
> $D \in [BC]$, $|BD| = m$, $|DC| = n$, $|AD| = x$, $|BC| = a = m + n$ ise:
> $$b^2 m + c^2 n = a\,(x^2 + mn)$$
> Açıortay ve kenarortay uzunluk formülleri Stewart teoreminin özel durumlarıdır.

## Trigonometrik bağıntılar

> [!FORMÜL]
> - **Sinüs teoremi:** $\dfrac{a}{\sin \hat{A}} = \dfrac{b}{\sin \hat{B}} = \dfrac{c}{\sin \hat{C}} = 2R$
> - **Kosinüs teoremi:** $a^2 = b^2 + c^2 - 2bc\cos \hat{A}$
> - **Alan:** $A = \dfrac{1}{2}bc\sin \hat{A}$
> Kosinüs teoremi bir açının dar mı geniş mi olduğunu da gösterir: $a^2 > b^2 + c^2$ ise $\hat{A}$ geniş açıdır.

> [!DİKKAT]
> - Ağırlık merkezi kenarortayı **köşeden** itibaren $2 : 1$ böler.
> - İç teğet çemberin merkezi açıortayların, çevrel çemberin merkezi **kenar orta dikmelerinin** kesişimidir; karıştırma.
> - Geniş açılı üçgende çevrel çemberin merkezi üçgenin **dışındadır**.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> Kenarları $a = 6$, $b = 5$, $c = 7$ olan üçgende $a$ kenarına ait kenarortay uzunluğu kaçtır?

> [!ÇÖZÜM]
> $V_a^2 = \dfrac{2 \cdot 25 + 2 \cdot 49 - 36}{4} = \dfrac{112}{4} = 28 \Rightarrow V_a = 2\sqrt{7}$.

> [!ÖRNEK] Örnek 2
> Kenarları 13, 14 ve 15 olan üçgenin iç teğet ve çevrel çemberlerinin yarıçapları kaçtır?

> [!ÇÖZÜM]
> $u = 21$, Heron ile $A = 84$. $r = \dfrac{84}{21} = 4$; $R = \dfrac{13 \cdot 14 \cdot 15}{4 \cdot 84} = \dfrac{2730}{336} = \dfrac{65}{8}$.

> [!ÖRNEK] Örnek 3
> $ABC$ üçgeninde $|AB| = 6$, $|AC| = 9$, $|BC| = 10$'dur. $\hat{A}$'nın iç açıortayı $[BC]$'yi $D$'de kesiyor. $|AD|$ kaçtır?

> [!ÇÖZÜM]
> Açıortay teoremi: $|BD| = 4$, $|DC| = 6$. $|AD|^2 = 6 \cdot 9 - 4 \cdot 6 = 30 \Rightarrow |AD| = \sqrt{30}$.

> [!ÖRNEK] Örnek 4
> Dik kenarları 6 ve 8 olan dik üçgenin iç teğet ve çevrel çemberlerinin yarıçapları kaçtır?

> [!ÇÖZÜM]
> Hipotenüs 10. $r = \dfrac{6 + 8 - 10}{2} = 2$, $R = 5$.

> [!ÖRNEK] Örnek 5
> Bir üçgende kenarortay uzunluğu 9 cm'dir. Ağırlık merkezinin köşeye ve kenara uzaklıkları (kenarortay üzerinde) kaç cm'dir?

> [!ÇÖZÜM]
> Köşeye 6 cm, kenarın orta noktasına 3 cm.

## Özet

> [!ÖZET]
> - G kenarortay (2:1), I açıortay, O orta dikme, H yükseklik.
> - $V_a^2 = \frac{2b^2 + 2c^2 - a^2}{4}$; açıortay $|AD|^2 = bc - mn$.
> - $r = A/u$, $R = \frac{abc}{4A}$; dik üçgende $r = \frac{a + b - c}{2}$, $R = c/2$.
> - Stewart, sinüs ve kosinüs teoremleri.
`,

  "ayt-geometri/cokgenler-ve-dortgenler": String.raw`
AYT'de çokgenler ve dörtgenler; TYT'deki özel dörtgen bilgilerine ek olarak kirişler dörtgeni, teğetler dörtgeni, Batlamyus teoremi ve dörtgenlerde alan oranları ile sorulur. Bu soruların çoğu bir üçgen ya da çember özelliğine indirgenerek çözülür.

## Çokgenler (tekrar)

> [!FORMÜL]
> - İç açılar toplamı $(n - 2) \cdot 180°$, dış açılar toplamı $360°$
> - Köşegen sayısı $\dfrac{n(n - 3)}{2}$
> - Düzgün çokgende bir dış açı $\dfrac{360°}{n}$
> - Düzgün altıgen 6 eşkenar üçgenden oluşur: $A = \dfrac{3a^2\sqrt{3}}{2}$

## Kirişler dörtgeni

> [!KURAL]
> Köşeleri aynı çember üzerinde bulunan dörtgendir.
> - **Karşılıklı açıları bütünlerdir:** $\hat{A} + \hat{C} = \hat{B} + \hat{D} = 180°$
> - Bir kenarı gören iki açı eşittir (aynı yayı gören çevre açılar).
> - **Batlamyus (Ptolemy) teoremi:** Kenarları sırasıyla $a, b, c, d$, köşegenleri $e, f$ ise $a \cdot c + b \cdot d = e \cdot f$.

## Teğetler dörtgeni

> [!KURAL]
> Kenarları aynı çembere teğet olan dörtgendir.
> - **Karşılıklı kenar uzunlukları toplamı eşittir:** $a + c = b + d$
> - Alan: $A = u \cdot r$ ($u$ yarı çevre, $r$ iç teğet çemberin yarıçapı)

## Dörtgenlerde alan bağıntıları

> [!KURAL]
> - **Herhangi bir dörtgende** köşegenler dörtgeni dört üçgene ayırır; karşılıklı üçgenlerin alanları çarpımı eşittir: $S_1 \cdot S_3 = S_2 \cdot S_4$.
> - **Yamukta** köşegenlerin oluşturduğu yan üçgenlerin alanları eşittir; üst ve alt üçgen alanları $S_1$, $S_2$ ise yan üçgenlerin her biri $\sqrt{S_1 S_2}$, yamuğun alanı $\left(\sqrt{S_1} + \sqrt{S_2}\right)^2$'dir.
> - **Paralelkenarda** içteki herhangi bir $P$ noktası için $A(PAB) + A(PCD) = A(PBC) + A(PDA) = \dfrac{A}{2}$.
> - Bir dörtgenin kenarlarının orta noktaları birleştirilirse **paralelkenar** oluşur; alanı dörtgenin alanının yarısıdır.

## Özel dörtgen formülleri

| Dörtgen | Alan | Not |
|---|---|---|
| Yamuk | $\dfrac{(a + c)h}{2}$ | Orta taban $\dfrac{a + c}{2}$ |
| Paralelkenar | $a \cdot h_a = ab\sin\alpha$ | Köşegenler birbirini ortalar |
| Eşkenar dörtgen | $\dfrac{ef}{2}$ | Köşegenler dik |
| Deltoid | $\dfrac{ef}{2}$ | Köşegenler dik; bir köşegen diğerini ortalar |
| Genel dörtgen | $\dfrac{1}{2}ef\sin\theta$ | $\theta$: köşegenler arası açı |

> [!DİKKAT]
> - Kirişler dörtgeninde **açılar**, teğetler dörtgeninde **kenarlar** bağıntısı vardır; karıştırma.
> - Batlamyus teoremi yalnızca kirişler dörtgeninde geçerlidir.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> Bir kirişler dörtgeninde $\hat{A} = 70°$ ve $\hat{B} = 95°$ ise $\hat{C}$ ve $\hat{D}$ kaçtır?

> [!ÇÖZÜM]
> $\hat{C} = 180 - 70 = 110°$, $\hat{D} = 180 - 95 = 85°$.

> [!ÖRNEK] Örnek 2
> $ABCD$ teğetler dörtgeninde $|AB| = 7$, $|BC| = 6$, $|CD| = 9$ ise $|DA|$ kaçtır?

> [!ÇÖZÜM]
> $7 + 9 = 6 + |DA| \Rightarrow |DA| = 10$.

> [!ÖRNEK] Örnek 3
> Bir yamukta köşegenlerin oluşturduğu üst üçgenin alanı 4, alt üçgenin alanı 9 cm²'dir. Yamuğun alanı kaçtır?

> [!ÇÖZÜM]
> Yan üçgenler $\sqrt{4 \cdot 9} = 6$'şar cm². Toplam $4 + 9 + 6 + 6 = 25$ cm² $= (2 + 3)^2$.

> [!ÖRNEK] Örnek 4
> Kenarları 3 ve 4 olan bir dikdörtgen için Batlamyus teoremini doğrulayınız.

> [!ÇÖZÜM]
> Dikdörtgen bir kirişler dörtgenidir; köşegenler 5. $ac + bd = 3 \cdot 3 + 4 \cdot 4 = 25 = 5 \cdot 5$ ✓.

## Özet

> [!ÖZET]
> - Kirişler dörtgeni: karşılıklı açılar 180°; Batlamyus $ac + bd = ef$.
> - Teğetler dörtgeni: $a + c = b + d$; alan $u \cdot r$.
> - Yamukta yan üçgenler eşit, alan $(\sqrt{S_1} + \sqrt{S_2})^2$.
> - Paralelkenarda içteki nokta için karşılıklı üçgenlerin toplamı alanın yarısı.
`,

  "ayt-geometri/cember-ve-daire": String.raw`
AYT'de çember ve daire; çemberde açılar, teğet ve kiriş özellikleri, noktanın çembere göre kuvveti, iki çemberin ortak teğetleri ve daire diliminin, daire parçasının alanı üzerinden sorulur. Çoğu soruda merkezden yarıçap ya da dikme çizerek bir dik üçgen elde etmek çözümün anahtarıdır.

## Çemberde açılar (tekrar)

> [!KURAL]
> - Merkez açı = gördüğü yay; çevre açı = gördüğü yayın yarısı.
> - Teğet-kiriş açısı = gördüğü yayın yarısı.
> - İç açı (çember içinde kesişen kirişler) = gördüğü yaylar toplamının yarısı.
> - Dış açı (çember dışında kesişen kesen ya da teğetler) = gördüğü yaylar farkının yarısı.
> - Çapı gören çevre açı $90°$'dir.

## Teğet ve kiriş özellikleri

> [!KURAL]
> - Teğet, değme noktasındaki yarıçapa diktir.
> - Dış noktadan çizilen iki teğet parçası eşittir; bu noktayı merkeze birleştiren doğru teğetler arasındaki açının açıortayıdır.
> - Merkezden kirişe inen dikme kirişi ve gördüğü yayı ortalar.
> - Paralel iki kiriş arasında kalan yaylar eşittir.

## Noktanın çembere göre kuvveti

> [!FORMÜL]
> - **Kesişen kirişler** ($E$ çemberin içinde): $|AE| \cdot |EB| = |CE| \cdot |ED|$
> - **Kesen-kesen** ($P$ dışarıda): $|PA| \cdot |PB| = |PC| \cdot |PD|$ (her kesende yakın parça × tüm kesen)
> - **Kesen-teğet:** $|PT|^2 = |PA| \cdot |PB|$
> - $P$'nin merkeze uzaklığı $d$ ise kuvvet: $d^2 - r^2$.

## İki çemberin ortak teğetleri

> [!FORMÜL]
> Yarıçapları $R$ ve $r$, merkezleri arası uzaklık $d$ olan iki çember için:
> - **Ortak dış teğet** parçasının uzunluğu: $\sqrt{d^2 - (R - r)^2}$
> - **Ortak iç teğet** parçasının uzunluğu: $\sqrt{d^2 - (R + r)^2}$ ($d > R + r$ iken)
> - $d = R + r$: dıştan teğet; $d = R - r$: içten teğet.

## Daire, dilim ve parça

> [!FORMÜL]
> - Daire alanı $\pi r^2$, çevre $2\pi r$
> - Merkez açısı $\alpha$ olan **dilimin alanı**: $\pi r^2 \cdot \dfrac{\alpha}{360°}$, **yay uzunluğu**: $2\pi r \cdot \dfrac{\alpha}{360°}$
> - Dilim alanı yay uzunluğuyla da yazılabilir: $A = \dfrac{\ell \cdot r}{2}$
> - **Daire parçası** (kiriş ile yay arasındaki bölge) = dilim alanı − üçgen alanı ($\frac{1}{2}r^2\sin\alpha$)

> [!DİKKAT]
> - Kesen bağıntısında **tüm kesen** uzunluğu kullanılır, yalnızca çember içindeki parça değil.
> - Ortak iç teğette yarıçaplar **toplanır**, dış teğette **çıkarılır**.
> - Daire parçasının alanını bulurken üçgen alanını çıkarmayı unutma.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> Bir $P$ noktasından çembere çizilen kesen çemberi $A$ ve $B$'de kesiyor; $|PA| = 4$, $|PB| = 9$'dur. $P$'den çizilen teğet parçasının uzunluğu kaçtır?

> [!ÇÖZÜM]
> $|PT|^2 = 4 \cdot 9 = 36 \Rightarrow |PT| = 6$.

> [!ÖRNEK] Örnek 2
> Çember içinde $E$ noktasında kesişen kirişlerde $|AE| = 3$, $|EB| = 8$, $|CE| = 4$ ise $|ED|$ kaçtır?

> [!ÇÖZÜM]
> $3 \cdot 8 = 4 \cdot |ED| \Rightarrow |ED| = 6$.

> [!ÖRNEK] Örnek 3
> Yarıçapları 5 ve 2 olan, merkezleri arası uzaklık 5 olan iki çemberin ortak dış teğet parçasının uzunluğu kaçtır?

> [!ÇÖZÜM]
> $\sqrt{25 - (5 - 2)^2} = \sqrt{16} = 4$.

> [!ÖRNEK] Örnek 4
> Yarıçapı 6 olan dairede merkez açısı 90° olan kirişin ayırdığı küçük daire parçasının alanı kaçtır?

> [!ÇÖZÜM]
> Dilim $\dfrac{36\pi}{4} = 9\pi$; üçgen $\dfrac{6 \cdot 6}{2} = 18$. Parça $9\pi - 18$.

> [!ÖRNEK] Örnek 5
> Bir teğet-kiriş açısının gördüğü yay 100° ise açı kaç derecedir?

> [!ÇÖZÜM]
> $50°$.

## Özet

> [!ÖZET]
> - Merkez açı = yay, çevre ve teğet-kiriş açısı = yay/2; iç açı yaylar toplamının, dış açı farkının yarısı.
> - Kuvvet: $AE \cdot EB = CE \cdot ED$; $PT^2 = PA \cdot PB$.
> - Ortak dış teğet $\sqrt{d^2 - (R - r)^2}$, iç teğet $\sqrt{d^2 - (R + r)^2}$.
> - Daire parçası = dilim − üçgen.
`,
};
