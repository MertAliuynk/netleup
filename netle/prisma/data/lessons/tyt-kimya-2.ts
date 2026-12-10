// TYT Kimya konu anlatımları (2): Mol Kavramı, Karışımlar, Asitler-Bazlar-Tuzlar, Kimya Her Yerde

export const tytKimya2: Record<string, string> = {
  "tyt-kimya/mol-kavrami-ve-kimyasal-hesaplamalar": String.raw`
Mol, kimyacıların tanecikleri saymak için kullandığı birimdir: 1 mol, $6{,}02 \cdot 10^{23}$ tanecik demektir. Mol kavramı kütle, tanecik sayısı ve gaz hacmi arasında köprü kurar; tepkime denklemlerindeki katsayılar da mol oranlarını verir. TYT'de mol hesabı ve sınırlayıcı bileşen soruları her yıl çıkar.

## Mol ve Avogadro sayısı

> [!TANIM]
> - **1 mol** = $N_A = 6{,}02 \cdot 10^{23}$ tane tanecik (atom, molekül ya da iyon).
> - **Mol kütlesi ($M_A$):** 1 mol taneciğin gram cinsinden kütlesi (g/mol). Bileşiklerde atomların kütleleri toplanır.

| Element | Atom kütlesi (g/mol) | Element | Atom kütlesi (g/mol) |
|---|---|---|---|
| H | 1 | Na | 23 |
| C | 12 | Mg | 24 |
| N | 14 | S | 32 |
| O | 16 | Cl | 35,5 |
| Ca | 40 | Fe | 56 |

## Mol formülleri

> [!FORMÜL]
> $$n = \frac{m}{M_A} = \frac{N}{N_A} = \frac{V}{22{,}4} \ (\text{normal şartlarda, gazlar için})$$

> [!İPUCU]
> Her soruyu önce **mole** çevir. Tepkime hesaplarında mol oranlarını katsayılardan oku, sonra istenen birime (gram, tanecik, litre) dön.

## Molekül ve atom sayısı

$\ce{H2O}$'nun 1 molünde $1$ mol molekül, $2$ mol H atomu, $1$ mol O atomu, toplam $3$ mol atom bulunur.

## Tepkime hesaplamaları

> [!KURAL]
> Denkleştirilmiş tepkimede katsayılar **mol** (ve gazlar için aynı koşullarda hacim) oranını verir; kütle oranını vermez.
> $$\ce{CH4 + 2O2 -> CO2 + 2H2O}$$
> 1 mol $\ce{CH4}$ (16 g), 2 mol $\ce{O2}$ (64 g) ile tepkimeye girer ve 1 mol $\ce{CO2}$ (44 g), 2 mol $\ce{H2O}$ (36 g) oluşur. Kütle korunur: $80 = 80$.

## Sınırlayıcı bileşen ve verim

> [!KURAL]
> - Her tepkenin mol sayısını katsayısına böl; **en küçük** çıkan sınırlayıcı bileşendir. Ürün miktarı ona göre hesaplanır, diğerinden artar.
> - **Verim** = $\dfrac{\text{gerçek ürün}}{\text{kuramsal ürün}} \times 100$

> [!DİKKAT]
> - 22,4 L/mol yalnızca **gazlar** için ve **normal şartlarda** (0 °C, 1 atm) geçerlidir. Su normal şartlarda gaz değildir.
> - "Atom sayısı" ile "molekül sayısı"nı karıştırma.
> - Katsayılar kütle oranı değil mol oranıdır.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> 36 g su kaç moldür? Kaç molekül ve toplam kaç mol atom içerir?

> [!ÇÖZÜM]
> $M_A = 18$ g/mol, $n = 2$ mol. Molekül sayısı $2 \cdot 6{,}02 \cdot 10^{23} = 1{,}204 \cdot 10^{24}$. Atom: $2 \cdot 3 = 6$ mol.

> [!ÖRNEK] Örnek 2
> Normal şartlarda 11,2 L hacim kaplayan $\ce{CH4}$ gazı kaç gramdır?

> [!ÇÖZÜM]
> $n = \dfrac{11{,}2}{22{,}4} = 0{,}5$ mol. $m = 0{,}5 \cdot 16 = 8$ g.

> [!ÖRNEK] Örnek 3
> 16 g $\ce{CH4}$ tamamen yakılınca kaç g $\ce{CO2}$ oluşur?

> [!ÇÖZÜM]
> $16 / 16 = 1$ mol $\ce{CH4}$ → 1 mol $\ce{CO2}$ = 44 g.

> [!ÖRNEK] Örnek 4
> 4 mol $\ce{H2}$ ile 3 mol $\ce{O2}$ tepkimeye sokuluyor: $\ce{2H2 + O2 -> 2H2O}$. Kaç mol su oluşur, hangisinden kaç mol artar?

> [!ÇÖZÜM]
> $\ce{H2}$: $4/2 = 2$; $\ce{O2}$: $3/1 = 3$. Sınırlayıcı $\ce{H2}$. 4 mol $\ce{H2}$, 2 mol $\ce{O2}$ harcar: 4 mol su oluşur, 1 mol $\ce{O2}$ artar.

> [!ÖRNEK] Örnek 5
> 0,2 mol $\ce{CaCO3}$ kaç gramdır? ($\ce{Ca} = 40$, $\ce{C} = 12$, $\ce{O} = 16$)

> [!ÇÖZÜM]
> $M_A = 40 + 12 + 48 = 100$ g/mol. $m = 0{,}2 \cdot 100 = 20$ g.

## Özet

> [!ÖZET]
> - 1 mol = $6{,}02 \cdot 10^{23}$ tanecik.
> - $n = m/M_A = N/N_A = V/22{,}4$ (normal şartlarda gaz).
> - Katsayılar mol oranını verir.
> - Mol/katsayı en küçük olan sınırlayıcıdır.
`,

  "tyt-kimya/karisimlar": String.raw`
Karışım, iki ya da daha fazla maddenin kimyasal özelliklerini kaybetmeden bir araya gelmesidir. Homojen ve heterojen karışımlar, çözünme olayı, derişim birimleri, çözünürlük, çözeltilerin donma ve kaynama noktası ile karışımları ayırma yöntemleri TYT'de sık sorulur.

## Karışımların sınıflandırılması

> [!TANIM]
> - **Homojen karışım (çözelti):** Her yerinde aynı özelliği gösteren karışım. Tuzlu su, hava, alaşımlar (pirinç, tunç, çelik).
> - **Heterojen karışım:** Her yerinde aynı özelliği göstermez.

| Heterojen türü | Dağılan + dağıtan | Örnek |
|---|---|---|
| Süspansiyon | Katı + sıvı | Ayran, tebeşir tozu-su, Türk kahvesi |
| Emülsiyon | Sıvı + sıvı | Zeytinyağı-su, süt, mayonez |
| Aerosol | Katı/sıvı + gaz | Sis (sıvı-gaz), duman (katı-gaz), deodorant |
| Köpük | Gaz + sıvı/katı | Sabun köpüğü, süngertaşı |
| Kolloid | Tanecik boyutu çözelti ile süspansiyon arasında | Jöle, boya, kan |

> [!KURAL]
> Karışımlar saf değildir; erime ve kaynama noktaları sabit değildir. Bileşenler herhangi bir oranda karışabilir ve fiziksel yollarla ayrılabilir.

## Çözünme

Çözünen tanecikleri çözücü tanecikleri arasına dağılır. "**Benzer benzeri çözer**": polar ve iyonik maddeler suda, apolar maddeler apolar çözücülerde (benzin, $\ce{CCl4}$) çözünür. İyonik bir katı suda çözündüğünde iyonlar su molekülleriyle sarılır (hidratasyon); bu çözeltiler elektriği iletir.

## Derişim birimleri

> [!FORMÜL]
> - Kütlece yüzde: $\%\,m = \dfrac{m_{\text{çözünen}}}{m_{\text{çözelti}}} \times 100$
> - Hacimce yüzde: $\%\,V = \dfrac{V_{\text{çözünen}}}{V_{\text{çözelti}}} \times 100$
> - ppm (milyonda bir): $\dfrac{m_{\text{çözünen}}}{m_{\text{çözelti}}} \times 10^6$. Seyreltik sulu çözeltilerde 1 ppm ≈ 1 mg/L ya da 1 mg/kg.

## Çözünürlük

> [!TANIM]
> - **Çözünürlük:** Belirli sıcaklıkta 100 g suda çözünebilen en fazla madde miktarı.
> - **Doymamış:** Çözebileceğinden az madde içeren çözelti. **Doymuş:** Tam sınırda. **Aşırı doymuş:** Sınırdan fazla çözünmüş, kararsız çözelti.

> [!KURAL]
> - Katıların çoğunun sudaki çözünürlüğü sıcaklıkla **artar**.
> - Gazların çözünürlüğü sıcaklık arttıkça **azalır**, basınç arttıkça **artar** (gazoz şişesi açılınca köpürmesi).

## Çözeltilerin donma ve kaynama noktası

Suya çözünen eklenmesi suyun **donma noktasını düşürür**, **kaynama noktasını yükseltir**. Etki, çözünen tanecik sayısına bağlıdır. Kışın yollara tuz serpilmesi ve araç radyatörlerine antifriz konulması bu yüzdendir.

## Ayırma yöntemleri

| Yöntem | Dayandığı özellik | Örnek |
|---|---|---|
| Süzme | Tanecik boyutu (çözünmeyen katı) | Kum-su |
| Eleme | Tanecik boyutu (katı-katı) | Kum-çakıl |
| Mıknatısla ayırma | Manyetik özellik | Demir tozu-kükürt |
| Ayırma hunisi | Özkütle farkı, birbirinde çözünmeyen sıvılar | Zeytinyağı-su |
| Buharlaştırma / kristallendirme | Çözünen katının uçucu olmaması | Tuzlu sudan tuz elde etme |
| Basit damıtma | Kaynama noktası farkı (katı-sıvı çözeltisi) | Tuzlu sudan saf su |
| Ayrımsal damıtma | Kaynama noktası farkı (sıvı-sıvı) | Alkol-su, ham petrol |
| Özütleme (ekstraksiyon) | Çözünürlük farkı | Çay demleme |
| Santrifüj | Özkütle farkı | Kan bileşenleri |
| Flotasyon (yüzdürme) | Özkütle farkı | Talaş-kum |

> [!DİKKAT]
> - Çözeltinin kütlesi = çözünen + çözücü. Yüzde hesaplarında paydaya çözücüyü değil **çözeltiyi** yaz.
> - Su eklemek çözünen kütlesini değiştirmez; buharlaştırmak da değiştirmez.
> - Süzme, çözünmüş maddeyi ayıramaz.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> 20 g tuz 80 g suda çözünüyor. Çözeltinin kütlece yüzde derişimi kaçtır?

> [!ÇÖZÜM]
> $\dfrac{20}{100} \cdot 100 = \%20$.

> [!ÖRNEK] Örnek 2
> Kütlece %20'lik 200 g şeker çözeltisine 50 g su ekleniyor. Yeni derişim yüzde kaçtır?

> [!ÇÖZÜM]
> Şeker $40$ g, yeni çözelti 250 g: $\dfrac{40}{250} \cdot 100 = \%16$.

> [!ÖRNEK] Örnek 3
> 1 kg suda 2 mg kurşun bulunuyor. Kurşun derişimi kaç ppm'dir?

> [!ÇÖZÜM]
> $\dfrac{2 \cdot 10^{-3}}{1000} \cdot 10^6 = 2$ ppm.

> [!ÖRNEK] Örnek 4
> Alkol-su, zeytinyağı-su ve demir tozu-kum karışımları hangi yöntemlerle ayrılır?

> [!ÇÖZÜM]
> Alkol-su: ayrımsal damıtma. Zeytinyağı-su: ayırma hunisi. Demir tozu-kum: mıknatıs.

## Özet

> [!ÖZET]
> - Homojen karışım = çözelti; süspansiyon (katı-sıvı), emülsiyon (sıvı-sıvı), aerosol (gazda dağılmış).
> - Kütlece % = çözünen / çözelti × 100; ppm = × 10⁶.
> - Gaz çözünürlüğü sıcaklıkla azalır, basınçla artar.
> - Çözünen, donma noktasını düşürür, kaynama noktasını yükseltir.
`,

  "tyt-kimya/asitler-bazlar-ve-tuzlar": String.raw`
Asitler ve bazlar günlük hayatımızın her yerindedir: mide asidi, sirke, sabun, çamaşır suyu, antiasit ilaçlar. Bu konu asit ve bazların tanımlarını, özelliklerini, pH ölçeğini, nötrleşme tepkimelerini, asit ve bazların metallerle tepkimelerini ve tuzları kapsar.

## Tanımlar (Arrhenius)

> [!TANIM]
> - **Asit:** Suda çözündüğünde ortama $\ce{H+}$ (aslında $\ce{H3O+}$) iyonu veren madde. $\ce{HCl -> H+ + Cl-}$
> - **Baz:** Suda çözündüğünde ortama $\ce{OH-}$ iyonu veren madde. $\ce{NaOH -> Na+ + OH-}$
> - $\ce{NH3}$ yapısında OH bulunmadığı hâlde suyla tepkimeye girerek $\ce{OH-}$ oluşturur, bu yüzden bazdır: $\ce{NH3 + H2O <=> NH4+ + OH-}$

## Özellikler

| Asitler | Bazlar |
|---|---|
| Tatları ekşidir | Tatları acıdır, ele kayganlık hissi verir |
| Mavi turnusol kâğıdını kırmızıya çevirir | Kırmızı turnusol kâğıdını maviye çevirir |
| pH < 7 | pH > 7 |
| Aktif metallerle $\ce{H2}$ gazı açığa çıkarır | Amfoter metallerle (Al, Zn) $\ce{H2}$ gazı açığa çıkarır |
| Sulu çözeltileri elektriği iletir | Sulu çözeltileri elektriği iletir |

## pH ölçeği

> [!KURAL]
> - 25 °C'ta **pH = 7** nötr, **pH < 7** asidik, **pH > 7** bazik.
> - pH 1 birim azaldıkça $\ce{H+}$ derişimi 10 kat artar.
> - Örnek pH değerleri: mide özsuyu ~1-2, limon suyu ~2, saf su 7, kan ~7,4, sabunlu su ~10, çamaşır suyu ~12.

## Kuvvetli ve zayıf asit-bazlar

| | Kuvvetli (suda tamamen iyonlaşır) | Zayıf (kısmen iyonlaşır) |
|---|---|---|
| Asit | $\ce{HCl}$, $\ce{HBr}$, $\ce{HI}$, $\ce{HNO3}$, $\ce{H2SO4}$ | $\ce{CH3COOH}$ (sirke asidi), $\ce{HF}$, $\ce{H2CO3}$ |
| Baz | $\ce{NaOH}$, $\ce{KOH}$, $\ce{Ca(OH)2}$ | $\ce{NH3}$ |

## Nötrleşme

> [!FORMÜL]
> $$\text{asit} + \text{baz} \rightarrow \text{tuz} + \text{su}$$
> $$\ce{HCl + NaOH -> NaCl + H2O}$$
> Tam nötrleşmede $n_{\ce{H+}} = n_{\ce{OH-}}$. Nötrleşme ısı açığa çıkaran (ekzotermik) bir tepkimedir.

## Metallerle tepkimeler

> [!KURAL]
> - **Aktif metaller** (Na, K, Mg, Zn, Fe, Al…) asitlerle tepkimeye girip $\ce{H2}$ gazı açığa çıkarır: $\ce{Zn + 2HCl -> ZnCl2 + H2}$
> - **Yarı soy metaller** (Cu, Ag, Hg) HCl ile tepkime vermez; ama $\ce{HNO3}$ ve derişik $\ce{H2SO4}$ gibi oksitleyici asitlerle tepkimeye girer ve $\ce{H2}$ yerine farklı gazlar ($\ce{NO2}$, $\ce{SO2}$…) açığa çıkar.
> - **Soy metaller** (Au, Pt) bu asitlerle de tepkime vermez; altın kral suyunda (derişik $\ce{HCl}$ ve $\ce{HNO3}$ karışımı) çözünür.
> - **Amfoter metaller** (Al, Zn) hem asitlerle hem kuvvetli bazlarla tepkime verir.

## Tuzlar

Nötrleşme sonucu oluşan iyonik bileşiklerdir. Tuz çözeltileri asidik, bazik ya da nötr olabilir: $\ce{NaCl}$ nötr, $\ce{NH4Cl}$ asidik, $\ce{Na2CO3}$ baziktir. Yaygın tuzlar: $\ce{NaCl}$ (yemek tuzu), $\ce{NaHCO3}$ (kabartma tozu), $\ce{CaCO3}$ (kireç taşı, mermer), $\ce{NH4Cl}$ (nişadır).

> [!DİKKAT]
> - Çamaşır suyu ($\ce{NaOCl}$ içerir) ile tuz ruhu ($\ce{HCl}$) **asla karıştırılmamalıdır**; zehirli klor gazı açığa çıkar.
> - Her tuz nötr değildir.
> - Asitler mermer ve kireç taşı yapıları aşındırır: $\ce{CaCO3 + 2HCl -> CaCl2 + H2O + CO2}$ (asit yağmurlarının tarihi eserlere etkisi).

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> 0,2 mol HCl'yi tam nötrleştirmek için kaç g NaOH gerekir? ($\ce{NaOH} = 40$ g/mol)

> [!ÇÖZÜM]
> $1 : 1$ oran: 0,2 mol NaOH = $0{,}2 \cdot 40 = 8$ g.

> [!ÖRNEK] Örnek 2
> pH'ı 3 olan çözelti ile pH'ı 5 olan çözeltiden hangisi daha asidiktir? $\ce{H+}$ derişimleri arasında kaç kat fark vardır?

> [!ÇÖZÜM]
> pH 3 daha asidiktir. 2 birim fark: $10^2 = 100$ kat.

> [!ÖRNEK] Örnek 3
> Cu ve Zn metalleri ayrı ayrı HCl çözeltisine atılıyor. Hangisinde gaz çıkışı gözlenir?

> [!ÇÖZÜM]
> Zn aktif metaldir: $\ce{Zn + 2HCl -> ZnCl2 + H2}$. Cu yarı soy metaldir, HCl ile tepkime vermez.

> [!ÖRNEK] Örnek 4
> Mide ekşimesinde neden antiasit (ör. $\ce{Mg(OH)2}$ içeren) ilaçlar kullanılır?

> [!ÇÖZÜM]
> Fazla mide asidi (HCl) bazik antiasitle nötrleşir: $\ce{Mg(OH)2 + 2HCl -> MgCl2 + 2H2O}$.

## Özet

> [!ÖZET]
> - Asit $\ce{H+}$, baz $\ce{OH-}$ verir; $\ce{NH3}$ bazdır.
> - pH < 7 asidik, > 7 bazik; 1 birim fark 10 kat.
> - Asit + baz → tuz + su.
> - Aktif metal + asit → $\ce{H2}$; Cu, Ag HCl ile tepkime vermez; Al, Zn amfoter.
`,

  "tyt-kimya/kimya-her-yerde": String.raw`
"Kimya her yerde" konusu, günlük hayatta kullandığımız kimyasalları tanımayı ve bilinçli kullanmayı amaçlar: temizlik maddeleri, polimerler (plastikler), kozmetik ürünler, ilaçlar ve gıdalar. TYT'de genellikle temizlik maddelerinin güvenli kullanımı, sabun-deterjan farkı ve plastiklerin geri dönüşümü sorulur.

## Temizlik maddeleri

> [!TANIM]
> - **Sabun:** Yağların kuvvetli bazlarla (NaOH: katı sabun, KOH: sıvı sabun) tepkimesiyle (**sabunlaşma**) elde edilir. Doğada parçalanabilir.
> - **Deterjan:** Petrol kökenli sentetik temizlik maddesi. Sert sularda da köpürür; doğada daha zor parçalanır.

> [!KURAL] Temizleme mekanizması
> Sabun ve deterjan molekülleri iki uçludur:
> - **Hidrofil (suyu seven) baş:** Polar/iyonik uç, suya yönelir.
> - **Hidrofob (sudan kaçan) kuyruk:** Apolar hidrokarbon zinciri, yağa yönelir.
> Kuyruklar yağı sarar ve **misel** denen küreler oluşturur; böylece yağ suyla birlikte uzaklaştırılır.

> [!DİKKAT]
> - **Sert su** ($\ce{Ca^{2+}}$ ve $\ce{Mg^{2+}}$ iyonları içerir) sabunla çökelek yapar, köpürmeyi azaltır. Deterjanlar sert suda da etkilidir.
> - **Çamaşır suyu** (sodyum hipoklorit, $\ce{NaOCl}$) ile **tuz ruhu** (HCl) ya da asidik temizleyiciler karıştırılırsa zehirli **klor gazı** açığa çıkar. Çamaşır suyu amonyaklı ürünlerle de karıştırılmamalıdır.
> - Kireç çözücüler asidiktir; mermer yüzeylere zarar verir.

## Polimerler (plastikler)

> [!TANIM]
> **Polimer:** Monomer denen küçük moleküllerin çok sayıda birleşmesiyle oluşan büyük moleküller. Doğal (nişasta, selüloz, protein, kauçuk) ya da sentetik (plastikler) olabilir.

| Polimer | Kullanım alanı |
|---|---|
| Polietilen (PE) | Poşet, şişe, streç film |
| Polipropilen (PP) | Yoğurt kabı, oyuncak |
| PVC (polivinil klorür) | Su borusu, pencere doğraması |
| PET | Pet şişe, polyester kumaş |
| Teflon (PTFE) | Yapışmaz tava kaplaması |
| Polistiren (PS) | Köpük ambalaj, tek kullanımlık bardak |

> [!KURAL]
> - Plastikler doğada yüzlerce yıl parçalanmaz; mikroplastik kirliliğine neden olur.
> - Plastik ürünlerin üzerindeki üçgen içindeki **1-7 numaraları** geri dönüşüm kodlarıdır (1: PET, 2: HDPE, 3: PVC, 4: LDPE, 5: PP, 6: PS, 7: diğer).
> - Geri dönüşüm; ham madde ve enerji tasarrufu sağlar, atık miktarını azaltır.

## Kozmetik ve ilaçlar

- Kozmetik ürünler cilt tipine uygun seçilmeli, son kullanma tarihine dikkat edilmelidir; bazı içerikler alerjiye yol açabilir.
- İlaçlar doktor önerisiyle, doğru dozda kullanılmalıdır. Antibiyotiklerin bilinçsiz kullanımı bakterilerde direnç gelişmesine neden olur.

## Gıdalar

- Gıda katkı maddeleri (koruyucular, renklendiriciler, tatlandırıcılar) ambalajlarda **E kodlarıyla** belirtilir.
- **Hazır gıdalarda** etiket okumak önemlidir: içerik, enerji değeri, son tüketim tarihi.
- Gıdaların bozulmasını yavaşlatmak için soğutma, kurutma, tuzlama, şekerleme, pastörizasyon gibi yöntemler kullanılır.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> Sabun molekülünün yağları temizlemesini sağlayan özelliği nedir?

> [!ÇÖZÜM]
> Molekülün apolar (hidrofob) kuyruğu yağa, polar (hidrofil) başı suya yönelir. Yağ misellerin içine alınıp suyla uzaklaştırılır.

> [!ÖRNEK] Örnek 2
> Banyoyu temizlerken çamaşır suyu ile tuz ruhunu karıştırmak neden tehlikelidir?

> [!ÇÖZÜM]
> Hipoklorit ile asit tepkimeye girerek zehirli klor gazı ($\ce{Cl2}$) açığa çıkarır; solunum yollarına ciddi zarar verir.

> [!ÖRNEK] Örnek 3
> Sert suda sabunun köpürmemesinin nedeni nedir?

> [!ÇÖZÜM]
> Sudaki $\ce{Ca^{2+}}$ ve $\ce{Mg^{2+}}$ iyonları sabunla suda çözünmeyen çökelekler oluşturur; sabunun bir kısmı boşa harcanır.

## Özet

> [!ÖZET]
> - Sabun: yağ + kuvvetli baz (sabunlaşma); deterjan: sentetik, sert suda da etkili.
> - Hidrofil baş suya, hidrofob kuyruk yağa yönelir; misel oluşur.
> - Çamaşır suyu ile asit ya da amonyak karıştırılmaz.
> - Polimerler monomerlerden oluşur; geri dönüşüm kodları 1-7.
`,
};
