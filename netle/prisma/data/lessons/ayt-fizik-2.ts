// AYT Fizik konu anlatımları (2): İtme ve Momentum, Tork ve Denge, Çembersel Hareket,
// Basit Harmonik Hareket

export const aytFizik2: Record<string, string> = {
  "ayt-fizik/itme-ve-momentum": String.raw`
Momentum, bir cismin kütlesi ile hızının çarpımıdır ve hareketin "miktarını" ölçer. İtme, kuvvetin zamanla çarpımıdır ve momentumdaki değişime eşittir. Momentumun korunumu; çarpışmalar, patlamalar ve geri tepme olaylarını açıklar. AYT'de çarpışma ve F-t grafiği soruları sık çıkar.

## Momentum ve itme

> [!FORMÜL]
> - Momentum: $\vec{p} = m \cdot \vec{v}$ (vektörel, birimi kg·m/s)
> - İtme: $\vec{I} = \vec{F} \cdot \Delta t$ (birimi N·s)
> - **İtme-momentum ilişkisi:** $\vec{F} \cdot \Delta t = \Delta\vec{p} = m\vec{v}_{\text{son}} - m\vec{v}_{\text{ilk}}$
> - Kuvvet-zaman grafiğinin altındaki alan **itmeyi** verir.

> [!İPUCU]
> Hava yastığı, eldiven, kask ve dizlerin bükülmesi çarpışma süresini ($\Delta t$) uzatır; aynı momentum değişimi daha uzun sürede gerçekleştiği için cisme etki eden **ortalama kuvvet azalır**.

## Momentumun korunumu

> [!KURAL]
> Bir sisteme etki eden **dış kuvvetlerin bileşkesi sıfırsa** sistemin toplam momentumu korunur:
> $$m_1\vec{v}_1 + m_2\vec{v}_2 = m_1\vec{v}_1' + m_2\vec{v}_2'$$
> Momentum vektörel olduğundan yönler işaretle (+/−) gösterilir.

## Çarpışma türleri

| Tür | Momentum | Kinetik enerji |
|---|---|---|
| Esnek çarpışma | Korunur | Korunur |
| Esnek olmayan çarpışma | Korunur | Bir kısmı ısı, ses, deformasyon enerjisine dönüşür |
| Tamamen esnek olmayan (yapışma) | Korunur; ortak hız $v = \dfrac{m_1v_1 + m_2v_2}{m_1 + m_2}$ | En fazla kayıp |

> [!KURAL] Patlama ve geri tepme
> Başlangıçta durgun bir sistem parçalanırsa toplam momentum sıfır kalır: $m_1v_1 = m_2v_2$ (parçalar zıt yönde gider). Tüfeğin geri tepmesi ve roketlerin hareketi bu ilkeyle açıklanır.

> [!DİKKAT]
> - Duvardan geri sekmede hız yön değiştirir: $\Delta p = m(v_{\text{son}} - v_{\text{ilk}})$ hesaplanırken yönlere işaret ver; 20 m/s ile çarpıp 20 m/s ile dönen cisimde hız değişimi 40 m/s'dir.
> - Momentum korunur ama kinetik enerji her çarpışmada korunmaz.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> 0,5 kg kütleli bir top duvara 20 m/s hızla dik çarpıp aynı hızla geri dönüyor. Momentum değişimi kaçtır? Çarpışma 0,1 s sürdüyse duvarın topa uyguladığı ortalama kuvvet kaç N'dur?

> [!ÇÖZÜM]
> $\Delta p = 0{,}5 \cdot (-20 - 20) = -20$ kg·m/s (büyüklüğü 20). $F = \dfrac{20}{0{,}1} = 200$ N.

> [!ÖRNEK] Örnek 2
> 4 m/s hızla giden 3 kg'lık cisim durmakta olan 1 kg'lık cisme çarpıp yapışıyor. Ortak hız ve kinetik enerji kaybı nedir?

> [!ÇÖZÜM]
> $v = \dfrac{3 \cdot 4}{4} = 3$ m/s. İlk $E_k = \dfrac{1}{2} \cdot 3 \cdot 16 = 24$ J, son $E_k = \dfrac{1}{2} \cdot 4 \cdot 9 = 18$ J; kayıp 6 J.

> [!ÖRNEK] Örnek 3
> Durgun hâldeki 5 kg kütleli bir cisim patlayarak 2 kg ve 3 kg'lık iki parçaya ayrılıyor. 2 kg'lık parça 15 m/s hızla gidiyorsa diğer parçanın hızı nedir?

> [!ÇÖZÜM]
> $2 \cdot 15 = 3 \cdot v \Rightarrow v = 10$ m/s, zıt yönde.

> [!ÖRNEK] Örnek 4
> Durgun bir cisme 4 s boyunca 10 N, ardından 2 s boyunca 5 N (aynı yönde) kuvvet uygulanıyor. Cismin momentumu kaç kg·m/s olur?

> [!ÇÖZÜM]
> F-t grafiğinin alanı: $10 \cdot 4 + 5 \cdot 2 = 50$ N·s ⇒ $p = 50$ kg·m/s.

## Özet

> [!ÖZET]
> - $p = mv$, $I = F\Delta t = \Delta p$; F-t alanı itme.
> - Dış kuvvet yoksa toplam momentum korunur.
> - Esnek çarpışmada kinetik enerji de korunur; yapışmada kayıp en fazla.
> - Patlamada $m_1v_1 = m_2v_2$.
`,

  "ayt-fizik/tork-ve-denge": String.raw`
Tork (kuvvet momenti), bir kuvvetin cismi bir nokta etrafında döndürme etkisidir. Bir cismin dengede olması için hem net kuvvetin hem de net torkun sıfır olması gerekir. Kütle merkezi ve basit makineler (kaldıraç, makara, eğik düzlem, çıkrık) bu konunun devamıdır.

## Tork

> [!FORMÜL]
> $$\tau = F \cdot d$$
> $d$, dönme noktasının kuvvetin **doğrultusuna dik uzaklığıdır** (kuvvet kolu). Kuvvet kola $\theta$ açısıyla uygulanıyorsa: $\tau = F \cdot r \cdot \sin\theta$.
> - Kuvvet dönme noktasından geçiyorsa tork sıfırdır.
> - Saat yönündeki ve saatin tersi yöndeki torklara zıt işaret verilir.

## Denge şartları

> [!KURAL]
> Bir cisim dengedeyse:
> 1. $\sum \vec{F} = 0$ (öteleme dengesi)
> 2. $\sum \tau = 0$ (dönme dengesi) — herhangi bir noktaya göre
> **İpucu:** Torkları, bilinmeyen kuvvetlerin geçtiği noktaya göre al; o kuvvetlerin torku sıfır olur ve denklem kolaylaşır.

## Kütle ve ağırlık merkezi

- Türdeş bir çubuğun ağırlığı **orta noktasından** etki eder.
- Birden fazla cisimden oluşan sistemin kütle merkezi: $x_{KM} = \dfrac{m_1x_1 + m_2x_2 + \cdots}{m_1 + m_2 + \cdots}$
- Bir cisim kütle merkezinden asılırsa her konumda dengede kalır. Destek alanı genişledikçe ve ağırlık merkezi alçaldıkça cisim daha kararlı olur.

## Basit makineler

> [!KURAL]
> Basit makineler **işten kazanç sağlamaz**; kuvvetten kazanç sağlanırsa yoldan kaybedilir.
> $$\text{kuvvet kazancı} = \frac{\text{yük}}{\text{kuvvet}}$$

| Makine | Denge koşulu / özellik |
|---|---|
| Kaldıraç | $F \cdot (\text{kuvvet kolu}) = Y \cdot (\text{yük kolu})$ |
| Sabit makara | $F = Y$; yalnızca kuvvetin yönünü değiştirir |
| Hareketli makara | $F = \dfrac{Y}{2}$ (makara ağırlığı ihmal) |
| Palanga | $F = \dfrac{Y}{n}$ ($n$: yükü taşıyan ip sayısı) |
| Eğik düzlem | $F \cdot L = Y \cdot h$ (sürtünmesiz) |
| Çıkrık | $F \cdot R = Y \cdot r$ |

> [!DİKKAT]
> - Tork hesabında kuvvet kolunu kuvvet doğrultusuna **dik** ölç.
> - Türdeş çubuğun kendi ağırlığını unutma; çubuğun ortasına uygula.
> - Basit makinelerde iş korunur (sürtünmesiz durumda): kuvvetten kazanılan, yoldan kaybedilir.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> Ağırlığı önemsiz, orta noktasından desteklenmiş 2 m'lik bir çubuğun sol ucuna 30 N asılıyor. Sağ tarafa 60 N'luk yük destekten kaç m uzağa asılırsa çubuk dengede kalır?

> [!ÇÖZÜM]
> $30 \cdot 1 = 60 \cdot x \Rightarrow x = 0{,}5$ m.

> [!ÖRNEK] Örnek 2
> 40 N ağırlığındaki 4 m'lik türdeş bir çubuk, uçlarından iki düşey iple asılmıştır. Sol uçtan 1 m uzağa 80 N'luk yük asılıyor. İp gerilmeleri nedir?

> [!ÇÖZÜM]
> Sol uca göre tork: $T_{\text{sağ}} \cdot 4 = 40 \cdot 2 + 80 \cdot 1 \Rightarrow T_{\text{sağ}} = 40$ N.
> Kuvvet dengesi: $T_{\text{sol}} = 120 - 40 = 80$ N.

> [!ÖRNEK] Örnek 3
> 0,5 m'lik bir anahtara, anahtarla 30° açı yapan 20 N'luk kuvvet uygulanıyor. Tork kaç N·m'dir?

> [!ÇÖZÜM]
> $\tau = 20 \cdot 0{,}5 \cdot \sin 30° = 5$ N·m.

> [!ÖRNEK] Örnek 4
> Kuvvet kolu 2 m, yük kolu 0,5 m olan bir kaldıraçla 400 N'luk yük kaç N'luk kuvvetle dengelenir?

> [!ÇÖZÜM]
> $F \cdot 2 = 400 \cdot 0{,}5 \Rightarrow F = 100$ N. Kuvvet kazancı 4.

## Özet

> [!ÖZET]
> - $\tau = F \cdot d = Fr\sin\theta$; kuvvet dönme noktasından geçerse tork sıfır.
> - Denge: $\sum F = 0$ ve $\sum \tau = 0$.
> - Torkları bilinmeyen kuvvetin uygulama noktasına göre al.
> - Basit makineler işten kazandırmaz; hareketli makara $F = Y/2$.
`,

  "ayt-fizik/cembersel-hareket": String.raw`
Çembersel harekette cismin hızının büyüklüğü sabit olsa bile yönü sürekli değiştiği için bir ivme vardır: merkezcil ivme. Bu konu düzgün çembersel hareketin büyüklüklerini, merkezcil kuvveti, viraj ve düşey çember problemlerini, kütle çekim yasasını ve Kepler yasalarını kapsar.

## Temel büyüklükler

> [!FORMÜL]
> - **Periyot** ($T$): Bir tam turun süresi. **Frekans:** $f = \dfrac{1}{T}$
> - **Çizgisel hız:** $v = \dfrac{2\pi r}{T}$ (çembere teğet)
> - **Açısal hız:** $\omega = \dfrac{2\pi}{T}$, $\quad v = \omega r$
> - **Merkezcil ivme:** $a_m = \dfrac{v^2}{r} = \omega^2 r$ (merkeze doğru)
> - **Merkezcil kuvvet:** $F_m = \dfrac{mv^2}{r} = m\omega^2 r$

> [!KURAL]
> Merkezcil kuvvet ayrı bir kuvvet değildir; çembersel hareketi sağlayan kuvvetin (ip gerilmesi, sürtünme, yer çekimi, tepki kuvveti) **görevidir**. Merkezcil kuvvet ortadan kalkarsa cisim çembere **teğet** doğrultuda doğrusal hareketine devam eder.

## Viraj problemleri

> [!FORMÜL]
> - **Yatay virajda** merkezcil kuvveti sürtünme sağlar: $\dfrac{mv^2}{r} \leq kmg \Rightarrow v_{\max} = \sqrt{kgr}$ (kütleye bağlı değil).
> - **Eğimli virajda** (sürtünmesiz) güvenli hız: $\tan\theta = \dfrac{v^2}{rg}$.

## Düşey düzlemde çembersel hareket

> [!KURAL]
> İpe bağlı cisim düşey çemberde dönerken:
> - **En üst noktada:** $T + mg = \dfrac{mv^2}{r}$. Çemberi tamamlamak için en küçük hız $v_{\min} = \sqrt{gr}$ (bu hızda ip gerilmesi sıfır).
> - **En alt noktada:** $T - mg = \dfrac{mv^2}{r}$; ip gerilmesi en büyüktür.

## Kütle çekim ve Kepler yasaları

> [!FORMÜL]
> $$F = G\frac{m_1 m_2}{d^2} \qquad G = 6{,}67 \cdot 10^{-11} \ \text{N·m}^2/\text{kg}^2$$
> - Yüzeyde çekim ivmesi: $g = \dfrac{GM}{R^2}$; yükseldikçe azalır.
> - Dairesel yörüngedeki uydunun hızı: $v = \sqrt{\dfrac{GM}{r}}$ (uydunun kütlesine bağlı değil).

> [!KURAL] Kepler yasaları
> 1. Gezegenler Güneş etrafında, Güneş odaklardan birinde olacak şekilde **elips** yörüngelerde dolanır.
> 2. Gezegeni Güneş'e birleştiren doğru eşit zamanlarda eşit alanlar tarar (gezegen Güneş'e yakınken **daha hızlıdır**).
> 3. $\dfrac{T^2}{r^3}$ oranı aynı merkez etrafında dolanan bütün cisimler için sabittir.

> [!DİKKAT]
> - Düzgün çembersel harekette hızın büyüklüğü sabit ama yönü değişir; ivme sıfır **değildir**.
> - "Merkezkaç kuvveti" dönen gözlemcinin hissettiği bir kuvvettir; yerdeki gözlemciye göre böyle bir kuvvet yoktur.
> - Çekim kuvveti uzaklığın **karesiyle** ters orantılıdır.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> Yarıçapı 2 m olan çember üzerinde 4 saniyede bir tur atan cismin çizgisel hızı ve merkezcil ivmesi nedir? ($\pi \approx 3$)

> [!ÇÖZÜM]
> $v = \dfrac{2 \cdot 3 \cdot 2}{4} = 3$ m/s. $a = \dfrac{9}{2} = 4{,}5$ m/s².

> [!ÖRNEK] Örnek 2
> 1000 kg'lık bir araç, yarıçapı 50 m olan virajı 10 m/s hızla dönüyor. Gereken merkezcil kuvvet kaç N'dur?

> [!ÇÖZÜM]
> $F = \dfrac{1000 \cdot 100}{50} = 2000$ N.

> [!ÖRNEK] Örnek 3
> Sürtünme katsayısı 0,5 olan yatay bir virajın yarıçapı 80 m'dir. Araçların savrulmadan dönebileceği en büyük hız kaçtır?

> [!ÇÖZÜM]
> $v_{\max} = \sqrt{0{,}5 \cdot 10 \cdot 80} = 20$ m/s.

> [!ÖRNEK] Örnek 4
> 0,9 m'lik ipe bağlı bir cismin düşey çemberi tamamlayabilmesi için en üst noktadaki hızı en az kaç m/s olmalıdır?

> [!ÇÖZÜM]
> $v_{\min} = \sqrt{10 \cdot 0{,}9} = 3$ m/s.

> [!ÖRNEK] Örnek 5
> İki cisim arasındaki uzaklık 2 katına çıkarılırsa aralarındaki çekim kuvveti nasıl değişir?

> [!ÇÖZÜM]
> $\dfrac{1}{4}$ katına iner.

## Özet

> [!ÖZET]
> - $v = \frac{2\pi r}{T} = \omega r$, $a = \frac{v^2}{r}$, $F = \frac{mv^2}{r}$.
> - Yatay viraj $v_{\max} = \sqrt{kgr}$; düşey çember tepesinde $v_{\min} = \sqrt{gr}$.
> - $F = G\frac{m_1m_2}{d^2}$; uydu hızı $\sqrt{GM/r}$.
> - Kepler: elips yörünge, eşit alanlar, $T^2/r^3$ sabit.
`,

  "ayt-fizik/basit-harmonik-hareket": String.raw`
Basit harmonik hareket (BHH), bir denge konumu etrafında, geri çağırıcı kuvvetin uzanımla orantılı olduğu titreşim hareketidir. Yay-kütle sistemi ve basit sarkaç bu hareketin en bilinen örnekleridir. AYT'de periyodun hangi niceliklere bağlı olduğu ve hız-ivme değişimleri sorulur.

## Temel kavramlar

> [!TANIM]
> - **Denge konumu:** Net kuvvetin sıfır olduğu nokta.
> - **Uzanım ($x$):** Cismin denge konumuna uzaklığı. **Genlik ($A$):** En büyük uzanım.
> - **Periyot ($T$):** Bir tam salınımın süresi. **Frekans:** $f = \dfrac{1}{T}$.
> - **Geri çağırıcı kuvvet:** $F = -kx$; her zaman denge konumuna doğrudur ve uzanımla orantılıdır.

## Hız, ivme ve enerji

> [!KURAL]
> | Nicelik | Denge konumunda | Uç noktalarda ($x = \pm A$) |
> |---|---|---|
> | Hız | En büyük | Sıfır |
> | İvme ve geri çağırıcı kuvvet | Sıfır | En büyük |
> | Kinetik enerji | En büyük | Sıfır |
> | Potansiyel enerji | En küçük | En büyük |
> Sürtünme yoksa toplam mekanik enerji sabittir.

## Periyot formülleri

> [!FORMÜL]
> - **Yay sarkacı:** $T = 2\pi\sqrt{\dfrac{m}{k}}$ — kütleye ve yay sabitine bağlıdır; genliğe ve yer çekimine bağlı değildir.
> - **Basit sarkaç** (küçük açılarda): $T = 2\pi\sqrt{\dfrac{L}{g}}$ — ip uzunluğuna ve yer çekimi ivmesine bağlıdır; **kütleye ve genliğe bağlı değildir**.

> [!İPUCU] Yayların bağlanması
> - Seri bağlı yaylar: $\dfrac{1}{k_{eş}} = \dfrac{1}{k_1} + \dfrac{1}{k_2}$ (sistem yumuşar, periyot artar).
> - Paralel bağlı yaylar: $k_{eş} = k_1 + k_2$ (sistem sertleşir, periyot azalır).

> [!DİKKAT]
> - Basit sarkacın periyodu kütleye bağlı değildir; ağır ve hafif sarkaçlar aynı uzunluktaysa aynı periyotla salınır.
> - Sarkaç Ay'a götürülürse $g$ küçüldüğü için periyot **artar**; yay sarkacının periyodu değişmez.
> - İvme denge konumunda sıfır olsa da hız en büyüktür; bu ikisini karıştırma.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> Yay sabiti 100 N/m olan yaya 1 kg kütleli cisim bağlanıyor. Sistemin periyodu kaç saniyedir?

> [!ÇÖZÜM]
> $T = 2\pi\sqrt{\dfrac{1}{100}} = \dfrac{2\pi}{10} = \dfrac{\pi}{5} \approx 0{,}63$ s.

> [!ÖRNEK] Örnek 2
> Uzunluğu 2,5 m olan basit sarkacın periyodu kaç saniyedir? ($g = 10$ m/s²)

> [!ÇÖZÜM]
> $T = 2\pi\sqrt{\dfrac{2{,}5}{10}} = 2\pi \cdot \dfrac{1}{2} = \pi \approx 3{,}14$ s.

> [!ÖRNEK] Örnek 3
> Bir basit sarkacın ip uzunluğu 4 katına çıkarılırsa ve kütlesi 2 katına çıkarılırsa periyodu nasıl değişir?

> [!ÇÖZÜM]
> Periyot kütleye bağlı değil; $\sqrt{4} = 2$ katına çıkar.

> [!ÖRNEK] Örnek 4
> Bir yay sarkacında kütle 4 katına çıkarılırsa periyot ne olur? Sistem Ay'a götürülürse ne değişir?

> [!ÇÖZÜM]
> $T \propto \sqrt{m}$: 2 katına çıkar. Yay sarkacının periyodu $g$'ye bağlı olmadığından Ay'da değişmez.

## Özet

> [!ÖZET]
> - Geri çağırıcı kuvvet $F = -kx$; denge konumunda hız en büyük, ivme sıfır.
> - Yay sarkacı $T = 2\pi\sqrt{m/k}$; basit sarkaç $T = 2\pi\sqrt{L/g}$.
> - Basit sarkaçta periyot kütleye ve genliğe bağlı değil.
> - Seri yay yumuşak (periyot artar), paralel yay sert (periyot azalır).
`,
};
