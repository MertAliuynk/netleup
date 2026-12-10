// AYT Fizik konu anlatımları (1): Vektörler, Bağıl Hareket, Newton'un Hareket Yasaları, Atışlar

export const aytFizik1: Record<string, string> = {
  "ayt-fizik/vektorler": String.raw`
Vektörler; kuvvet, hız, ivme, yer değiştirme gibi yönü olan büyüklükleri ifade etmenin dilidir. Vektörlerin toplanması, çıkarılması, bileşenlerine ayrılması ve bileşke vektörün büyüklüğü AYT Fizik'in mekanik sorularının neredeyse hepsinde kullanılır.

## Vektörün özellikleri

> [!TANIM]
> Bir vektör; **büyüklük** (şiddet), **doğrultu**, **yön** ve **başlangıç noktası** ile belirlenir. Büyüklükleri, doğrultuları ve yönleri aynı olan vektörler eşittir; başlangıç noktaları farklı olabilir.
> - $\vec{A}$ ile $-\vec{A}$ aynı büyüklükte, zıt yönlüdür.
> - Vektör bir skalerle çarpılınca büyüklüğü o kadar katına çıkar; skaler negatifse yönü ters döner.

## Vektörlerin toplanması

> [!KURAL]
> - **Uç uca ekleme:** İkinci vektörün başlangıcı birincinin ucuna konur; bileşke, ilk vektörün başlangıcından son vektörün ucuna çizilir.
> - **Paralelkenar yöntemi:** İki vektör aynı başlangıç noktasına taşınır, paralelkenarın köşegeni bileşkedir.
> - Kapalı bir çokgen oluşturan vektörlerin bileşkesi **sıfırdır**.

> [!FORMÜL] Bileşke büyüklüğü
> Aralarındaki açı $\theta$ olan $\vec{A}$ ve $\vec{B}$ için:
> $$R^2 = A^2 + B^2 + 2AB\cos\theta$$
> - Aynı yönlü ($\theta = 0°$): $R = A + B$ (en büyük)
> - Zıt yönlü ($\theta = 180°$): $R = |A - B|$ (en küçük)
> - Dik ($\theta = 90°$): $R = \sqrt{A^2 + B^2}$
> - Her durumda $|A - B| \leq R \leq A + B$
> - Eşit büyüklükte iki vektör: $\theta = 60°$ ise $R = A\sqrt{3}$; $\theta = 120°$ ise $R = A$.

## Vektörlerin çıkarılması

$\vec{A} - \vec{B} = \vec{A} + (-\vec{B})$. Aynı başlangıç noktalı iki vektörde fark vektörü, $\vec{B}$'nin ucundan $\vec{A}$'nın ucuna çizilir.

## Bileşenlere ayırma

> [!FORMÜL]
> Yatayla $\theta$ açısı yapan $\vec{F}$ vektörü için:
> $$F_x = F\cos\theta \qquad F_y = F\sin\theta$$
> Bileşke bulunurken tüm vektörlerin $x$ ve $y$ bileşenleri ayrı ayrı toplanır: $R = \sqrt{R_x^2 + R_y^2}$.
> Sınavlarda sık kullanılan değerler: $\sin 37° = \cos 53° = 0{,}6$; $\cos 37° = \sin 53° = 0{,}8$.

> [!DİKKAT]
> - Vektörlerin büyüklükleri doğrudan toplanmaz; yalnızca aynı yönlü vektörlerde $R = A + B$ olur.
> - Üç kuvvet dengedeyse herhangi ikisinin bileşkesi üçüncüye eşit büyüklükte ve zıt yönlüdür.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> Büyüklükleri 3 N ve 4 N olan iki kuvvetin bileşkesi hangi aralıkta olabilir? Kuvvetler dik ise bileşke kaçtır?

> [!ÇÖZÜM]
> $1 \leq R \leq 7$ N. Dik ise $R = \sqrt{9 + 16} = 5$ N.

> [!ÖRNEK] Örnek 2
> Büyüklükleri 10'ar N olan iki kuvvet arasındaki açı 120° ise bileşke kaç N'dur?

> [!ÇÖZÜM]
> Eşit büyüklükte, 120° açılı iki vektörün bileşkesi her birine eşittir: $R = 10$ N.
> Formülle: $R^2 = 100 + 100 + 200 \cdot \left(-\tfrac{1}{2}\right) = 100$.

> [!ÖRNEK] Örnek 3
> Yatayla 37° açı yapan 10 N'luk kuvvetin yatay ve düşey bileşenleri kaç N'dur?

> [!ÇÖZÜM]
> $F_x = 10 \cdot 0{,}8 = 8$ N, $F_y = 10 \cdot 0{,}6 = 6$ N.

> [!ÖRNEK] Örnek 4
> Bir cisme doğuya 6 N, kuzeye 10 N ve güneye 2 N kuvvet etki ediyor. Bileşke kuvvet kaç N'dur?

> [!ÇÖZÜM]
> $R_x = 6$, $R_y = 10 - 2 = 8$: $R = \sqrt{36 + 64} = 10$ N.

## Özet

> [!ÖZET]
> - $R^2 = A^2 + B^2 + 2AB\cos\theta$; $|A - B| \leq R \leq A + B$.
> - Eşit vektörlerde 60° → $A\sqrt{3}$, 120° → $A$.
> - Bileşenler: $F\cos\theta$, $F\sin\theta$; bileşkede bileşenleri ayrı topla.
> - Kapalı çokgen oluşturan vektörlerin bileşkesi sıfır.
`,

  "ayt-fizik/bagil-hareket": String.raw`
Hareket, gözlemciye göre tanımlanır: trende oturan bir yolcu trene göre durgun, yere göre hareketlidir. Bağıl hareket, bir cismin başka bir hareketli gözlemciye göre hızını inceler. Nehirde yüzen kayık ve rüzgârda uçan uçak soruları da bu konunun içindedir.

## Bağıl hız

> [!FORMÜL]
> $K$ gözlemcisine göre $L$ cisminin hızı:
> $$\vec{v}_{\text{bağıl}} = \vec{v}_L - \vec{v}_K$$
> "Gözlemcinin hızını çıkar" kuralı her durumda geçerlidir.

> [!KURAL]
> - Aynı yönde giden iki araçtan birine göre diğerinin hızı, hızlarının **farkı** kadardır.
> - Zıt yönde giden iki araçtan birine göre diğerinin hızı, hızlarının **toplamı** kadardır.
> - Hızlar dik ise bağıl hızın büyüklüğü $\sqrt{v_1^2 + v_2^2}$'dir.

## Akıntılı ortamda hareket

> [!KURAL]
> Bir kayığın yere göre hızı, suya göre hızı ile akıntı hızının vektörel toplamıdır:
> $$\vec{v}_{\text{yere göre}} = \vec{v}_{\text{suya göre}} + \vec{v}_{\text{akıntı}}$$
> - Karşı kıyıya geçiş süresi, yalnızca kayığın **suya göre hızının akıntıya dik bileşenine** bağlıdır: $t = \dfrac{d}{v_{\text{dik}}}$. Akıntı hızı bu süreyi değiştirmez.
> - Akıntının kayığı sürüklediği mesafe: $x = v_{\text{akıntı}} \cdot t$.
> - Kayık **en kısa sürede** karşıya geçmek için burnunu kıyıya dik tutmalıdır.
> - Kayığın tam karşı noktaya varması için suya göre hızının akıntıya ters yönde bir bileşeni olmalı ve bu bileşen akıntı hızına eşit olmalıdır.

## Yağmur ve rüzgâr örnekleri

Düşey yağan yağmur, hareketli bir araçtaki gözlemciye **eğik** yağıyor gibi görünür; çünkü gözlemcinin hızı çıkarıldığında yağmura göre ters yönlü yatay bir bileşen eklenir.

> [!DİKKAT]
> - Bağıl hız formülünde çıkarılan hız **gözlemcinin** hızıdır.
> - Akıntılı nehirde karşıya geçiş süresi akıntı hızına bağlı değildir; ama varılan nokta bağlıdır.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> $K$ aracı doğuya 60 km/sa, $L$ aracı doğuya 80 km/sa hızla gidiyor. $K$'deki gözlemciye göre $L$'nin hızı nedir? $L$ batıya gitseydi ne olurdu?

> [!ÇÖZÜM]
> $v = 80 - 60 = 20$ km/sa doğuya. $L$ batıya gitseydi: $-80 - 60 = -140$, yani 140 km/sa batıya.

> [!ÖRNEK] Örnek 2
> Genişliği 120 m olan bir nehirde akıntı hızı 3 m/s'dir. Kayık suya göre 4 m/s hızla, burnu kıyıya dik olacak şekilde hareket ediyor. Karşıya kaç saniyede geçer? Kaç metre sürüklenir? Yere göre hızı kaçtır?

> [!ÇÖZÜM]
> $t = \dfrac{120}{4} = 30$ s. Sürüklenme $3 \cdot 30 = 90$ m. Yere göre hız $\sqrt{4^2 + 3^2} = 5$ m/s.

> [!ÖRNEK] Örnek 3
> Doğuya 30 m/s hızla giden bir araçtaki gözlemci, kuzeye 40 m/s hızla giden bir aracı hangi hızla görür?

> [!ÇÖZÜM]
> $\vec{v}_{\text{bağıl}} = (0, 40) - (30, 0) = (-30, 40)$; büyüklük $50$ m/s, kuzeybatı yönünde.

## Özet

> [!ÖZET]
> - $\vec{v}_{\text{bağıl}} = \vec{v}_{\text{cisim}} - \vec{v}_{\text{gözlemci}}$.
> - Aynı yön: fark; zıt yön: toplam; dik: Pisagor.
> - Nehirde geçiş süresi $t = d / v_{\text{dik}}$, sürüklenme $v_{\text{akıntı}} \cdot t$.
`,

  "ayt-fizik/newton-un-hareket-yasalari": String.raw`
Newton'un hareket yasaları, kuvvet ile hareket arasındaki ilişkiyi açıklar. AYT'de bu yasalar bağlı cisimler, ip gerilmesi, sürtünmeli eğik düzlem, makara sistemleri ve asansör gibi daha karmaşık sistemlere uygulanır. Doğru serbest cisim diyagramı çizmek bu konunun anahtarıdır.

## Yasalar

> [!KURAL]
> 1. **Eylemsizlik:** Net kuvvet sıfırsa cisim durgunsa durgun kalır, hareketliyse sabit hızla doğrusal hareket eder.
> 2. **Dinamiğin temel yasası:** $\vec{F}_{\text{net}} = m \cdot \vec{a}$
> 3. **Etki-tepki:** İki cisim birbirine eşit büyüklükte, zıt yönlü kuvvet uygular; kuvvetler farklı cisimlere etki eder.

## Sürtünme kuvveti

> [!FORMÜL]
> - **Statik sürtünme:** Cisim hareketsizken uygulanan kuvveti dengeler; en büyük değeri $f_{s,\max} = k_s N$.
> - **Kinetik sürtünme:** Hareket sırasında $f_k = k_k N$ (genellikle $k_k < k_s$).
> - Sürtünme kuvveti temas yüzeyinin alanına bağlı değildir; yüzeyin cinsine ve tepki kuvvetine bağlıdır.

## Eğik düzlem

> [!FORMÜL]
> Eğim açısı $\theta$ olan düzlemde ağırlığın bileşenleri:
> - Düzleme paralel: $mg\sin\theta$ (cismi aşağı kaydırmaya çalışır)
> - Düzleme dik: $mg\cos\theta$ ⇒ $N = mg\cos\theta$
> - Sürtünmesiz düzlemde ivme: $a = g\sin\theta$
> - Sürtünmeli düzlemde aşağı kayarken: $a = g(\sin\theta - k\cos\theta)$

## Bağlı cisimler ve makaralar

> [!KURAL]
> - Birbirine bağlı cisimlerin hepsi **aynı ivmeyle** hareket eder: $a = \dfrac{F_{\text{net}}}{m_{\text{toplam}}}$.
> - İp gerilmesini bulmak için sistemin bir parçasını tek başına incele: o parçaya etki eden net kuvvet $= m_{\text{parça}} \cdot a$.
> - **Atwood makinesi** (sabit makaradan sarkan iki kütle): $a = \dfrac{(m_1 - m_2)g}{m_1 + m_2}$.

## Asansör (görünür ağırlık)

> [!FORMÜL]
> Asansör içindeki kişinin tartıda okunan değeri (tepki kuvveti):
> - Yukarı yönlü ivme ($a$ yukarı): $N = m(g + a)$ → kişi kendini ağır hisseder.
> - Aşağı yönlü ivme: $N = m(g - a)$ → hafif hisseder. Serbest düşmede $N = 0$.
> - Sabit hızla hareket: $N = mg$.
> "İvmenin yönü" önemlidir; hareketin yönü değil. Yukarı çıkarken yavaşlayan asansörün ivmesi aşağı yönlüdür.

> [!DİKKAT]
> - Serbest cisim diyagramında yalnızca **o cisme** etki eden kuvvetleri çiz.
> - Statik sürtünme, uygulanan kuvvet kadardır (en büyük değerini aşmadıkça); her zaman $kN$ değildir.
> - Eğik düzlemde tepki kuvveti $mg$ değil, $mg\cos\theta$'dır.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> Sürtünmesiz yatay düzlemde, iple bağlı 2 kg ve 3 kg kütleli cisimlerden 3 kg'lık olan 20 N'luk kuvvetle çekiliyor. Sistemin ivmesi ve ip gerilmesi nedir?

> [!ÇÖZÜM]
> $a = \dfrac{20}{5} = 4$ m/s². İp yalnızca 2 kg'lık cismi çeker: $T = 2 \cdot 4 = 8$ N.

> [!ÖRNEK] Örnek 2
> Eğim açısı 37° olan bir düzlemde cisim serbest bırakılıyor. Düzlem sürtünmesizse ve sürtünme katsayısı 0,5 ise ivmeler nedir? ($g = 10$ m/s²)

> [!ÇÖZÜM]
> Sürtünmesiz: $a = 10 \cdot 0{,}6 = 6$ m/s². Sürtünmeli: $a = 10(0{,}6 - 0{,}5 \cdot 0{,}8) = 2$ m/s².

> [!ÖRNEK] Örnek 3
> 60 kg kütleli bir kişi, yukarı yönde 2 m/s² ivmeyle hızlanan asansördeki tartının üzerinde duruyor. Tartı kaç N gösterir?

> [!ÇÖZÜM]
> $N = 60(10 + 2) = 720$ N.

> [!ÖRNEK] Örnek 4
> Sürtünmesiz sabit bir makaradan geçen ipin uçlarına 3 kg ve 2 kg kütleler asılıyor. İvme ve ip gerilmesi nedir?

> [!ÇÖZÜM]
> $a = \dfrac{(3 - 2) \cdot 10}{5} = 2$ m/s². 2 kg için: $T - 20 = 2 \cdot 2 \Rightarrow T = 24$ N.

## Özet

> [!ÖZET]
> - $F_{\text{net}} = ma$; bağlı cisimlerde ortak ivme $\frac{F_{\text{net}}}{m_{\text{top}}}$.
> - Eğik düzlem: $mg\sin\theta$ paralel, $N = mg\cos\theta$.
> - Atwood: $a = \frac{(m_1 - m_2)g}{m_1 + m_2}$.
> - Asansör: yukarı ivmede $N = m(g + a)$, aşağı ivmede $m(g - a)$.
`,

  "ayt-fizik/atislar": String.raw`
Atış hareketleri, yer çekimi etkisindeki cisimlerin hareketidir: serbest düşme, düşey atış, yatay atış ve eğik atış. Bu hareketlerin hepsi, yatay ve düşey hareketlerin **birbirinden bağımsız** incelenmesiyle çözülür. AYT'de menzil, uçuş süresi ve maksimum yükseklik hesapları sık çıkar.

## Temel ilke

> [!KURAL]
> Hava direnci ihmal edildiğinde:
> - **Yatay** doğrultuda kuvvet yoktur → hız sabittir (düzgün doğrusal hareket).
> - **Düşey** doğrultuda $g$ ivmesi vardır → düzgün değişen hareket.
> - İki hareket birbirini etkilemez; **süre ortaktır**.

## Düşey atış

> [!FORMÜL]
> Yukarı doğru $v_0$ hızıyla atılan cisim için:
> - $v = v_0 - gt$, $\quad h = v_0 t - \dfrac{1}{2}gt^2$
> - Çıkış süresi: $t_{\text{çıkış}} = \dfrac{v_0}{g}$; toplam uçuş süresi (aynı seviyeye dönüş): $\dfrac{2v_0}{g}$
> - Maksimum yükseklik: $h_{\max} = \dfrac{v_0^2}{2g}$
> - Cisim aynı seviyeye atıldığı hızla geri döner.

## Yatay atış

> [!FORMÜL]
> $h$ yüksekliğinden $v_0$ hızıyla yatay atılan cisim için:
> - Uçuş süresi: $t = \sqrt{\dfrac{2h}{g}}$ (yalnızca yüksekliğe bağlı)
> - Menzil: $x = v_0 \cdot t$
> - Yere çarpma anında: $v_x = v_0$, $v_y = gt$
> Aynı yükseklikten yatay atılan ve serbest bırakılan cisimler yere **aynı anda** düşer.

## Eğik atış

> [!FORMÜL]
> Yatayla $\theta$ açısıyla $v_0$ hızında atılan cisim için:
> - $v_x = v_0\cos\theta$ (sabit), $\quad v_{0y} = v_0\sin\theta$
> - Uçuş süresi: $t = \dfrac{2v_0\sin\theta}{g}$
> - Maksimum yükseklik: $h_{\max} = \dfrac{(v_0\sin\theta)^2}{2g}$
> - Menzil: $R = \dfrac{v_0^2 \sin 2\theta}{g}$
> - Menzil $\theta = 45°$'de en büyüktür; toplamı 90° olan açılarla (30° ve 60° gibi) atılan cisimlerin menzilleri eşittir.
> - Tepe noktasında hız sıfır değildir; yalnızca yatay bileşen ($v_0\cos\theta$) kalır.

~~~grafik
y = 0.75x - x^2/320 [0..240]
x: 0..250
y: 0..60
nokta: 120, 45 tepe
eksen: x (m), y (m)
~~~

Grafik, 50 m/s hızla yatayla 37° açıyla atılan bir cismin yörüngesidir: menzil 240 m, en büyük yükseklik 45 m.

> [!DİKKAT]
> - Uçuş süresini düşey hareket belirler; yatay hız süreyi değiştirmez.
> - Tepe noktasında **düşey** hız sıfırdır, ivme yine $g$'dir.
> - Eğik atışta menzil formülü yalnızca cisim **aynı yüksekliğe** düşüyorsa geçerlidir.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> Yerden 30 m/s hızla düşey yukarı atılan cismin çıkış süresi, maksimum yüksekliği ve havada kalma süresi nedir? ($g = 10$ m/s²)

> [!ÇÖZÜM]
> $t_{\text{çıkış}} = 3$ s, $h_{\max} = \dfrac{900}{20} = 45$ m, toplam süre 6 s.

> [!ÖRNEK] Örnek 2
> 80 m yükseklikten 15 m/s hızla yatay atılan cisim kaç saniyede yere düşer ve atıldığı noktadan yatayda kaç m uzağa düşer?

> [!ÇÖZÜM]
> $t = \sqrt{\dfrac{160}{10}} = 4$ s. $x = 15 \cdot 4 = 60$ m. Yere çarpmada $v_y = 40$ m/s.

> [!ÖRNEK] Örnek 3
> Yerden 50 m/s hızla yatayla 37° açıyla atılan cismin uçuş süresi, maksimum yüksekliği ve menzili nedir?

> [!ÇÖZÜM]
> $v_x = 40$ m/s, $v_{0y} = 30$ m/s. $t = \dfrac{2 \cdot 30}{10} = 6$ s, $h_{\max} = \dfrac{900}{20} = 45$ m, $R = 40 \cdot 6 = 240$ m.

> [!ÖRNEK] Örnek 4
> Aynı hızla 30° ve 60° açılarla atılan iki cismin menzil ve uçuş süreleri karşılaştırınız.

> [!ÇÖZÜM]
> $\sin 60° = \sin 120°$ olduğundan menziller eşittir. Uçuş süresi $\sin\theta$ ile orantılı: 60° ile atılan daha uzun süre havada kalır ve daha yükseğe çıkar.

## Özet

> [!ÖZET]
> - Yatay: sabit hız; düşey: $g$ ivmesi; süre ortak.
> - Düşey atış: $t_{\text{çıkış}} = v_0/g$, $h_{\max} = v_0^2/2g$.
> - Yatay atış: $t = \sqrt{2h/g}$, $x = v_0t$.
> - Eğik atış: $R = v_0^2\sin 2\theta / g$, en büyük 45°'de; tamamlayıcı açılarda menzil eşit.
`,
};
