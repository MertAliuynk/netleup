// TYT Geometri konu anlatımları (1): Açılar, Dik Üçgen, Üçgende Alan, Benzerlik, Çokgenler

export const tytGeometri1: Record<string, string> = {
  "tyt-geometri/dogruda-ve-ucgende-acilar": String.raw`
Açılar geometrinin alfabesidir. Paralel doğruların bir kesenle oluşturduğu açılar, üçgenin iç ve dış açıları, açıortayların kesişim açıları ve üçgen eşitsizliği TYT Geometri'nin en sık sorulan temel bilgileridir. Bu konudaki kuralları ezberden değil, nedenleriyle bilmek ileri konulardaki çizimleri de kolaylaştırır.

## Açı türleri

> [!TANIM]
> - **Dar açı:** $0^\circ < \alpha < 90^\circ$; **dik açı:** $90^\circ$; **geniş açı:** $90^\circ < \alpha < 180^\circ$; **doğru açı:** $180^\circ$; **tam açı:** $360^\circ$.
> - **Tümler açılar:** Toplamı $90^\circ$. $\alpha$'nın tümleri $90^\circ - \alpha$.
> - **Bütünler açılar:** Toplamı $180^\circ$. $\alpha$'nın bütünleri $180^\circ - \alpha$.
> - **Ters açılar:** Kesişen iki doğrunun karşılıklı açıları; eşittir.

## Paralel iki doğru ve bir kesen

> [!KURAL]
> $d_1 \parallel d_2$ ise bir kesenle oluşan açılardan:
> - **Yöndeş açılar** eşittir (F biçimi).
> - **İç ters açılar** eşittir (Z biçimi).
> - **Karşı durumlu açılar** (aynı taraftaki iç açılar) bütünlerdir; toplamı $180^\circ$ (U biçimi).

> [!İPUCU] Zikzak (M) kuralı
> İki paralel doğru arasında kırık bir çizgi varsa, **sağa bakan açıların toplamı sola bakan açıların toplamına eşittir**. Örneğin paralellerden birine $30^\circ$, diğerine $45^\circ$ ile bağlanan tek kırılma noktasındaki açı $75^\circ$'dir.

## Üçgende açılar

> [!KURAL]
> - İç açılar toplamı $180^\circ$.
> - Bir dış açı, kendisine komşu olmayan iki iç açının toplamına eşittir.
> - Dış açılar toplamı $360^\circ$.
> - Büyük açının karşısında büyük kenar bulunur: $a > b \Leftrightarrow \hat{A} > \hat{B}$.

## Açıortayların kesişimi

> [!FORMÜL]
> $\hat{A}$ açısı verilen bir $ABC$ üçgeninde:
> - $B$ ve $C$'nin **iç** açıortaylarının kesişim açısı: $90^\circ + \dfrac{\hat{A}}{2}$
> - $B$ ve $C$'nin **dış** açıortaylarının kesişim açısı: $90^\circ - \dfrac{\hat{A}}{2}$
> - $B$'nin iç, $C$'nin dış açıortayının kesişim açısı: $\dfrac{\hat{A}}{2}$

## Üçgen eşitsizliği

> [!KURAL]
> Kenar uzunlukları $a$, $b$, $c$ olan bir üçgen çizilebilmesi için
> $$|b - c| < a < b + c$$
> Her kenar diğer ikisinin farkından büyük, toplamından küçüktür.

> [!DİKKAT]
> - Üçgen eşitsizliğinde eşitlik yoktur; $3, 4, 7$ kenarlı üçgen çizilemez (düz bir çizgi olur).
> - Dik açılı üçgende dik açının karşısındaki kenar (hipotenüs) en uzun kenardır.
> - Dış açı sorularında hangi iki iç açının toplandığına dikkat et: **komşu olmayan** iki iç açı.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> Bütünleri, tümlerinin 3 katı olan açı kaç derecedir?

> [!ÇÖZÜM]
> $180 - x = 3(90 - x) \Rightarrow 180 - x = 270 - 3x \Rightarrow 2x = 90 \Rightarrow x = 45^\circ$.

> [!ÖRNEK] Örnek 2
> $ABC$ üçgeninde $\hat{A} = 50^\circ$'dir. $B$ ve $C$ açılarının iç açıortayları $I$ noktasında kesişiyor. $\widehat{BIC}$ kaç derecedir?

> [!ÇÖZÜM]
> $90^\circ + \dfrac{50^\circ}{2} = 115^\circ$.
> Kontrol: $\hat{B} + \hat{C} = 130^\circ$, yarıları toplamı $65^\circ$; $180 - 65 = 115^\circ$.

> [!ÖRNEK] Örnek 3
> Kenar uzunlukları 3 cm, 7 cm ve $x$ cm olan bir üçgende $x$ kaç farklı tam sayı değeri alabilir?

> [!ÇÖZÜM]
> $7 - 3 < x < 7 + 3 \Rightarrow 4 < x < 10$. $x \in \{5, 6, 7, 8, 9\}$: 5 değer.

> [!ÖRNEK] Örnek 4
> $ABC$ üçgeninde $\hat{A} = 40^\circ$, $\hat{B} = 70^\circ$'dir. $C$ köşesindeki dış açı kaç derecedir? En uzun kenar hangisidir?

> [!ÇÖZÜM]
> Dış açı $40 + 70 = 110^\circ$. $\hat{C} = 70^\circ$; en büyük açılar $B$ ve $C$ eşit ($70^\circ$), bu yüzden en uzun kenarlar $b = |AC|$ ve $c = |AB|$ eşittir; en kısa kenar $a = |BC|$.

> [!ÖRNEK] Örnek 5
> $d_1 \parallel d_2$ doğruları arasındaki bir $K$ noktası, $d_1$ üzerindeki $A$ ve $d_2$ üzerindeki $B$ noktasına birleştiriliyor. $K$'nin sağında kalan açılar: $A$'da $35^\circ$, $B$'de $40^\circ$. $\widehat{AKB}$ kaç derecedir?

> [!ÇÖZÜM]
> Zikzak kuralı: $\widehat{AKB} = 35^\circ + 40^\circ = 75^\circ$.

## Özet

> [!ÖZET]
> - Tümler 90°, bütünler 180°; ters açılar eşit.
> - Paralellerde yöndeş ve iç ters açılar eşit, karşı durumlular bütünler; zikzakta sağ = sol.
> - Üçgende iç açılar 180°, dış açı = komşu olmayan iki iç açı toplamı.
> - İç açıortaylar $90 + A/2$, dış açıortaylar $90 - A/2$, iç-dış $A/2$.
> - $|b - c| < a < b + c$.
`,

  "tyt-geometri/dik-ucgen-ve-pisagor": String.raw`
Dik üçgen, geometrinin en çok kullanılan aracıdır: alan, dörtgen, çember ve katı cisim sorularının çoğunda bir yerde dik üçgen kurulur. Pisagor bağıntısı, özel üçgenler (30-60-90, 45-45-90), Öklid bağıntıları ve dik üçgende trigonometrik oranlar bu konunun dört temel taşıdır.

## Pisagor bağıntısı

> [!FORMÜL]
> Dik kenarları $a$, $b$ ve hipotenüsü $c$ olan dik üçgende:
> $$a^2 + b^2 = c^2$$

> [!İPUCU] Pisagor üçlüleri
> Sık çıkan üçlüleri ve katlarını tanımak işlem yükünü bitirir:
> - $3 - 4 - 5$ (ve $6 - 8 - 10$, $9 - 12 - 15$ …)
> - $5 - 12 - 13$
> - $8 - 15 - 17$
> - $7 - 24 - 25$

## Özel dik üçgenler

| Üçgen | Kenar oranları |
|---|---|
| $45^\circ - 45^\circ - 90^\circ$ | $1 : 1 : \sqrt{2}$ |
| $30^\circ - 60^\circ - 90^\circ$ | $1 : \sqrt{3} : 2$ ($30^\circ$'nin karşısı hipotenüsün yarısı) |
| $15^\circ - 75^\circ - 90^\circ$ | Hipotenüse ait yükseklik, hipotenüsün $\dfrac{1}{4}$'ü |

> [!KURAL]
> - $30^\circ$'lik açının karşısındaki kenar hipotenüsün **yarısıdır**.
> - Dik üçgende hipotenüse ait kenarortay, hipotenüsün yarısına eşittir. (Hipotenüsün orta noktası, üç köşeye eşit uzaklıktadır.)
> - Karenin köşegeni $a\sqrt{2}$, eşkenar üçgenin yüksekliği $\dfrac{a\sqrt{3}}{2}$'dir.

## Öklid bağıntıları

Dik açıdan hipotenüse inen yükseklik $h$, hipotenüsü $p$ ve $k$ parçalarına ayırsın ($p$, $b$ kenarına; $k$, $a$ kenarına komşu olsun).

> [!FORMÜL]
> - $h^2 = p \cdot k$
> - $a^2 = k \cdot c$, $\quad b^2 = p \cdot c$ (dik kenarın karesi = komşu parça × hipotenüs)
> - $a \cdot b = c \cdot h$ (iki yoldan alan)

## Dik üçgende trigonometrik oranlar

> [!TANIM]
> Dar açısı $\alpha$ olan dik üçgende:
> $$\sin\alpha = \frac{\text{karşı}}{\text{hipotenüs}} \qquad \cos\alpha = \frac{\text{komşu}}{\text{hipotenüs}} \qquad \tan\alpha = \frac{\text{karşı}}{\text{komşu}} \qquad \cot\alpha = \frac{\text{komşu}}{\text{karşı}}$$

| | $30^\circ$ | $45^\circ$ | $60^\circ$ |
|---|---|---|---|
| $\sin$ | $\frac{1}{2}$ | $\frac{\sqrt{2}}{2}$ | $\frac{\sqrt{3}}{2}$ |
| $\cos$ | $\frac{\sqrt{3}}{2}$ | $\frac{\sqrt{2}}{2}$ | $\frac{1}{2}$ |
| $\tan$ | $\frac{\sqrt{3}}{3}$ | $1$ | $\sqrt{3}$ |

> [!KURAL]
> - $\sin^2\alpha + \cos^2\alpha = 1$
> - Tümler açılarda: $\sin\alpha = \cos(90^\circ - \alpha)$, $\tan\alpha = \cot(90^\circ - \alpha)$

> [!DİKKAT]
> - Pisagor'u yalnızca **dik** üçgende kullan.
> - Öklid'de parçaları doğru kenarla eşleştir: dik kenar, kendisine **komşu** olan hipotenüs parçasıyla çarpılır.
> - Trigonometrik oranları dik açı için değil, **dar açılar** için yazarsın.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> Dik kenarları 6 ve 8 cm olan dik üçgende hipotenüs, hipotenüse ait yükseklik ve hipotenüse ait kenarortay kaç cm'dir?

> [!ÇÖZÜM]
> Hipotenüs 10 (6-8-10). Yükseklik $\dfrac{6 \cdot 8}{10} = 4{,}8$. Kenarortay $\dfrac{10}{2} = 5$.

> [!ÖRNEK] Örnek 2
> Hipotenüsü 10 cm olan $30^\circ - 60^\circ - 90^\circ$ üçgeninin dik kenarları kaç cm'dir?

> [!ÇÖZÜM]
> $30^\circ$'nin karşısı 5, $60^\circ$'nin karşısı $5\sqrt{3}$.

> [!ÖRNEK] Örnek 3
> Dik üçgende dik köşeden inen yükseklik hipotenüsü 4 ve 9 cm'lik parçalara ayırıyor. Yükseklik ve dik kenarlar kaç cm'dir?

> [!ÇÖZÜM]
> $h^2 = 4 \cdot 9 = 36 \Rightarrow h = 6$. Hipotenüs 13: dik kenarlar $\sqrt{4 \cdot 13} = 2\sqrt{13}$ ve $\sqrt{9 \cdot 13} = 3\sqrt{13}$.

> [!ÖRNEK] Örnek 4
> Dar açılarından biri $\alpha$ olan dik üçgende $\sin\alpha = \dfrac{3}{5}$ ise $\cos\alpha$ ve $\tan\alpha$ kaçtır?

> [!ÇÖZÜM]
> Karşı 3, hipotenüs 5 ⇒ komşu 4. $\cos\alpha = \dfrac{4}{5}$, $\tan\alpha = \dfrac{3}{4}$.

> [!ÖRNEK] Örnek 5
> 13 metrelik bir merdiven, ayağı duvardan 5 metre uzakta olacak şekilde duvara dayanıyor. Merdivenin üst ucu yerden kaç metre yüksektedir?

> [!ÇÖZÜM]
> $5 - 12 - 13$ üçlüsü: 12 metre.

## Özet

> [!ÖZET]
> - $a^2 + b^2 = c^2$; 3-4-5, 5-12-13, 8-15-17 üçlülerini tanı.
> - 30-60-90: $1 : \sqrt{3} : 2$; 45-45-90: $1 : 1 : \sqrt{2}$.
> - Öklid: $h^2 = pk$, dik kenar² = komşu parça × hipotenüs, $ab = ch$.
> - Hipotenüse ait kenarortay hipotenüsün yarısı.
`,

  "tyt-geometri/ucgende-alan": String.raw`
Üçgenin alanı taban ile yüksekliğin çarpımının yarısıdır; ama sınavda asıl sorulan, alanların birbirine **oranıdır**. Aynı yüksekliği paylaşan üçgenler, kenarortayın alanı ikiye bölmesi ve sinüslü alan formülü, bu konudaki soruların çoğunu birkaç satırda çözdürür.

## Alan formülleri

> [!FORMÜL]
> - Temel: $A = \dfrac{a \cdot h_a}{2}$
> - İki kenar ve aradaki açı: $A = \dfrac{1}{2} \cdot b \cdot c \cdot \sin\hat{A}$
> - Dik üçgen: $A = \dfrac{\text{dik kenarlar çarpımı}}{2}$
> - Eşkenar üçgen: $A = \dfrac{a^2\sqrt{3}}{4}$
> - Heron: $u = \dfrac{a + b + c}{2}$ olmak üzere $A = \sqrt{u(u - a)(u - b)(u - c)}$
> - İç teğet çember yarıçapı $r$ ile: $A = u \cdot r$

## Alan oranları

> [!KURAL]
> - **Yükseklikleri eşit** üçgenlerin alanları oranı, tabanları oranına eşittir.
> - $D$, $[BC]$ üzerinde ise $\dfrac{A(ABD)}{A(ADC)} = \dfrac{|BD|}{|DC|}$.
> - **Kenarortay** üçgeni alanca iki eşit parçaya böler.
> - Üç kenarortay üçgeni alanları eşit **6** parçaya ayırır. Ağırlık merkezi $G$ ile oluşan $GAB$, $GBC$, $GCA$ üçgenlerinin her biri toplam alanın $\dfrac{1}{3}$'üdür.
> - Ortak bir açıyı paylaşan üçgenlerin alanları oranı, o açıyı oluşturan kenarların çarpımlarının oranıdır:
> $$\frac{A(ADE)}{A(ABC)} = \frac{|AD| \cdot |AE|}{|AB| \cdot |AC|}$$

> [!İPUCU]
> Bilinmeyen alanlara $S$, $2S$ gibi değişkenler ver ve alan oranlarını tabanlardan yaz. Çoğu soru bu şekilde tek bilinmeyenli denkleme döner.

> [!DİKKAT]
> - Geniş açılı üçgende yükseklik üçgenin **dışına** düşebilir; tabanın uzantısına dik inilir.
> - Sinüslü alan formülünde açı, verilen iki kenarın **arasındaki** açı olmalıdır.
> - $\sin 150^\circ = \sin 30^\circ = \dfrac{1}{2}$; bütünler açıların sinüsleri eşittir.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> Kenarları 5, 5 ve 6 cm olan ikizkenar üçgenin alanı kaç cm²'dir?

> [!ÇÖZÜM]
> Tabana inen yükseklik tabanı ortalar: $\sqrt{25 - 9} = 4$. Alan $\dfrac{6 \cdot 4}{2} = 12$.
> Heron ile: $u = 8$, $\sqrt{8 \cdot 3 \cdot 3 \cdot 2} = \sqrt{144} = 12$.

> [!ÖRNEK] Örnek 2
> Kenarları 13, 14 ve 15 cm olan üçgenin alanı kaç cm²'dir?

> [!ÇÖZÜM]
> $u = 21$. $A = \sqrt{21 \cdot 8 \cdot 7 \cdot 6} = \sqrt{7056} = 84$.

> [!ÖRNEK] Örnek 3
> İki kenarı 6 ve 8 cm, bu kenarlar arasındaki açı $30^\circ$ olan üçgenin alanı kaç cm²'dir?

> [!ÇÖZÜM]
> $\dfrac{1}{2} \cdot 6 \cdot 8 \cdot \dfrac{1}{2} = 12$.

> [!ÖRNEK] Örnek 4
> $ABC$ üçgeninde $D \in [BC]$ ve $|BD| : |DC| = 2 : 3$'tür. $A(ABC) = 40$ cm² ise $A(ABD)$ kaç cm²'dir?

> [!ÇÖZÜM]
> Yükseklik ortak: $A(ABD) = 40 \cdot \dfrac{2}{5} = 16$.

> [!ÖRNEK] Örnek 5
> $ABC$ üçgeninin ağırlık merkezi $G$ ve $A(ABC) = 36$ cm²'dir. $A(GBC)$ kaç cm²'dir?

> [!ÇÖZÜM]
> $\dfrac{36}{3} = 12$.

> [!ÖRNEK] Örnek 6
> Kenarı 4 cm olan eşkenar üçgenin alanı kaç cm²'dir?

> [!ÇÖZÜM]
> $\dfrac{16\sqrt{3}}{4} = 4\sqrt{3}$.

## Özet

> [!ÖZET]
> - $A = \frac{a h}{2} = \frac{1}{2} b c \sin A$; eşkenar $\frac{a^2\sqrt{3}}{4}$; Heron.
> - Yükseklik ortaksa alanlar oranı = tabanlar oranı.
> - Kenarortay alanı ikiye, üç kenarortay altıya böler.
> - Bilinmeyen alanlara $S$ de, oranlardan denklem kur.
`,

  "tyt-geometri/ucgende-benzerlik": String.raw`
İki üçgen, açıları eşit ve kenarları orantılı ise benzerdir. Benzerlik; paralel doğrularla oluşan üçgenler, gölge ve yükseklik problemleri, açıortay teoremi ve alan oranları gibi pek çok sorunun anahtarıdır. Benzerlik oranını bulduğunda kenarlar, alanlar ve çevreler hakkında her şeyi bilirsin.

## Benzerlik kuralları

> [!KURAL]
> İki üçgen aşağıdakilerden biri sağlanırsa benzerdir:
> - **A.A:** İki açısı eşit.
> - **K.A.K:** İki kenarı orantılı ve bu kenarlar arasındaki açılar eşit.
> - **K.K.K:** Üç kenarı orantılı.

> [!FORMÜL] Benzerlik oranı $k$ ise
> - Kenarlar, yükseklikler, kenarortaylar, açıortaylar ve çevreler oranı: $k$
> - Alanlar oranı: $k^2$
> - (Katı cisimlerde) hacimler oranı: $k^3$

## Temel benzerlik (paralellik)

> [!KURAL]
> $ABC$ üçgeninde $[DE] \parallel [BC]$ ($D \in [AB]$, $E \in [AC]$) ise $ADE \sim ABC$ ve
> $$\frac{|AD|}{|AB|} = \frac{|AE|}{|AC|} = \frac{|DE|}{|BC|}$$
> **Tales:** Ayrıca $\dfrac{|AD|}{|DB|} = \dfrac{|AE|}{|EC|}$. (Bu oranda $DE$ kenarı **yoktur**.)

> [!İPUCU] Kelebek (papyon) benzerliği
> $[AB] \parallel [CD]$ ve köşegenler $E$'de kesişiyorsa $ABE \sim CDE$; $\dfrac{|AE|}{|EC|} = \dfrac{|BE|}{|ED|} = \dfrac{|AB|}{|CD|}$.

## Açıortay teoremi

> [!FORMÜL]
> $[AD]$, $\hat{A}$'nın **iç** açıortayı ise:
> $$\frac{|AB|}{|AC|} = \frac{|BD|}{|DC|}$$
> Dış açıortay için de aynı oran, $D$ noktası $BC$'nin uzantısında olacak şekilde geçerlidir.

## Dik üçgende benzerlik

Dik açıdan hipotenüse inen yükseklik, dik üçgeni birbirine ve büyük üçgene benzer iki üçgene ayırır. Öklid bağıntıları bu benzerlikten gelir.

> [!DİKKAT]
> - Oranı yazarken **karşılık gelen** kenarları eşleştir: eşit açıların karşısındaki kenarlar karşılıklıdır.
> - Tales oranı ($AD/DB$) ile temel benzerlik oranını ($AD/AB$) karıştırma; $DE$ kenarı varsa ikincisini kullan.
> - Alan oranı kenar oranının **karesidir**; kenarlar 2 katı ise alan 4 katıdır.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> $ABC$ üçgeninde $[DE] \parallel [BC]$, $|AD| = 4$, $|DB| = 6$, $|DE| = 6$ cm'dir. $|BC|$ kaç cm'dir?

> [!ÇÖZÜM]
> $\dfrac{4}{10} = \dfrac{6}{|BC|} \Rightarrow |BC| = 15$.

> [!ÖRNEK] Örnek 2
> Benzerlik oranı $\dfrac{2}{3}$ olan iki üçgenden küçüğünün alanı 12 cm² ise büyüğünün alanı kaç cm²'dir?

> [!ÇÖZÜM]
> Alan oranı $\dfrac{4}{9}$: $\dfrac{12}{x} = \dfrac{4}{9} \Rightarrow x = 27$.

> [!ÖRNEK] Örnek 3
> $ABC$ üçgeninde $|AB| = 6$, $|AC| = 9$, $|BC| = 10$ cm'dir. $\hat{A}$'nın iç açıortayı $[BC]$'yi $D$'de kesiyor. $|BD|$ kaç cm'dir?

> [!ÇÖZÜM]
> $\dfrac{|BD|}{|DC|} = \dfrac{6}{9} = \dfrac{2}{3}$. 10'u $2 : 3$ böl: $|BD| = 4$, $|DC| = 6$.

> [!ÖRNEK] Örnek 4
> Boyu 2 m olan bir çubuğun gölgesi 3 m iken, aynı anda bir ağacın gölgesi 12 m'dir. Ağaç kaç metredir?

> [!ÇÖZÜM]
> Güneş ışınları paralel, üçgenler benzer: $\dfrac{2}{3} = \dfrac{h}{12} \Rightarrow h = 8$ m.

> [!ÖRNEK] Örnek 5
> $ABCD$ yamuğunda $[AB] \parallel [DC]$, $|AB| = 4$, $|DC| = 6$ cm'dir. Köşegenler $E$'de kesişiyor ve $|AC| = 15$ cm'dir. $|AE|$ kaç cm'dir?

> [!ÇÖZÜM]
> Kelebek: $\dfrac{|AE|}{|EC|} = \dfrac{4}{6} = \dfrac{2}{3}$. 15'i $2 : 3$ böl: $|AE| = 6$.

## Özet

> [!ÖZET]
> - A.A, K.A.K, K.K.K ile benzerlik.
> - Kenarlar oranı $k$, alanlar $k^2$, hacimler $k^3$.
> - Paralellikte $AD/AB = AE/AC = DE/BC$; Tales'te $AD/DB = AE/EC$.
> - İç açıortay: $AB/AC = BD/DC$.
`,

  "tyt-geometri/cokgenler": String.raw`
Çokgenler konusu, $n$ kenarlı bir çokgenin iç ve dış açıları, köşegen sayısı ve düzgün çokgenlerin özellikleri üzerine kuruludur. Formüller az ama sık kullanılır; özellikle düzgün altıgenin altı eşkenar üçgene ayrılması alan sorularında anahtar bilgidir.

## Temel formüller

> [!FORMÜL]
> $n$ kenarlı bir dışbükey çokgende:
> - İç açılar toplamı: $(n - 2) \cdot 180^\circ$
> - Dış açılar toplamı: $360^\circ$ (her zaman)
> - Bir köşeden çizilebilen köşegen sayısı: $n - 3$
> - Bir köşeden çizilen köşegenlerin ayırdığı üçgen sayısı: $n - 2$
> - Toplam köşegen sayısı: $\dfrac{n(n - 3)}{2}$

## Düzgün çokgenler

Tüm kenarları ve tüm açıları eşit olan çokgene **düzgün çokgen** denir.

> [!FORMÜL]
> - Bir dış açı: $\dfrac{360^\circ}{n}$
> - Bir iç açı: $\dfrac{(n - 2) \cdot 180^\circ}{n} = 180^\circ - \dfrac{360^\circ}{n}$
> - Bir iç açı ile bir dış açı bütünlerdir.

| $n$ | Ad | Bir iç açı | Bir dış açı |
|---|---|---|---|
| 3 | Eşkenar üçgen | 60° | 120° |
| 4 | Kare | 90° | 90° |
| 5 | Düzgün beşgen | 108° | 72° |
| 6 | Düzgün altıgen | 120° | 60° |
| 8 | Düzgün sekizgen | 135° | 45° |

## Düzgün altıgen

> [!KURAL]
> Kenarı $a$ olan düzgün altıgen, merkezden köşelere çizilen doğrularla **6 eşkenar üçgene** ayrılır.
> - Alan: $6 \cdot \dfrac{a^2\sqrt{3}}{4} = \dfrac{3a^2\sqrt{3}}{2}$
> - Uzun köşegen $2a$, kısa köşegen $a\sqrt{3}$.

> [!İPUCU]
> Dış açı sorusu görünce önce $\dfrac{360}{n}$'i düşün; iç açıdan $n$ bulmak yerine dış açıya ($180 - \text{iç açı}$) geçmek daha hızlıdır.

> [!DİKKAT]
> - Dış açılar toplamı kenar sayısına bağlı değildir: her zaman $360^\circ$.
> - Köşegen sayısı formülünde 2'ye bölmeyi unutma; her köşegen iki uçtan sayılır.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> İç açıları toplamı $1440^\circ$ olan çokgenin kaç kenarı vardır?

> [!ÇÖZÜM]
> $(n - 2) \cdot 180 = 1440 \Rightarrow n - 2 = 8 \Rightarrow n = 10$.

> [!ÖRNEK] Örnek 2
> Bir dış açısı $24^\circ$ olan düzgün çokgenin kaç kenarı vardır?

> [!ÇÖZÜM]
> $\dfrac{360}{24} = 15$.

> [!ÖRNEK] Örnek 3
> Sekizgenin kaç köşegeni vardır?

> [!ÇÖZÜM]
> $\dfrac{8 \cdot 5}{2} = 20$.

> [!ÖRNEK] Örnek 4
> Bir iç açısı, bir dış açısının 4 katı olan düzgün çokgenin kaç kenarı vardır?

> [!ÇÖZÜM]
> Dış açı $x$, iç açı $4x$: $5x = 180 \Rightarrow x = 36^\circ$. $n = \dfrac{360}{36} = 10$.

> [!ÖRNEK] Örnek 5
> Kenarı 2 cm olan düzgün altıgenin alanı kaç cm²'dir?

> [!ÇÖZÜM]
> $6 \cdot \dfrac{4\sqrt{3}}{4} = 6\sqrt{3}$.

## Özet

> [!ÖZET]
> - İç açılar $(n-2) \cdot 180°$, dış açılar 360°.
> - Köşegen sayısı $\frac{n(n-3)}{2}$.
> - Düzgün çokgende bir dış açı $\frac{360°}{n}$.
> - Düzgün altıgen = 6 eşkenar üçgen.
`,
};
