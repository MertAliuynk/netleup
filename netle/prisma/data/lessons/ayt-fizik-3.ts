// AYT Fizik konu anlatımları (3): Elektrik Alan ve Potansiyel, Manyetik Alan ve İndüksiyon, Modern Fizik

export const aytFizik3: Record<string, string> = {
  "ayt-fizik/elektrik-alan-ve-potansiyel": String.raw`
Elektrik yükleri çevrelerinde bir elektrik alan oluşturur; bu alana giren başka yükler kuvvet etkisinde kalır. Elektrik alan, elektriksel potansiyel, potansiyel enerji, düzgün elektrik alanda yüklü parçacığın hareketi ve sığaçlar (kondansatörler) AYT Fizik'in elektrik ünitesini oluşturur.

## Elektrik alan

> [!FORMÜL]
> - Noktasal yükün oluşturduğu alan: $E = k\dfrac{q}{d^2}$ (vektörel; birimi N/C)
> - Alandaki yüke etki eden kuvvet: $\vec{F} = q\vec{E}$
> - Alan çizgileri **pozitif yükten çıkar, negatif yüke girer**. Pozitif yük alan yönünde, negatif yük alana zıt yönde kuvvet etkisinde kalır.
> - Birden fazla yükün oluşturduğu alanlar **vektörel** olarak toplanır.

## Elektriksel potansiyel ve potansiyel enerji

> [!FORMÜL]
> - Potansiyel: $V = k\dfrac{q}{d}$ (skaler; birimi volt). Birden çok yükün potansiyelleri **cebirsel** olarak toplanır (işaretleriyle).
> - İki yükün potansiyel enerjisi: $U = k\dfrac{q_1 q_2}{d}$
> - Bir yükü $A$'dan $B$'ye taşımak için yapılan iş: $W = q(V_B - V_A)$
> - Elektron-volt: $1 \text{ eV} = 1{,}6 \cdot 10^{-19}$ J

## Düzgün elektrik alan

> [!KURAL]
> Aralarında $d$ uzaklık bulunan, $V$ potansiyel farkı uygulanmış paralel levhalar arasında **düzgün** elektrik alan oluşur:
> $$E = \frac{V}{d}$$
> - Levhalar arasındaki yüklü parçacığın ivmesi: $a = \dfrac{qE}{m}$
> - Durgun hâlden $V$ potansiyel farkıyla hızlandırılan yükün kazandığı kinetik enerji: $E_k = qV$
> - Levhalara paralel giren yüklü parçacık, yatay atışa benzer **parabolik** bir yörünge izler.

## Sığaçlar (kondansatörler)

> [!FORMÜL]
> - Sığa: $C = \dfrac{Q}{V}$ (birimi farad, F)
> - Paralel levhalı sığaç: $C = \varepsilon\dfrac{A}{d}$ — levha alanı büyüdükçe ve aradaki uzaklık azaldıkça artar; araya yalıtkan konulursa artar.
> - Depolanan enerji: $E = \dfrac{1}{2}QV = \dfrac{1}{2}CV^2$
> - **Paralel bağlama:** $C_{eş} = C_1 + C_2$ (gerilimler eşit)
> - **Seri bağlama:** $\dfrac{1}{C_{eş}} = \dfrac{1}{C_1} + \dfrac{1}{C_2}$ (yükler eşit)

> [!DİKKAT]
> - Elektrik alan **vektörel**, potansiyel **skalerdir**; alanı vektörel, potansiyeli işaretiyle topla.
> - Sığaçlarda bağlama kuralları dirençlerin **tersidir**: paralelde sığalar toplanır.
> - Üreteçten ayrılmış sığaçta yük sabit kalır; üretece bağlı sığaçta gerilim sabit kalır.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> $2\ \mu$C'luk noktasal yükten 3 m uzaktaki noktada elektrik alan şiddeti ve potansiyel nedir? ($k = 9 \cdot 10^9$)

> [!ÇÖZÜM]
> $E = \dfrac{9 \cdot 10^9 \cdot 2 \cdot 10^{-6}}{9} = 2000$ N/C. $V = \dfrac{9 \cdot 10^9 \cdot 2 \cdot 10^{-6}}{3} = 6000$ V.

> [!ÖRNEK] Örnek 2
> Aralarında 2 mm bulunan paralel levhalara 12 V uygulanıyor. Levhalar arasındaki elektrik alan kaç V/m'dir?

> [!ÇÖZÜM]
> $E = \dfrac{12}{2 \cdot 10^{-3}} = 6000$ V/m.

> [!ÖRNEK] Örnek 3
> Durgun bir elektron 100 V potansiyel farkıyla hızlandırılıyor. Kazandığı kinetik enerji kaç eV ve kaç J'dür?

> [!ÇÖZÜM]
> $100$ eV $= 100 \cdot 1{,}6 \cdot 10^{-19} = 1{,}6 \cdot 10^{-17}$ J.

> [!ÖRNEK] Örnek 4
> 2 $\mu$F ve 3 $\mu$F'lık sığaçların paralel ve seri bağlandığında eşdeğer sığaları nedir?

> [!ÇÖZÜM]
> Paralel: 5 $\mu$F. Seri: $\dfrac{2 \cdot 3}{5} = 1{,}2$ $\mu$F.

> [!ÖRNEK] Örnek 5
> 4 $\mu$F'lık sığaç 10 V'luk üretece bağlanıyor. Depoladığı yük ve enerji nedir?

> [!ÇÖZÜM]
> $Q = 4 \cdot 10^{-6} \cdot 10 = 40\ \mu$C. $E = \dfrac{1}{2} \cdot 4 \cdot 10^{-6} \cdot 100 = 2 \cdot 10^{-4}$ J.

## Özet

> [!ÖZET]
> - $E = kq/d^2$ (vektörel), $V = kq/d$ (skaler), $U = kq_1q_2/d$.
> - $W = q\Delta V$; hızlandırmada $E_k = qV$.
> - Paralel levhalar: $E = V/d$.
> - $C = Q/V = \varepsilon A/d$; paralelde sığalar toplanır.
`,

  "ayt-fizik/manyetik-alan-ve-induksiyon": String.raw`
Akım geçen teller manyetik alan oluşturur; manyetik alan da hareketli yüklere ve akım geçen tellere kuvvet uygular. Değişen manyetik akı ise bir iletkende akım indükler. Bu konu elektrik motorlarının, jeneratörlerin ve transformatörlerin çalışma ilkesini açıklar.

## Akımın oluşturduğu manyetik alan

> [!FORMÜL] ($k = 10^{-7}$ T·m/A)
> - Düz telden $d$ uzaklıkta: $B = 2k\dfrac{I}{d}$
> - Çembersel halkanın merkezinde: $B = 2\pi k\dfrac{I}{r}$
> - Akım makarasının (bobin) içinde: $B = 4\pi k\dfrac{N \cdot I}{L}$
> Yön **sağ el kuralıyla** bulunur: başparmak akım yönünde tutulursa parmaklar alan çizgilerinin yönünü gösterir.

## Manyetik kuvvet

> [!FORMÜL]
> - Akım geçen tele: $F = B \cdot I \cdot L \cdot \sin\theta$
> - Hareketli yüklü parçacığa: $F = q \cdot v \cdot B \cdot \sin\theta$
> Kuvvet hem hıza hem manyetik alana **diktir**; bu yüzden manyetik kuvvet iş yapmaz, yalnızca hareketin yönünü değiştirir.

> [!KURAL]
> - Alana dik giren yüklü parçacık **çembersel** hareket yapar: $qvB = \dfrac{mv^2}{r} \Rightarrow r = \dfrac{mv}{qB}$.
> - Alana paralel hareket eden yüke kuvvet etki etmez.
> - Aynı yönde akım taşıyan paralel teller birbirini **çeker**, zıt yönde akım taşıyanlar **iter**.

## Manyetik akı ve indüksiyon

> [!FORMÜL]
> - Manyetik akı: $\Phi = B \cdot A \cdot \cos\theta$ (birimi weber, Wb; $\theta$ alan ile yüzey normali arasındaki açı)
> - **Faraday yasası:** $\varepsilon = -N\dfrac{\Delta\Phi}{\Delta t}$
> - Manyetik alanda hareket eden iletken çubukta: $\varepsilon = B \cdot L \cdot v$

> [!KURAL] Lenz yasası
> İndüksiyon akımı, kendisini oluşturan **akı değişimine karşı koyacak** yönde oluşur (eksi işaretin anlamı). Bir mıknatıs halkaya yaklaştırılırsa halkada mıknatısı iten, uzaklaştırılırsa çeken bir akım oluşur.

## Alternatif akım ve transformatörler

> [!FORMÜL]
> - Jeneratörler mekanik enerjiyi indüksiyon yoluyla elektrik enerjisine çevirir; elektrik motorları ise manyetik kuvvetle elektrik enerjisini mekanik enerjiye dönüştürür.
> - **Transformatör:** $\dfrac{V_p}{V_s} = \dfrac{N_p}{N_s}$; ideal transformatörde güç korunur: $V_p I_p = V_s I_s$.
> - Elektrik, iletim hatlarında ısı kaybını ($I^2R$) azaltmak için **yüksek gerilim, düşük akımla** taşınır.
> - Transformatörler yalnızca **alternatif akımla** çalışır.

> [!DİKKAT]
> - Manyetik kuvvet yüklü parçacığın hız büyüklüğünü değiştirmez, yalnızca yönünü değiştirir.
> - Akı değişmiyorsa (manyetik alan, yüzey alanı ve açı sabitse) indüksiyon akımı oluşmaz.
> - Gerilimi düşüren transformatör akımı artırır.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> 10 A akım taşıyan düz telden 10 cm uzaktaki manyetik alan kaç tesladır?

> [!ÇÖZÜM]
> $B = 2 \cdot 10^{-7} \cdot \dfrac{10}{0{,}1} = 2 \cdot 10^{-5}$ T.

> [!ÖRNEK] Örnek 2
> 0,2 T'lık düzgün manyetik alana dik yerleştirilen 0,5 m'lik telden 4 A akım geçiyor. Tele etki eden kuvvet kaç N'dur?

> [!ÇÖZÜM]
> $F = 0{,}2 \cdot 4 \cdot 0{,}5 = 0{,}4$ N.

> [!ÖRNEK] Örnek 3
> 0,4 m uzunluğundaki iletken çubuk 0,5 T'lık manyetik alana dik olarak 10 m/s hızla hareket ediyor. Uçları arasında oluşan potansiyel farkı kaç volttur?

> [!ÇÖZÜM]
> $\varepsilon = 0{,}5 \cdot 0{,}4 \cdot 10 = 2$ V.

> [!ÖRNEK] Örnek 4
> 100 sarımlı bir bobinden geçen manyetik akı 0,1 s'de 0,02 Wb değişiyor. İndüklenen emk kaç volttur?

> [!ÇÖZÜM]
> $\varepsilon = 100 \cdot \dfrac{0{,}02}{0{,}1} = 20$ V.

> [!ÖRNEK] Örnek 5
> Birincil sargısı 200 sarım olan bir transformatöre 220 V uygulanıyor. İkincil sargı 20 sarım ise çıkış gerilimi kaç volttur?

> [!ÇÖZÜM]
> $V_s = 220 \cdot \dfrac{20}{200} = 22$ V.

## Özet

> [!ÖZET]
> - Düz tel $B = 2kI/d$; halka $2\pi kI/r$; bobin $4\pi kNI/L$.
> - $F = BIL\sin\theta$, $F = qvB\sin\theta$; manyetik kuvvet iş yapmaz.
> - $\Phi = BA\cos\theta$, $\varepsilon = -N\Delta\Phi/\Delta t$, $\varepsilon = BLv$; Lenz: değişime karşı koyar.
> - Transformatör $V_p/V_s = N_p/N_s$; yalnız alternatif akımla çalışır.
`,

  "ayt-fizik/modern-fizik": String.raw`
Modern fizik, klasik fiziğin açıklayamadığı olayları (ışık hızına yakın hareketler, atom altı dünya, ışığın tanecik davranışı) açıklayan kuramları kapsar. Özel görelilik, kuantum kavramı, fotoelektrik olay, Compton olayı, Bohr atom modeli, radyoaktivite ve nükleer tepkimeler AYT'de sorulur.

## Özel görelilik

> [!KURAL] Einstein'ın varsayımları
> 1. Fizik yasaları bütün eylemsiz gözlemciler için aynıdır.
> 2. Işığın boşluktaki hızı ($c = 3 \cdot 10^8$ m/s) gözlemcinin ve kaynağın hızından bağımsız olarak herkes için aynıdır.
> Sonuçlar: Hareketli gözlemcinin saati yavaş işler (**zaman genişlemesi**); hareket doğrultusundaki uzunluk kısalır (**boy kısalması**); kütle ve enerji eşdeğerdir: $E = mc^2$.

## Kuantum ve ışığın tanecik doğası

> [!FORMÜL]
> - **Planck:** Enerji, paketler (kuantlar) hâlinde yayılır: $E = hf = \dfrac{hc}{\lambda}$ ($h = 6{,}63 \cdot 10^{-34}$ J·s)
> - Kara cisim ışıması bu varsayımla açıklanmıştır.

## Fotoelektrik olay

> [!KURAL]
> Metal yüzeye düşen ışık, yeterli enerjiye sahipse yüzeyden elektron koparır.
> $$E_{k,\max} = hf - W_0 \qquad W_0 = hf_0$$
> - $W_0$: bağlanma enerjisi (eşik enerjisi), $f_0$: eşik frekansı.
> - Işığın frekansı eşik frekansından küçükse, şiddeti ne kadar büyük olursa olsun elektron sökülmez.
> - **Işık şiddeti** artarsa sökülen elektron **sayısı** (akım) artar; elektronların kinetik enerjisi değişmez.
> - **Frekans** artarsa elektronların **kinetik enerjisi** artar.
> - Durdurma gerilimi: $eV_d = E_{k,\max}$.
> Fotoelektrik olay, ışığın **tanecik** (foton) modeliyle açıklanır (Einstein).

## Compton olayı ve de Broglie

- **Compton:** X ışını fotonu elektronla çarpışınca enerji ve momentum aktarır; saçılan fotonun **dalga boyu artar** (enerjisi azalır). Fotonun momentumu olduğunu gösterir: $p = \dfrac{h}{\lambda}$.
- **de Broglie:** Hareketli parçacıkların da dalga özelliği vardır: $\lambda = \dfrac{h}{mv}$. Elektron mikroskobu bu ilkeyle çalışır.

## Bohr atom modeli

> [!FORMÜL]
> Hidrojen atomunda $n$. enerji düzeyinin enerjisi: $E_n = -\dfrac{13{,}6}{n^2}$ eV
> - Elektron üst düzeyden alt düzeye geçerken aradaki enerji farkı kadar enerjili **foton yayar**; alt düzeyden üst düzeye çıkmak için bu kadar enerji **soğurur**.
> - $n = 1$ temel hâl; iyonlaşma enerjisi 13,6 eV.

## Çekirdek fiziği ve radyoaktivite

| Işıma | Yapısı | Çekirdekteki değişim |
|---|---|---|
| Alfa ($\alpha$) | Helyum çekirdeği $^4_2$He | Kütle numarası 4, atom numarası 2 azalır |
| Beta eksi ($\beta^-$) | Elektron | Atom numarası 1 artar (nötron → proton) |
| Beta artı ($\beta^+$) | Pozitron | Atom numarası 1 azalır |
| Gama ($\gamma$) | Yüksek enerjili foton | Kütle ve atom numarası değişmez |

> [!FORMÜL] Yarılanma süresi
> $$N = N_0 \left(\frac{1}{2}\right)^{t/T_{1/2}}$$
> Yarılanma süresi, radyoaktif çekirdeklerin yarısının bozunması için geçen süredir; sıcaklık ve basınçtan etkilenmez.

> [!KURAL]
> - **Fisyon:** Ağır bir çekirdeğin (uranyum-235) nötron soğurarak iki orta büyüklükte çekirdeğe bölünmesi; zincirleme tepkime, nükleer santraller.
> - **Füzyon:** Hafif çekirdeklerin (hidrojen izotopları) birleşerek daha ağır çekirdek oluşturması; Güneş ve yıldızların enerji kaynağı.
> - İki olayda da açığa çıkan enerji, kütle kaybından ($\Delta m c^2$) kaynaklanır.

## Temel parçacıklar

Madde, **kuarklar** (proton ve nötronu oluşturur) ve **leptonlardan** (elektron, nötrino) oluşur. Kuvvetler ise **bozonlar** aracılığıyla taşınır (foton: elektromanyetik). Bu çerçeveye **standart model** denir.

> [!DİKKAT]
> - Fotoelektrik olayda kinetik enerjiyi şiddet değil **frekans** belirler.
> - Gama ışıması çekirdeğin türünü değiştirmez.
> - Fisyon ağır çekirdeğin bölünmesi, füzyon hafif çekirdeklerin birleşmesidir.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> Bağlanma enerjisi 2 eV olan bir metale 5 eV enerjili fotonlar düşüyor. Sökülen elektronların en büyük kinetik enerjisi ve durdurma gerilimi nedir?

> [!ÇÖZÜM]
> $E_k = 5 - 2 = 3$ eV; durdurma gerilimi 3 V.

> [!ÖRNEK] Örnek 2
> Hidrojen atomunda elektron $n = 3$'ten $n = 2$'ye geçerken yayılan fotonun enerjisi kaç eV'tur?

> [!ÇÖZÜM]
> $13{,}6\left(\dfrac{1}{4} - \dfrac{1}{9}\right) = 13{,}6 \cdot \dfrac{5}{36} \approx 1{,}89$ eV (görünür bölgede kırmızı ışık).

> [!ÖRNEK] Örnek 3
> Yarılanma süresi 5 gün olan 80 g radyoaktif maddeden 15 gün sonra kaç gram kalır?

> [!ÇÖZÜM]
> 3 yarılanma: $80 \to 40 \to 20 \to 10$ g.

> [!ÖRNEK] Örnek 4
> $^{238}_{92}$U çekirdeği bir alfa ışıması yaparsa hangi çekirdek oluşur?

> [!ÇÖZÜM]
> Kütle numarası $238 - 4 = 234$, atom numarası $92 - 2 = 90$: $^{234}_{90}$Th (toryum).

## Özet

> [!ÖZET]
> - Işık hızı herkes için aynı; zaman genişlemesi, boy kısalması, $E = mc^2$.
> - $E = hf$; fotoelektrik $E_k = hf - W_0$; şiddet sayıyı, frekans enerjiyi belirler.
> - Bohr: $E_n = -13{,}6/n^2$ eV.
> - $\alpha$: A−4, Z−2; $\beta^-$: Z+1; $\gamma$: değişim yok; $N = N_0(1/2)^{t/T}$.
> - Fisyon bölünme, füzyon birleşme.
`,
};
