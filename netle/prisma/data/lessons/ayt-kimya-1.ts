// AYT Kimya konu anlatımları (1): Modern Atom Teorisi, Gazlar, Sıvı Çözeltiler

export const aytKimya1: Record<string, string> = {
  "ayt-kimya/modern-atom-teorisi": String.raw`
Modern atom teorisi, elektronların yerini kesin olarak değil, bulunma olasılıklarının yüksek olduğu bölgeler (orbitaller) ile tanımlar. Kuantum sayıları, orbital türleri, elektron dizilimi kuralları ve elektron diziliminden periyodik sistemdeki yerin bulunması AYT Kimya'nın temelidir.

## Kuantum sayıları

| Kuantum sayısı | Gösterim | Değerleri | Belirlediği özellik |
|---|---|---|---|
| Baş kuantum sayısı | $n$ | 1, 2, 3, … | Enerji düzeyi (katman), orbitalin büyüklüğü |
| Açısal momentum | $\ell$ | $0$ ile $n - 1$ arası | Orbital türü: $0 = s$, $1 = p$, $2 = d$, $3 = f$ |
| Manyetik | $m_\ell$ | $-\ell$ ile $+\ell$ arası | Orbitalin uzaydaki yönelimi |
| Spin | $m_s$ | $+\frac{1}{2}$, $-\frac{1}{2}$ | Elektronun dönme yönü |

> [!KURAL]
> - Bir katmandaki orbital sayısı $n^2$, en fazla elektron sayısı $2n^2$'dir.
> - $s$ alt kabuğunda 1 orbital (2 e⁻), $p$'de 3 orbital (6 e⁻), $d$'de 5 orbital (10 e⁻), $f$'de 7 orbital (14 e⁻) bulunur.
> - Bir orbitalde en fazla **2** elektron, zıt spinli olarak bulunur.

## Elektron dizilimi kuralları

> [!KURAL]
> - **Aufbau ilkesi:** Elektronlar orbitallere en düşük enerjiliden başlayarak yerleşir:
> $$1s \ 2s \ 2p \ 3s \ 3p \ 4s \ 3d \ 4p \ 5s \ 4d \ 5p \ 6s \ 4f \ 5d \ 6p \ldots$$
> - **Pauli dışlama ilkesi:** Bir atomda dört kuantum sayısı da aynı olan iki elektron bulunamaz.
> - **Hund kuralı:** Eş enerjili orbitallere elektronlar önce birer birer, aynı spinle yerleşir; sonra eşleşir.
> - **Küresel simetri:** Yarı dolu ($d^5$) ve tam dolu ($d^{10}$) alt kabuklar daha kararlıdır. İstisnalar: $_{24}$Cr: $[\text{Ar}]\,4s^1 3d^5$; $_{29}$Cu: $[\text{Ar}]\,4s^1 3d^{10}$.

## Periyodik sistemde yer

> [!KURAL]
> - En büyük $n$ değeri → **periyot**.
> - Son elektronun girdiği alt kabuk → **blok** ($s$, $p$, $d$, $f$).
> - $s$ bloğu: değerlik elektron sayısı = A grubu (1A, 2A). $p$ bloğu: $ns + np$ elektronları toplamı = A grubu (3A–8A). $d$ bloğu: geçiş metalleri (B grupları).

## İyonların elektron dizilimi

Geçiş metalleri iyonlaşırken elektronlar önce en dış katmandaki **$4s$** orbitalinden, sonra $3d$'den kopar: $_{26}$Fe: $[\text{Ar}]\,4s^2 3d^6$ ⇒ Fe³⁺: $[\text{Ar}]\,3d^5$.

## Periyodik özellikler

> [!KURAL]
> - **İyonlaşma enerjisi:** Gaz hâlindeki atomdan elektron koparmak için gereken enerji. Periyotta sağa doğru genel olarak artar, grupta aşağı doğru azalır. Ardışık iyonlaşma enerjilerinde **büyük sıçramanın** olduğu yer değerlik elektron sayısını (A grubunu) gösterir.
> - 2A ve 5A gruplarının birinci iyonlaşma enerjisi, sağındaki elementten (3A ve 6A) büyüktür (küresel simetri).
> - **Elektron ilgisi:** Gaz hâlindeki atomun elektron alırken açığa çıkardığı enerji; halojenlerde en büyük.
> - **Elektronegatiflik:** Bağdaki elektronları çekme yeteneği; en büyük F.

> [!DİKKAT]
> - $4s$ orbitali $3d$'den önce dolar ama iyonlaşmada **önce boşalır**.
> - $\ell$ değeri $n$'ye eşit olamaz: $n = 2$ için $2d$ orbitali yoktur.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> $_{26}$Fe atomunun elektron dizilimini yazınız. Periyodik sistemdeki yeri nedir?

> [!ÇÖZÜM]
> $1s^2\,2s^2\,2p^6\,3s^2\,3p^6\,4s^2\,3d^6$. En büyük $n = 4$: **4. periyot**; $d$ bloğu, **8B** grubu.

> [!ÖRNEK] Örnek 2
> $_{15}$P atomunda kaç tane yarı dolu orbital vardır? Periyodik sistemdeki yeri nedir?

> [!ÇÖZÜM]
> $1s^2\,2s^2\,2p^6\,3s^2\,3p^3$. Hund kuralına göre $3p$'deki 3 elektron üç ayrı orbitalde: **3 yarı dolu orbital**. 3. periyot, $3s^2 3p^3$ → **5A**.

> [!ÖRNEK] Örnek 3
> Bir elementin ardışık iyonlaşma enerjileri (kJ/mol): 738, 1451, 7733, 10 543. Element hangi gruptadır?

> [!ÇÖZÜM]
> Büyük sıçrama ikinci ve üçüncü arasında: 2 değerlik elektronu → **2A** (Mg).

> [!ÖRNEK] Örnek 4
> $n = 3$ katmanında kaç orbital ve en fazla kaç elektron bulunur?

> [!ÇÖZÜM]
> $n^2 = 9$ orbital ($3s$: 1, $3p$: 3, $3d$: 5), $2n^2 = 18$ elektron.

## Özet

> [!ÖZET]
> - $n$ katman, $\ell$ orbital türü ($0$ ile $n-1$), $m_\ell$ yönelim, $m_s$ spin.
> - Aufbau, Pauli, Hund; Cr ve Cu istisnaları.
> - En büyük $n$ periyot, son alt kabuk blok.
> - İyonlaşmada önce $4s$ boşalır; iyonlaşma enerjisinde sıçrama grubu verir.
`,

  "ayt-kimya/gazlar": String.raw`
Gazlar, tanecikleri arasında çok zayıf etkileşimler bulunan ve kabın her yerini dolduran maddelerdir. İdeal gaz denklemi, gaz yasaları, gaz karışımlarında kısmi basınç, Graham difüzyon yasası, kinetik teori ve gerçek gazlar AYT'de sorulur.

## Gaz yasaları

> [!FORMÜL]
> - **İdeal gaz denklemi:** $PV = nRT$; $\quad R = 0{,}082 \ \text{L·atm/(mol·K)} = \dfrac{22{,}4}{273}$
> - **Birleşik gaz denklemi** (sabit $n$): $\dfrac{P_1V_1}{T_1} = \dfrac{P_2V_2}{T_2}$
> - Boyle ($PV$ sabit), Charles ($V/T$ sabit), Gay-Lussac ($P/T$ sabit), Avogadro ($V/n$ sabit)
> - Normal koşullarda (0 °C, 1 atm) 1 mol ideal gaz **22,4 L**; oda koşullarında (25 °C, 1 atm) yaklaşık **24,5 L**.
> - **Yoğunluk:** $d = \dfrac{P \cdot M_A}{RT}$

## Gaz karışımları

> [!FORMÜL] Dalton kısmi basınçlar yasası
> - Karışımın toplam basıncı, gazların kısmi basınçlarının toplamıdır: $P_T = P_1 + P_2 + \cdots$
> - Kısmi basınç mol kesriyle orantılıdır: $P_i = X_i \cdot P_T$, $\quad X_i = \dfrac{n_i}{n_T}$
> - Aynı koşullarda gazların hacim oranı mol oranına eşittir.
> - Su üzerinde toplanan gazın basıncı: $P_{\text{gaz}} = P_{\text{toplam}} - P_{\text{su buharı}}$

## Kinetik teori ve Graham yasası

> [!KURAL]
> - Gaz taneciklerinin ortalama kinetik enerjisi yalnızca **mutlak sıcaklıkla** orantılıdır: aynı sıcaklıktaki bütün gazların ortalama kinetik enerjisi eşittir.
> - Aynı sıcaklıkta hafif gaz molekülleri daha hızlıdır.
> - **Graham difüzyon yasası:** $\dfrac{v_1}{v_2} = \sqrt{\dfrac{M_2}{M_1}}$

## Gerçek gazlar

> [!KURAL]
> - İdeal gaz varsayımı: tanecik hacmi ihmal edilir ve tanecikler arasında etkileşim yoktur.
> - Gerçek gazlar **yüksek sıcaklık ve düşük basınçta** ideale yaklaşır; düşük sıcaklık ve yüksek basınçta ideallikten sapar.
> - **Kritik sıcaklık:** Bir gazın, basınç ne kadar artırılırsa artırılsın sıvılaştırılamadığı en düşük sıcaklık değeri. Kritik sıcaklığın altında gaz basınçla sıvılaştırılabilir (**buhar**); üstünde sıvılaştırılamaz (**gaz**).
> - **Joule-Thomson olayı:** Sıkıştırılmış gaz genleşince soğur (buzdolabı ve klimaların çalışma ilkesi).

> [!DİKKAT]
> - Gaz hesaplarında sıcaklık **kelvin** cinsinden olmalı: $T = t + 273$.
> - Kısmi basınç mol sayısıyla orantılıdır, kütleyle değil.
> - Graham yasasında hız, mol kütlesinin **karekökü** ile ters orantılıdır.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> 0 °C'ta 11,2 L hacim kaplayan 0,5 mol ideal gazın basıncı kaç atm'dir?

> [!ÇÖZÜM]
> $P = \dfrac{nRT}{V} = \dfrac{0{,}5 \cdot \frac{22{,}4}{273} \cdot 273}{11{,}2} = 1$ atm.

> [!ÖRNEK] Örnek 2
> Bir kapta 2 mol He ve 3 mol Ne bulunuyor; toplam basınç 10 atm'dir. Gazların kısmi basınçları nedir?

> [!ÇÖZÜM]
> $P_{\text{He}} = \dfrac{2}{5} \cdot 10 = 4$ atm, $P_{\text{Ne}} = 6$ atm.

> [!ÖRNEK] Örnek 3
> Aynı koşullarda $\ce{H2}$ gazının yayılma hızı $\ce{O2}$ gazınınkinin kaç katıdır? ($\ce{H2} = 2$, $\ce{O2} = 32$)

> [!ÇÖZÜM]
> $\dfrac{v_{\ce{H2}}}{v_{\ce{O2}}} = \sqrt{\dfrac{32}{2}} = 4$.

> [!ÖRNEK] Örnek 4
> 1 atm ve 300 K'de 10 L hacim kaplayan gazın basıncı 2 atm, sıcaklığı 600 K yapılırsa hacmi kaç L olur?

> [!ÇÖZÜM]
> $V_2 = \dfrac{1 \cdot 10 \cdot 600}{300 \cdot 2} = 10$ L.

> [!ÖRNEK] Örnek 5
> Normal koşullarda $\ce{CO2}$ gazının yoğunluğu kaç g/L'dir? ($\ce{CO2} = 44$)

> [!ÇÖZÜM]
> $d = \dfrac{44}{22{,}4} \approx 1{,}96$ g/L.

## Özet

> [!ÖZET]
> - $PV = nRT$; $\frac{P_1V_1}{T_1} = \frac{P_2V_2}{T_2}$; $T$ kelvin.
> - Kısmi basınç $P_i = X_i P_T$.
> - Ortalama kinetik enerji yalnızca sıcaklığa bağlı; $\frac{v_1}{v_2} = \sqrt{\frac{M_2}{M_1}}$.
> - Gerçek gazlar yüksek sıcaklık ve düşük basınçta ideale yaklaşır.
`,

  "ayt-kimya/sivi-cozeltiler": String.raw`
Çözeltiler; derişim birimleri (molarite, molalite, mol kesri, kütlece yüzde, ppm), seyreltme ve karıştırma hesapları, koligatif özellikler (buhar basıncı düşmesi, kaynama noktası yükselmesi, donma noktası alçalması, osmotik basınç) ve çözünürlüğe etki eden faktörler üzerinden AYT'de sorulur.

## Derişim birimleri

> [!FORMÜL]
> - **Molarite:** $M = \dfrac{n_{\text{çözünen}}}{V_{\text{çözelti}} \ (\text{L})}$
> - **Molalite:** $m = \dfrac{n_{\text{çözünen}}}{m_{\text{çözücü}} \ (\text{kg})}$
> - **Mol kesri:** $X_A = \dfrac{n_A}{n_{\text{toplam}}}$
> - Kütlece yüzde ve ppm: TYT'deki gibi.
> - Kütlece yüzde ve yoğunluktan molarite: $M = \dfrac{10 \cdot d \cdot \%}{M_A}$

## Seyreltme ve karıştırma

> [!FORMÜL]
> - **Seyreltme** (çözünen miktarı değişmez): $M_1V_1 = M_2V_2$
> - **Aynı tür çözeltileri karıştırma:** $M_{\text{son}} = \dfrac{M_1V_1 + M_2V_2}{V_1 + V_2}$
> - İyonik bileşiklerde iyon derişimi: 0,5 M $\ce{CaCl2}$ çözeltisinde $[\ce{Ca^{2+}}] = 0{,}5$ M, $[\ce{Cl-}] = 1$ M.

## Koligatif özellikler

Çözünen **tanecik sayısına** bağlı olan, çözünenin cinsine bağlı olmayan özelliklerdir.

> [!FORMÜL]
> - **Buhar basıncı düşmesi (Raoult):** $P_{\text{çözelti}} = X_{\text{çözücü}} \cdot P^\circ_{\text{çözücü}}$ (uçucu olmayan çözünen için)
> - **Kaynama noktası yükselmesi:** $\Delta T_k = K_k \cdot m \cdot i$
> - **Donma noktası alçalması:** $\Delta T_d = K_d \cdot m \cdot i$
> - Su için $K_d = 1{,}86$ °C/m, $K_k = 0{,}52$ °C/m.
> - $i$: Bir formül biriminin çözeltide oluşturduğu tanecik sayısı (şeker 1, NaCl 2, $\ce{CaCl2}$ 3, $\ce{Al2(SO4)3}$ 5).

> [!KURAL]
> - Tanecik derişimi arttıkça çözeltinin buhar basıncı düşer, kaynama noktası yükselir, donma noktası düşer.
> - **Osmotik basınç:** Yarı geçirgen zardan çözücü geçişini durdurmak için gereken basınç; tanecik derişimiyle artar. **Ters osmoz** ile deniz suyundan içme suyu elde edilir.
> - Kışın yollara tuz serpme ve antifriz kullanımı donma noktası alçalmasının uygulamalarıdır.

## Çözünürlük

> [!KURAL]
> - Katıların sudaki çözünürlüğü çoğunlukla sıcaklıkla artar (ekzotermik çözünenlerde azalır).
> - Gazların çözünürlüğü sıcaklık arttıkça **azalır**, kısmi basınç arttıkça **artar** (Henry yasası).
> - **Ortak iyon** içeren bir çözeltide iyonik katının çözünürlüğü azalır.
> - "Benzer benzeri çözer": polar maddeler polar çözücülerde çözünür.

> [!DİKKAT]
> - Molarite **çözelti hacmine**, molalite **çözücü kütlesine** göre tanımlıdır.
> - Koligatif hesaplarda iyonik bileşiklerin $i$ değerini unutma.
> - Seyreltmede eklenen su hacmi değil, **son toplam hacim** kullanılır.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> 0,2 mol NaOH ile hazırlanan 500 mL çözeltinin molaritesi kaçtır?

> [!ÇÖZÜM]
> $M = \dfrac{0{,}2}{0{,}5} = 0{,}4$ M.

> [!ÖRNEK] Örnek 2
> 9,8 g $\ce{H2SO4}$ ile hazırlanan 200 mL çözeltinin molaritesi kaçtır? ($\ce{H2SO4} = 98$ g/mol)

> [!ÇÖZÜM]
> $n = 0{,}1$ mol; $M = \dfrac{0{,}1}{0{,}2} = 0{,}5$ M.

> [!ÖRNEK] Örnek 3
> 2 M'lık 100 mL çözeltiye 400 mL su eklenirse derişim ne olur?

> [!ÇÖZÜM]
> $2 \cdot 100 = M_2 \cdot 500 \Rightarrow M_2 = 0{,}4$ M.

> [!ÖRNEK] Örnek 4
> 1 molal NaCl çözeltisinin donma noktası kaç °C'tır? ($K_d = 1{,}86$)

> [!ÇÖZÜM]
> $i = 2$: $\Delta T_d = 1{,}86 \cdot 1 \cdot 2 = 3{,}72$ °C. Donma noktası $-3{,}72$ °C.

> [!ÖRNEK] Örnek 5
> Eşit molalitedeki şeker, NaCl ve $\ce{CaCl2}$ çözeltilerini kaynama noktalarına göre sıralayınız.

> [!ÇÖZÜM]
> Tanecik sayıları 1, 2, 3: kaynama noktası şeker < NaCl < $\ce{CaCl2}$.

## Özet

> [!ÖZET]
> - Molarite $n/V$, molalite $n/\text{kg çözücü}$.
> - Seyreltme $M_1V_1 = M_2V_2$.
> - Koligatif: $\Delta T = K \cdot m \cdot i$; tanecik sayısı belirleyici.
> - Gaz çözünürlüğü sıcaklıkla azalır, basınçla artar; ortak iyon çözünürlüğü azaltır.
`,
};
