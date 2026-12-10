// AYT Kimya konu anlatımları (2): Kimyasal Tepkimelerde Enerji, Tepkime Hızı, Kimyasal Denge

export const aytKimya2: Record<string, string> = {
  "ayt-kimya/kimyasal-tepkimelerde-enerji": String.raw`
Kimyasal tepkimeler enerji alışverişiyle gerçekleşir: bazı tepkimeler ısı açığa çıkarır (ekzotermik), bazıları ısı alır (endotermik). Entalpi değişimi, standart oluşum entalpileri, Hess yasası ve bağ enerjileri ile tepkime ısısı hesaplamak AYT'de her yıl sorulur.

## Endotermik ve ekzotermik tepkimeler

> [!TANIM]
> - **Entalpi ($H$):** Bir maddenin sabit basınçtaki ısı içeriği. Tepkimede ölçülen, entalpi **değişimidir**: $\Delta H = H_{\text{ürünler}} - H_{\text{girenler}}$.
> - **Ekzotermik:** Isı verir, $\Delta H < 0$. Yanma, nötrleşme, yoğuşma, donma.
> - **Endotermik:** Isı alır, $\Delta H > 0$. Erime, buharlaşma, elektroliz, çoğu ayrışma tepkimesi.

## Standart oluşum entalpisi

> [!KURAL]
> - 1 mol bileşiğin standart koşullarda (25 °C, 1 atm) elementlerinden oluşması sırasındaki entalpi değişimidir: $\Delta H^\circ_f$.
> - Elementlerin en kararlı hâllerinin ($\ce{O2(g)}$, $\ce{C(grafit)}$, $\ce{H2(g)}$…) oluşum entalpisi **sıfırdır**.
> $$\Delta H^\circ = \sum \Delta H^\circ_f(\text{ürünler}) - \sum \Delta H^\circ_f(\text{girenler})$$

## Hess yasası

> [!KURAL]
> Bir tepkimenin entalpi değişimi, tepkimenin tek basamakta mı yoksa birkaç basamakta mı gerçekleştiğine bağlı değildir.
> - Tepkimeler toplanınca entalpileri de toplanır.
> - Tepkime **ters çevrilirse** $\Delta H$'nin **işareti** değişir.
> - Tepkime bir sayıyla çarpılırsa $\Delta H$ de aynı sayıyla çarpılır.

## Bağ enerjileri

> [!FORMÜL]
> Bağ kırmak enerji gerektirir, bağ oluşumu enerji açığa çıkarır:
> $$\Delta H = \sum (\text{kırılan bağ enerjileri}) - \sum (\text{oluşan bağ enerjileri})$$
> (Bu formülde ürünler ile girenlerin sırası oluşum entalpisi formülünün tersidir; dikkat!)

## Isı-mol hesapları

$\Delta H$ değeri, tepkime denklemindeki katsayılar kadar mol madde için verilmiştir. Farklı miktarlar için orantı kurulur.

> [!DİKKAT]
> - Maddenin fiziksel hâli $\Delta H$'yi etkiler: $\ce{H2O(s)}$ ile $\ce{H2O(g)}$'nin oluşum entalpileri farklıdır.
> - Katalizör $\Delta H$'yi değiştirmez.
> - Bağ enerjisi formülünde "girenler − ürünler", oluşum entalpisi formülünde "ürünler − girenler" yazılır.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> $\ce{CH4 + 2O2 -> CO2 + 2H2O(s)}$ tepkimesinin entalpi değişimini hesaplayınız. ($\Delta H^\circ_f$: $\ce{CH4} = -75$, $\ce{CO2} = -394$, $\ce{H2O(s)} = -286$ kJ/mol)

> [!ÇÖZÜM]
> $\Delta H = [-394 + 2(-286)] - [-75 + 0] = -966 + 75 = -891$ kJ. Ekzotermik.

> [!ÖRNEK] Örnek 2
> $\ce{C + O2 -> CO2}$, $\Delta H = -394$ kJ ve $\ce{CO + \frac{1}{2}O2 -> CO2}$, $\Delta H = -283$ kJ ise $\ce{C + \frac{1}{2}O2 -> CO}$ tepkimesinin $\Delta H$'si kaçtır?

> [!ÇÖZÜM]
> Birinci tepkime aynen, ikinci tepkime ters çevrilerek toplanır: $-394 + 283 = -111$ kJ.

> [!ÖRNEK] Örnek 3
> $\ce{H2 + Cl2 -> 2HCl}$ tepkimesinin $\Delta H$'sini bağ enerjilerinden hesaplayınız. (H–H: 436, Cl–Cl: 243, H–Cl: 432 kJ/mol)

> [!ÇÖZÜM]
> $\Delta H = (436 + 243) - 2 \cdot 432 = 679 - 864 = -185$ kJ.

> [!ÖRNEK] Örnek 4
> $\ce{2H2 + O2 -> 2H2O}$, $\Delta H = -572$ kJ ise 8 g $\ce{H2}$ yanınca kaç kJ ısı açığa çıkar? ($\ce{H2} = 2$ g/mol)

> [!ÇÖZÜM]
> 8 g = 4 mol $\ce{H2}$. 2 mol için 572 kJ ⇒ 4 mol için **1144 kJ** açığa çıkar.

## Özet

> [!ÖZET]
> - Ekzotermik $\Delta H < 0$, endotermik $\Delta H > 0$.
> - $\Delta H = \sum \Delta H_f(\text{ürün}) - \sum \Delta H_f(\text{giren})$; element için $\Delta H_f = 0$.
> - Hess: ters çevir → işaret değiş; katla çarp → $\Delta H$'yi çarp.
> - Bağ enerjisi: kırılan − oluşan.
`,

  "ayt-kimya/tepkime-hizi": String.raw`
Tepkime hızı, birim zamanda tepkimeye giren maddelerin derişimindeki azalma ya da ürünlerin derişimindeki artıştır. Çarpışma teorisi, aktivasyon enerjisi, hız denklemi ve tepkime hızını etkileyen faktörler (derişim, sıcaklık, katalizör, temas yüzeyi) AYT'de sık sorulur.

## Tepkime hızı

> [!FORMÜL]
> $$\text{hız} = -\frac{\Delta[\text{giren}]}{\Delta t} = +\frac{\Delta[\text{ürün}]}{\Delta t}$$
> $\ce{N2 + 3H2 -> 2NH3}$ tepkimesinde $\ce{H2}$'nin harcanma hızı $\ce{N2}$'ninkinin 3 katı, $\ce{NH3}$'ün oluşma hızı $\ce{N2}$'nin harcanma hızının 2 katıdır (katsayılarla orantılı).

## Çarpışma teorisi ve aktivasyon enerjisi

> [!KURAL]
> - Tepkimenin gerçekleşmesi için taneciklerin **uygun geometride** ve **yeterli enerjiyle** çarpışması (etkin çarpışma) gerekir.
> - **Aktivasyon enerjisi ($E_a$):** Tepkimenin başlaması için gereken en az enerji. Aktivasyon enerjisi küçük olan tepkime hızlıdır.
> - **Aktifleşmiş kompleks:** Potansiyel enerji diyagramının tepe noktasındaki kararsız ara yapı.
> - $\Delta H = E_{a,\text{ileri}} - E_{a,\text{geri}}$

## Hız denklemi

> [!FORMÜL]
> $$r = k[\text{A}]^x[\text{B}]^y$$
> - $k$: hız sabiti (yalnızca **sıcaklığa** ve katalizöre bağlıdır).
> - $x + y$: tepkime derecesi.
> - Tek basamaklı (temel) tepkimelerde üsler katsayılara eşittir. Çok basamaklı tepkimelerde hızı **en yavaş basamak** belirler; hız denklemi yavaş basamaktan yazılır.
> - Saf katı ve sıvılar hız denklemine yazılmaz.
> - Deney verilerinden derece bulunurken bir maddenin derişimi değiştirilip diğerleri sabit tutulan deneyler karşılaştırılır.

## Hıza etki eden faktörler

| Faktör | Etkisi |
|---|---|
| Derişim | Artarsa birim zamandaki çarpışma sayısı artar → hız artar |
| Sıcaklık | Artarsa eşik enerjisini aşan tanecik oranı ve $k$ artar → hız artar (her iki tepkime yönünde) |
| Katalizör | Daha düşük aktivasyon enerjili yeni bir yol sunar; ileri ve geri hızı artırır; $\Delta H$'yi ve ürün miktarını değiştirmez; tepkimeden değişmeden çıkar |
| Temas yüzeyi | Katı toz hâline getirilirse yüzey artar → hız artar |
| Maddenin cinsi | Zıt yüklü iyonlar arasındaki tepkimeler hızlı, bağ kırılması gerektirenler yavaştır |

> [!DİKKAT]
> - Sıcaklık artışı **aktivasyon enerjisini değiştirmez**; yalnızca aktivasyon enerjisini aşabilen tanecik sayısını artırır. Aktivasyon enerjisini **katalizör** düşürür.
> - Hız sabiti $k$ derişimle değişmez.
> - Ekzotermik tepkimelerde de sıcaklık artışı hızı artırır.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> $\ce{A + B -> C}$ tepkimesiyle ilgili deneylerde $[\ce{A}]$ iki katına çıkarılınca hız 4 katına, $[\ce{B}]$ iki katına çıkarılınca hız 2 katına çıkıyor. Hız denklemi ve tepkime derecesi nedir?

> [!ÇÖZÜM]
> $r = k[\ce{A}]^2[\ce{B}]$; derece $2 + 1 = 3$.

> [!ÖRNEK] Örnek 2
> Örnek 1'deki tepkimenin gerçekleştiği kabın hacmi yarıya indirilirse hız kaç katına çıkar?

> [!ÇÖZÜM]
> Bütün derişimler 2 katına çıkar: $2^2 \cdot 2 = 8$ katı.

> [!ÖRNEK] Örnek 3
> İleri aktivasyon enerjisi 50 kJ olan bir tepkimenin $\Delta H$'si $-30$ kJ'dir. Geri aktivasyon enerjisi kaçtır?

> [!ÇÖZÜM]
> $-30 = 50 - E_{a,\text{geri}} \Rightarrow E_{a,\text{geri}} = 80$ kJ.

> [!ÖRNEK] Örnek 4
> İki basamaklı bir tepkimenin mekanizması:
> 1. $\ce{2NO + H2 -> N2O + H2O}$ (yavaş)
> 2. $\ce{N2O + H2 -> N2 + H2O}$ (hızlı)
> Hız denklemi nedir?

> [!ÇÖZÜM]
> Hızı yavaş basamak belirler: $r = k[\ce{NO}]^2[\ce{H2}]$. $\ce{N2O}$ ara üründür.

## Özet

> [!ÖZET]
> - Etkin çarpışma: uygun geometri + yeterli enerji.
> - $\Delta H = E_{a,\text{ileri}} - E_{a,\text{geri}}$.
> - $r = k[\text{A}]^x[\text{B}]^y$; çok basamaklıda yavaş basamak belirler.
> - Sıcaklık eşiği aşan tanecik sayısını artırır, katalizör $E_a$'yı düşürür.
`,

  "ayt-kimya/kimyasal-denge": String.raw`
Tersinir tepkimelerde ileri ve geri tepkime hızlarının eşitlendiği duruma kimyasal denge denir. Denge sabiti, tepkime bölümü, Le Chatelier ilkesi ve çözünürlük dengesi (çözünürlük çarpımı) AYT Kimya'nın en çok soru gelen konularındandır.

## Denge kavramı

> [!KURAL]
> - Denge **dinamiktir**: ileri ve geri tepkimeler durmaz, hızları eşittir.
> - Dengede gözlenebilir özellikler (renk, basınç, derişim) sabit kalır.
> - Denge, kapalı sistemde ve sabit sıcaklıkta kurulur; her iki yönden de başlanarak ulaşılabilir.

## Denge sabiti

> [!FORMÜL]
> $a\text{A} + b\text{B} \rightleftharpoons c\text{C} + d\text{D}$ için:
> $$K_c = \frac{[\text{C}]^c[\text{D}]^d}{[\text{A}]^a[\text{B}]^b} \qquad K_p = K_c(RT)^{\Delta n}$$
> - Saf katı ve saf sıvılar denge ifadesine **yazılmaz**.
> - $\Delta n$: gaz ürünlerin katsayıları toplamı − gaz girenlerin katsayıları toplamı.
> - Tepkime ters çevrilirse $K' = \dfrac{1}{K}$; $n$ ile çarpılırsa $K' = K^n$; tepkimeler toplanırsa $K$'ler çarpılır.
> - $K$ **yalnızca sıcaklıkla** değişir.

## Tepkime bölümü ($Q$)

$Q$, denge ifadesinin herhangi bir andaki derişimlerle hesaplanmış hâlidir:
- $Q < K$: tepkime **ileri** yönde ilerler.
- $Q > K$: tepkime **geri** yönde ilerler.
- $Q = K$: sistem dengededir.

## Le Chatelier ilkesi

> [!KURAL]
> Dengedeki bir sisteme dış etki yapılırsa sistem bu etkiyi azaltacak yönde kayar.
> | Etki | Dengenin kayma yönü | $K$ |
> |---|---|---|
> | Bir maddenin derişimi artırılırsa | O maddeyi harcayan yöne | Değişmez |
> | Hacim küçültülür (basınç artar) | Gaz mol sayısı **az** olan yöne | Değişmez |
> | Sıcaklık artırılırsa | **Endotermik** yöne | Endotermik tepkimede artar, ekzotermikte azalır |
> | Katalizör eklenirse | Kaymaz; dengeye daha çabuk ulaşılır | Değişmez |
> | Soy gaz eklenirse (sabit hacim) | Kaymaz | Değişmez |

## Çözünürlük dengesi

> [!FORMÜL]
> Az çözünen iyonik katının doygun çözeltisinde: $\ce{AgCl(k) <=> Ag+ + Cl-}$, $\quad K_{çç} = [\ce{Ag+}][\ce{Cl-}]$
> - $\ce{AB}$ türü tuzda $K_{çç} = s^2$; $\ce{AB2}$ türü tuzda ($\ce{CaF2}$) $K_{çç} = s \cdot (2s)^2 = 4s^3$.
> - $Q > K_{çç}$ ise **çökelme** olur.
> - **Ortak iyon** etkisi çözünürlüğü azaltır.

> [!DİKKAT]
> - Denge ifadesinde katı ve sıvıları yazma.
> - Basınç değişimi, iki taraftaki gaz mol sayıları eşitse dengeyi etkilemez.
> - $K$'yi değiştiren tek etken **sıcaklıktır**.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> $\ce{N2(g) + 3H2(g) <=> 2NH3(g)}$ tepkimesinin $K_c$ ifadesini yazınız. Kabın hacmi küçültülürse denge hangi yöne kayar?

> [!ÇÖZÜM]
> $K_c = \dfrac{[\ce{NH3}]^2}{[\ce{N2}][\ce{H2}]^3}$. Girenlerde 4, ürünlerde 2 mol gaz: hacim küçülünce denge **ürünlere** (sağa) kayar.

> [!ÖRNEK] Örnek 2
> 1 L'lik kaba 2 mol A konuyor: $\ce{A(g) <=> 2B(g)}$. Dengede 0,5 mol A kaldığına göre $K_c$ kaçtır?

> [!ÇÖZÜM]
> 1,5 mol A harcandı, 3 mol B oluştu. $K_c = \dfrac{3^2}{0{,}5} = 18$.

> [!ÖRNEK] Örnek 3
> $K_{çç}$'si $1 \cdot 10^{-10}$ olan AgCl'nin saf sudaki çözünürlüğü kaç mol/L'dir?

> [!ÇÖZÜM]
> $s^2 = 10^{-10} \Rightarrow s = 10^{-5}$ M.

> [!ÖRNEK] Örnek 4
> $K_{çç}$'si $3{,}2 \cdot 10^{-11}$ olan $\ce{CaF2}$'nin çözünürlüğü kaç M'dir?

> [!ÇÖZÜM]
> $4s^3 = 3{,}2 \cdot 10^{-11} \Rightarrow s^3 = 8 \cdot 10^{-12} \Rightarrow s = 2 \cdot 10^{-4}$ M.

> [!ÖRNEK] Örnek 5
> Ekzotermik bir denge tepkimesinde sıcaklık artırılırsa denge ve $K$ nasıl değişir?

> [!ÇÖZÜM]
> Denge endotermik yöne, yani **geri** (girenler) yönüne kayar; $K$ **azalır**.

## Özet

> [!ÖZET]
> - Denge dinamik; $K_c$ ifadesine katı ve sıvılar yazılmaz.
> - $Q < K$ ileri, $Q > K$ geri.
> - Le Chatelier: derişim, basınç, sıcaklık; $K$ yalnız sıcaklıkla değişir.
> - $K_{çç}$: AB için $s^2$, AB₂ için $4s^3$; ortak iyon çözünürlüğü azaltır.
`,
};
