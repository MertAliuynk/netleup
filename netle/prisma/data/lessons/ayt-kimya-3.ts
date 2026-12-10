// AYT Kimya konu anlatımları (3): Asit-Baz Dengesi, Elektrokimya, Organik Kimya

export const aytKimya3: Record<string, string> = {
  "ayt-kimya/asit-baz-dengesi": String.raw`
Asit-baz dengesi; Brønsted-Lowry asit-baz tanımını, suyun iyonlaşmasını, pH-pOH hesaplarını, kuvvetli ve zayıf asit-bazları, tampon çözeltileri, tuzların hidrolizini ve titrasyonu kapsar. AYT'de pH hesabı ve nötrleşme soruları her yıl çıkar.

## Asit-baz tanımları

> [!TANIM]
> - **Arrhenius:** Asit suda $\ce{H+}$, baz $\ce{OH-}$ verir.
> - **Brønsted-Lowry:** Asit **proton ($\ce{H+}$) veren**, baz **proton alan** türdür. Proton verince asit **konjuge bazına**, proton alınca baz **konjuge asidine** dönüşür.
> $$\ce{NH3 + H2O <=> NH4+ + OH-}$$
> Burada $\ce{NH3}$ baz, $\ce{H2O}$ asit; $\ce{NH4+}$ konjuge asit, $\ce{OH-}$ konjuge bazdır. Su hem asit hem baz gibi davranabilir (**amfiprotik**).

## Suyun iyonlaşması ve pH

> [!FORMÜL]
> - $\ce{H2O <=> H+ + OH-}$, $\quad K_{su} = [\ce{H+}][\ce{OH-}] = 1 \cdot 10^{-14}$ (25 °C)
> - $\text{pH} = -\log[\ce{H+}]$, $\quad \text{pOH} = -\log[\ce{OH-}]$, $\quad \text{pH} + \text{pOH} = 14$
> - Nötr çözeltide $[\ce{H+}] = [\ce{OH-}] = 10^{-7}$ M, pH = 7 (25 °C'ta).

## Kuvvetli ve zayıf asit-bazlar

> [!KURAL]
> - **Kuvvetli** asit ve bazlar suda tamamen iyonlaşır: 0,01 M HCl'de $[\ce{H+}] = 0{,}01$ M.
> - **Zayıf** asitler kısmen iyonlaşır: $\ce{HA <=> H+ + A-}$, $\quad K_a = \dfrac{[\ce{H+}][\ce{A-}]}{[\ce{HA}]}$
> - Zayıf asitte yaklaşık: $[\ce{H+}] = \sqrt{K_a \cdot C}$; zayıf bazda $[\ce{OH-}] = \sqrt{K_b \cdot C}$.
> - Konjuge çiftlerde: $K_a \cdot K_b = K_{su}$. Asit ne kadar kuvvetliyse konjuge bazı o kadar zayıftır.

## Nötrleşme ve titrasyon

> [!KURAL]
> - $n_{\ce{H+}} = n_{\ce{OH-}}$ olduğunda tam nötrleşme olur (**eşdeğerlik noktası**).
> - Kuvvetli asit-kuvvetli baz titrasyonunda eşdeğerlik noktasında pH = 7; zayıf asit-kuvvetli baz titrasyonunda pH > 7; kuvvetli asit-zayıf baz titrasyonunda pH < 7.
> - Fazla olan iyonun derişimi, toplam hacme bölünerek bulunur ve pH buna göre hesaplanır.
> - **İndikatör:** Renk değişimiyle eşdeğerlik noktasını gösteren madde (fenolftalein bazik ortamda pembe).

## Tampon çözeltiler ve hidroliz

> [!KURAL]
> - **Tampon:** Zayıf bir asit ile konjuge bazının (ya da zayıf baz ile konjuge asidinin) karışımı; az miktarda asit ya da baz eklenince pH'ı fazla değişmez. Kanımız tampon çözeltidir (pH ≈ 7,4).
> - **Hidroliz:** Tuz iyonlarının suyla tepkimesi. Kuvvetli asit + zayıf baz tuzu ($\ce{NH4Cl}$) **asidik**; zayıf asit + kuvvetli baz tuzu ($\ce{CH3COONa}$) **bazik**; kuvvetli asit + kuvvetli baz tuzu (NaCl) **nötr**.

> [!DİKKAT]
> - pH 1 birim azalırsa $[\ce{H+}]$ 10 kat artar.
> - Seyreltilen asidin pH'ı artar ama hiçbir zaman 7'yi geçmez.
> - Karıştırmada mol sayılarıyla çalış; derişimle değil.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> 0,01 M HCl ve 0,001 M NaOH çözeltilerinin pH değerleri nedir?

> [!ÇÖZÜM]
> HCl: $[\ce{H+}] = 10^{-2}$, pH = 2. NaOH: $[\ce{OH-}] = 10^{-3}$, pOH = 3, pH = 11.

> [!ÖRNEK] Örnek 2
> 0,1 M $\ce{CH3COOH}$ çözeltisinin pH'ı kaçtır? ($K_a = 1 \cdot 10^{-5}$)

> [!ÇÖZÜM]
> $[\ce{H+}] = \sqrt{10^{-5} \cdot 10^{-1}} = 10^{-3}$ M ⇒ pH = 3.

> [!ÖRNEK] Örnek 3
> 100 mL 0,2 M HCl ile 100 mL 0,1 M NaOH karıştırılıyor. Son çözeltinin pH'ı kaçtır? ($\log 5 \approx 0{,}7$)

> [!ÇÖZÜM]
> $n_{\ce{H+}} = 0{,}02$, $n_{\ce{OH-}} = 0{,}01$ mol. Artan $\ce{H+}$: 0,01 mol, hacim 0,2 L ⇒ $[\ce{H+}] = 0{,}05$ M. pH $= -\log(5 \cdot 10^{-2}) = 2 - 0{,}7 = 1{,}3$.

> [!ÖRNEK] Örnek 4
> $\ce{HCO3- + H2O <=> CO3^{2-} + H3O+}$ tepkimesindeki konjuge asit-baz çiftlerini belirleyiniz.

> [!ÇÖZÜM]
> $\ce{HCO3-}$ (asit) / $\ce{CO3^{2-}}$ (konjuge baz); $\ce{H2O}$ (baz) / $\ce{H3O+}$ (konjuge asit).

## Özet

> [!ÖZET]
> - Brønsted: asit proton verir, baz alır; konjuge çiftler bir proton farklı.
> - $K_{su} = 10^{-14}$, pH + pOH = 14.
> - Zayıf asit: $[\ce{H+}] = \sqrt{K_a C}$; $K_a K_b = K_{su}$.
> - Tampon pH'ı korur; tuz hidrolizi kuvvetli olanın karakterini gösterir.
`,

  "ayt-kimya/elektrokimya": String.raw`
Elektrokimya, kimyasal enerji ile elektrik enerjisi arasındaki dönüşümleri inceler. Yükseltgenme-indirgenme (redoks) tepkimeleri, elektrot potansiyelleri, galvanik piller, elektroliz ve korozyon AYT'de sorulur.

## Yükseltgenme ve indirgenme

> [!TANIM]
> - **Yükseltgenme:** Elektron verme; yükseltgenme basamağı **artar**.
> - **İndirgenme:** Elektron alma; yükseltgenme basamağı **azalır**.
> - Kendisi yükseltgenen tür **indirgendir**; kendisi indirgenen tür **yükseltgendir**.

> [!KURAL] Yükseltgenme basamağı kuralları
> - Element hâlindeki atomların yükseltgenme basamağı 0'dır.
> - Bileşiklerde 1A metalleri +1, 2A metalleri +2, F daima −1.
> - H genellikle +1 (metal hidrürlerde −1), O genellikle −2 (peroksitlerde −1).
> - Nötr bileşikte basamakların toplamı 0, iyonda iyonun yüküne eşittir.

## Aktiflik ve elektrot potansiyeli

Metallerin elektron verme eğilimi (aktiflik sırası, kısaltılmış):
$$\text{K} > \text{Na} > \text{Mg} > \text{Al} > \text{Zn} > \text{Fe} > \text{Pb} > \text{H}_2 > \text{Cu} > \text{Ag} > \text{Au}$$
Daha aktif metal, daha az aktif metalin iyonunu indirger: $\ce{Zn + Cu^{2+} -> Zn^{2+} + Cu}$.

> [!KURAL]
> - **Standart indirgenme potansiyeli ($E^\circ$):** Standart hidrojen elektroduna (0,00 V) göre ölçülür. $E^\circ$ büyük olan tür daha kolay indirgenir.
> - Pil potansiyeli: $E^\circ_{\text{pil}} = E^\circ_{\text{katot}} - E^\circ_{\text{anot}}$ (indirgenme potansiyelleriyle). $E^\circ_{\text{pil}} > 0$ ise tepkime **istemlidir**.

## Galvanik (elektrokimyasal) piller

> [!KURAL]
> Kimyasal enerjiyi elektrik enerjisine çeviren, istemli redoks tepkimesine dayanan düzenektir.
> - **Anot:** Yükseltgenmenin olduğu elektrot; **negatif** kutup; kütlesi azalır.
> - **Katot:** İndirgenmenin olduğu elektrot; **pozitif** kutup; kütlesi artar (metal birikir).
> - Elektronlar dış devrede **anottan katoda** akar.
> - **Tuz köprüsü** iyon geçişini sağlayarak çözeltilerin elektriksel nötrlüğünü korur; anyonlar anoda, katyonlar katoda gider.
> - Derişim pillerinde aynı elektrotlar farklı derişimli çözeltilere daldırılır; seyreltik çözeltideki elektrot anottur.

## Elektroliz

> [!KURAL]
> Elektrik enerjisiyle istemsiz bir redoks tepkimesinin gerçekleştirilmesidir.
> - **Katot (−):** İndirgenme; **Anot (+):** Yükseltgenme.
> - Erimiş NaCl elektrolizinde katotta Na, anotta $\ce{Cl2}$ oluşur.
> - Uygulamalar: metallerin saflaştırılması, kaplamacılık (galvanoplasti), alüminyum üretimi.

> [!FORMÜL] Faraday yasaları
> - $Q = I \cdot t$ (coulomb)
> - 1 mol elektron $= 96\,500$ C $= 1 F$ (faraday)
> - Toplanan madde: $n_{\text{madde}} = \dfrac{Q}{96\,500 \cdot (\text{iyon yükü})}$

## Korozyon

Metallerin çevreyle tepkimeye girerek aşınmasıdır (demirin paslanması). Önlemek için boyama, kaplama, **galvanizleme** (çinko ile kaplama) ve **katodik koruma** (korunacak metale daha aktif bir metal — Mg, Zn — bağlanması; aktif metal kendisi yükseltgenerek "kurban" olur) yapılır.

> [!DİKKAT]
> - Galvanik pilde anot **negatif**, elektroliz hücresinde anot **pozitif** kutuptur; ama her ikisinde de anotta **yükseltgenme** olur.
> - Elektrot potansiyelleri, tepkime katsayılarıyla çarpılmaz.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> $\ce{H2SO4}$'te S'nin, $\ce{KMnO4}$'te Mn'nin ve $\ce{NH4+}$'da N'nin yükseltgenme basamakları nedir?

> [!ÇÖZÜM]
> $\ce{H2SO4}$: $2(+1) + x + 4(-2) = 0 \Rightarrow x = +6$. $\ce{KMnO4}$: $+1 + x - 8 = 0 \Rightarrow x = +7$. $\ce{NH4+}$: $x + 4 = +1 \Rightarrow x = -3$.

> [!ÖRNEK] Örnek 2
> Zn-Cu pilinde $E^\circ(\ce{Zn^{2+}/Zn}) = -0{,}76$ V, $E^\circ(\ce{Cu^{2+}/Cu}) = +0{,}34$ V'tur. Anot, katot ve pil potansiyeli nedir?

> [!ÇÖZÜM]
> İndirgenme potansiyeli küçük olan Zn **anot**, Cu **katot**. $E^\circ_{\text{pil}} = 0{,}34 - (-0{,}76) = 1{,}10$ V.

> [!ÖRNEK] Örnek 3
> $\ce{CuSO4}$ çözeltisinden 2 A'lık akım 965 s geçiriliyor. Katotta kaç gram bakır toplanır? (Cu = 64)

> [!ÇÖZÜM]
> $Q = 2 \cdot 965 = 1930$ C $= 0{,}02$ mol e⁻. $\ce{Cu^{2+} + 2e- -> Cu}$: 0,01 mol Cu $= 0{,}64$ g.

> [!ÖRNEK] Örnek 4
> Yeraltındaki demir boruları korozyondan korumak için neden magnezyum bloklar bağlanır?

> [!ÇÖZÜM]
> Magnezyum demirden daha aktiftir; demir yerine kendisi yükseltgenir (katodik koruma, kurban anot).

## Özet

> [!ÖZET]
> - Yükseltgenme e⁻ verme (basamak artar), indirgenme e⁻ alma.
> - Pilde anot (−) yükseltgenme, katot (+) indirgenme; $E^\circ_{\text{pil}} = E^\circ_{\text{katot}} - E^\circ_{\text{anot}}$.
> - Elektroliz: katot (−) indirgenme; $Q = It$, 1 mol e⁻ = 96 500 C.
> - Korozyon: galvanizleme ve katodik koruma.
`,

  "ayt-kimya/organik-kimya": String.raw`
Organik kimya, karbon bileşiklerinin kimyasıdır. Hidrokarbonlar (alkan, alken, alkin, aromatik), fonksiyonel gruplar (alkol, eter, aldehit, keton, karboksilik asit, ester, amin), adlandırma, izomeri ve temel tepkime türleri AYT Kimya'nın en geniş konusudur.

## Karbonun bağ yapısı

> [!KURAL]
> Karbon 4 bağ yapar ve kendi atomlarıyla uzun zincirler, halkalar oluşturabilir.
> | Bağ türü | Hibritleşme | Geometri | Bağ açısı |
> |---|---|---|---|
> | Dört tekli bağ | $sp^3$ | Düzgün dörtyüzlü | 109,5° |
> | Bir ikili bağ | $sp^2$ | Düzlem üçgen | 120° |
> | Bir üçlü bağ | $sp$ | Doğrusal | 180° |
> İkili bağda 1 sigma ($\sigma$) + 1 pi ($\pi$), üçlü bağda 1 $\sigma$ + 2 $\pi$ bağı vardır.

## Hidrokarbonlar

| Sınıf | Genel formül | Bağ | Örnek | Tipik tepkime |
|---|---|---|---|---|
| Alkan | $\ce{C_nH_{2n+2}}$ | Tekli | Metan, etan, propan, bütan | Yanma, halojenlerle yer değiştirme (sübstitüsyon) |
| Alken | $\ce{C_nH_{2n}}$ | Bir ikili | Eten (etilen) | Katılma, polimerleşme |
| Alkin | $\ce{C_nH_{2n-2}}$ | Bir üçlü | Etin (asetilen) | Katılma |
| Aromatik | — | Benzen halkası | Benzen, toluen | Yer değiştirme |

> [!İPUCU]
> Alken ve alkinler bromlu suyun kırmızı-kahverengi rengini **giderir** (katılma tepkimesi); alkanlar gidermez. Bu, doymamışlık testidir.

## Adlandırma (IUPAC)

1. En uzun karbon zincirini bul (ana zincir); kök adı: 1C met-, 2C et-, 3C prop-, 4C büt-, 5C pent-, 6C hekz-.
2. Fonksiyonel gruba ya da dallanmaya en yakın uçtan numaralandır.
3. Dalları (metil, etil…) konum numaralarıyla alfabetik sırada yaz.
Örnek: $\ce{CH3-CH(CH3)-CH2-CH3}$ → **2-metilbütan**.

## Fonksiyonel gruplar

| Grup | Yapı | Örnek | Not |
|---|---|---|---|
| Alkol | $-\text{OH}$ | Etanol $\ce{C2H5OH}$ | Hidrojen bağı yapar; kaynama noktası yüksek |
| Eter | $\text{R}-\text{O}-\text{R}'$ | Dimetil eter | Alkollerle izomer |
| Aldehit | $-\text{CHO}$ | Etanal (asetaldehit) | Yükseltgenince karboksilik asit olur |
| Keton | $\text{R}-\text{CO}-\text{R}'$ | Propanon (aseton) | Aldehitlerle izomer |
| Karboksilik asit | $-\text{COOH}$ | Etanoik asit (asetik asit, sirke) | Zayıf asit |
| Ester | $\text{R}-\text{COO}-\text{R}'$ | Etil asetat | Meyve kokuları; asit + alkol → ester + su |
| Amin | $-\text{NH}_2$ | Metil amin | Bazik özellik |

> [!KURAL] Alkollerin yükseltgenmesi
> - Primer alkol → aldehit → karboksilik asit
> - Sekonder alkol → keton
> - Tersiyer alkol yükseltgenmez.

## İzomeri

> [!TANIM]
> Kapalı formülü aynı, yapısı farklı bileşiklere **izomer** denir.
> - **Yapı izomerleri:** Zincir izomeri (bütan / 2-metilpropan), konum izomeri (1-propanol / 2-propanol), fonksiyonel grup izomeri (etanol / dimetil eter; aldehit / keton).
> - **Geometrik (cis-trans) izomeri:** İkili bağın her iki karbonunda farklı gruplar bulunan alkenlerde.
> - **Optik izomeri:** Dört farklı gruba bağlı (kiral) karbon içeren moleküllerde.

> [!DİKKAT]
> - Ana zincir her zaman en uzun karbon zinciridir; yazılış biçimi yanıltabilir.
> - Esterleşme bir kondenzasyon tepkimesidir: su açığa çıkar.
> - Aynı karbon sayısında alkollerin kaynama noktası, eter ve alkanlardan yüksektir (hidrojen bağı).

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> $\ce{C4H10}$ formülüne sahip kaç alkan izomeri vardır? Adları nedir?

> [!ÇÖZÜM]
> İki: bütan (düz zincir) ve 2-metilpropan (dallanmış zincir).

> [!ÖRNEK] Örnek 2
> $\ce{C2H6O}$ formülüne uyan iki bileşik nedir? Hangi tür izomeridir?

> [!ÇÖZÜM]
> Etanol ($\ce{CH3CH2OH}$) ve dimetil eter ($\ce{CH3OCH3}$): fonksiyonel grup izomeri.

> [!ÖRNEK] Örnek 3
> Etanol ile asetik asit tepkimeye girerse hangi ürünler oluşur?

> [!ÇÖZÜM]
> $\ce{CH3COOH + C2H5OH -> CH3COOC2H5 + H2O}$: etil asetat (ester) ve su.

> [!ÖRNEK] Örnek 4
> Etanolün basamaklı yükseltgenme ürünlerini yazınız.

> [!ÇÖZÜM]
> Primer alkol: $\ce{CH3CH2OH -> CH3CHO}$ (etanal) $\ce{-> CH3COOH}$ (etanoik asit).

> [!ÖRNEK] Örnek 5
> Propan yanma tepkimesini denkleştiriniz.

> [!ÇÖZÜM]
> $\ce{C3H8 + 5O2 -> 3CO2 + 4H2O}$.

## Özet

> [!ÖZET]
> - Alkan $\ce{C_nH_{2n+2}}$ (sübstitüsyon), alken $\ce{C_nH_{2n}}$ ve alkin (katılma); bromlu su testi.
> - Adlandırma: en uzun zincir, en yakın uçtan numara.
> - Alkol, eter, aldehit, keton, karboksilik asit, ester, amin.
> - Primer alkol → aldehit → asit; sekonder → keton.
> - İzomeri: zincir, konum, fonksiyonel grup, cis-trans, optik.
`,
};
