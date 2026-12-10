// TYT Fizik konu anlatımları (2): Elektrik Akımı ve Devreler, Manyetizma, Basınç ve Kaldırma Kuvveti,
// Dalgalar, Optik

export const tytFizik2: Record<string, string> = {
  "tyt-fizik/elektrik-akimi-ve-devreler": String.raw`
Elektrik akımı, yüklerin bir iletken boyunca düzenli hareketidir. Ohm yasası, dirençlerin seri ve paralel bağlanması, elektriksel güç ve enerji, ampermetre-voltmetre kullanımı bu konunun temelidir. TYT'de eşdeğer direnç, devreden geçen akım ve lambaların parlaklığı soruları sık çıkar.

## Temel büyüklükler

> [!FORMÜL]
> - Akım: $I = \dfrac{q}{t}$ (amper, A)
> - Ohm yasası: $V = I \cdot R$ (volt, V; ohm, Ω)
> - Telin direnci: $R = \rho \dfrac{L}{A}$ ($\rho$: özdirenç, $L$: boy, $A$: kesit alanı)

> [!KURAL]
> - Direnç telin boyuyla doğru, kesit alanıyla ters orantılıdır; özdirenç maddeye ve sıcaklığa bağlıdır.
> - Akım yönü, üretecin **+** kutbundan **−** kutbuna doğru (dış devrede) kabul edilir; elektronlar ters yönde hareket eder.

## Dirençlerin bağlanması

> [!FORMÜL]
> | | Seri | Paralel |
> |---|---|---|
> | Eşdeğer direnç | $R_{eş} = R_1 + R_2 + \cdots$ | $\dfrac{1}{R_{eş}} = \dfrac{1}{R_1} + \dfrac{1}{R_2} + \cdots$ |
> | Akım | Her dirençten **aynı** akım geçer | Akım dirençlerle **ters orantılı** paylaşılır |
> | Gerilim | Gerilim dirençlerle **doğru orantılı** paylaşılır | Her direncin uçları arasında **aynı** gerilim |

> [!İPUCU]
> - İki paralel direnç: $R_{eş} = \dfrac{R_1 R_2}{R_1 + R_2}$.
> - $n$ özdeş $R$ direnci paralel: $\dfrac{R}{n}$.
> - Paralel bağlamada eşdeğer direnç, en küçük dirençten bile **küçüktür**.

## Elektriksel güç ve enerji

> [!FORMÜL]
> $$P = V \cdot I = I^2 R = \frac{V^2}{R} \qquad W = P \cdot t$$
> Elektrik faturalarında enerji birimi kilowattsaattir: 1 kWh = 3,6 · 10⁶ J.

> [!KURAL]
> Lambanın **parlaklığı**, harcadığı **güçle** orantılıdır. Seri bağlı özdeş lambalar eşit, paralel bağlı özdeş lambalar da eşit parlar; ancak seri bağlı lambalar, paralel bağlılardan daha sönük yanar.

## Ölçü aletleri ve üreteçler

- **Ampermetre** devreye **seri** bağlanır, iç direnci çok küçüktür.
- **Voltmetre** ölçüm yapılacak elemana **paralel** bağlanır, iç direnci çok büyüktür.
- Üreteçler seri bağlanırsa gerilimler toplanır; özdeş üreteçler paralel bağlanırsa gerilim değişmez ama üreteçler daha uzun süre dayanır.
- **Kısa devre:** Direnç üzerinden geçmeden üretecin uçlarını birleştiren tel; akım dirençsiz yolu seçer, o koldaki dirençten akım geçmez.

> [!DİKKAT]
> - Seri bağlı bir lamba sökülürse devre açılır, diğer lambalar da söner. Paralel bağlıda diğerleri yanmaya devam eder (evlerdeki tesisat paraleldir).
> - Seri devrede büyük direnç **daha çok** güç harcar ($I^2R$); paralel devrede **küçük** direnç daha çok güç harcar ($V^2/R$).

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> 12 V'luk üretece bağlı 4 Ω'luk dirençten geçen akım kaç A'dir?

> [!ÇÖZÜM]
> $I = \dfrac{12}{4} = 3$ A.

> [!ÖRNEK] Örnek 2
> 2 Ω, 3 Ω ve 6 Ω'luk dirençler paralel bağlanıyor. Eşdeğer direnç kaç Ω'dur?

> [!ÇÖZÜM]
> $\dfrac{1}{2} + \dfrac{1}{3} + \dfrac{1}{6} = 1 \Rightarrow R_{eş} = 1$ Ω.

> [!ÖRNEK] Örnek 3
> 4 Ω'luk direnç, birbirine paralel bağlı 6 Ω ve 3 Ω'luk dirençlerle seri bağlanmış ve devre 12 V'luk üretece bağlanmıştır. Ana koldan geçen akım ve 6 Ω'luk dirençten geçen akım nedir?

> [!ÇÖZÜM]
> Paralel kısım $\dfrac{6 \cdot 3}{9} = 2$ Ω, toplam $6$ Ω. Ana kol $I = 2$ A.
> Paralel kısmın gerilimi $2 \cdot 2 = 4$ V; 6 Ω'dan $\dfrac{4}{6} = \dfrac{2}{3}$ A, 3 Ω'dan $\dfrac{4}{3}$ A geçer.

> [!ÖRNEK] Örnek 4
> Bir telin boyu 2 katına çıkarılıp kesit alanı yarıya indirilirse direnci kaç katına çıkar?

> [!ÇÖZÜM]
> $R \propto \dfrac{L}{A}$: $\dfrac{2}{1/2} = 4$ katı.

> [!ÖRNEK] Örnek 5
> 2000 W'lık bir ısıtıcı 3 saat çalışıyor. Harcanan enerji kaç kWh'tir?

> [!ÇÖZÜM]
> $W = 2 \text{ kW} \cdot 3 \text{ h} = 6$ kWh.

## Özet

> [!ÖZET]
> - $V = IR$; $R = \rho L / A$.
> - Seri: dirençler toplanır, akım ortak. Paralel: terslerin toplamı, gerilim ortak.
> - $P = VI = I^2R = V^2/R$; parlaklık güçle orantılı.
> - Ampermetre seri, voltmetre paralel.
`,

  "tyt-fizik/manyetizma": String.raw`
Manyetizma, mıknatısların ve elektrik akımının oluşturduğu manyetik alanları inceler. Mıknatısın kutupları, manyetik alan çizgileri, Dünya'nın manyetik alanı ve akım geçen telin etrafında oluşan manyetik alan (sağ el kuralı) TYT'de nitel (yorum ağırlıklı) sorularla ölçülür.

## Mıknatıslar

> [!KURAL]
> - Her mıknatısın bir **N (kuzey)** ve bir **S (güney)** kutbu vardır; tek kutuplu mıknatıs yoktur. Mıknatıs ikiye bölünürse her parça yine N ve S kutuplu olur.
> - Aynı kutuplar birbirini **iter**, zıt kutuplar **çeker**.
> - Mıknatıslar demir, nikel, kobalt gibi **ferromanyetik** maddeleri çeker.
> - Manyetik etki kutuplarda en büyük, orta bölgede en küçüktür.

## Manyetik alan ve alan çizgileri

> [!TANIM]
> Mıknatısın etkisini gösterdiği bölgeye **manyetik alan** denir. Vektörel bir büyüklüktür; birimi tesla (T).
> - Alan çizgileri mıknatısın **dışında N'den S'ye**, içinde S'den N'ye yönelir; kapalı eğrilerdir.
> - Çizgiler birbirini kesmez; çizgilerin sık olduğu yerde alan şiddetlidir.
> - Pusula iğnesinin N kutbu, bulunduğu yerdeki alan çizgilerinin yönünü gösterir.

## Dünya'nın manyetik alanı

Dünya büyük bir mıknatıs gibi davranır. Coğrafi kuzey kutbunun yakınında Dünya'nın manyetik **S** kutbu bulunur; bu yüzden pusulanın N kutbu kuzeyi gösterir. Coğrafi kutup ile manyetik kutup arasındaki açıya **sapma açısı** denir. Dünya'nın manyetik alanı canlıları Güneş rüzgârlarına karşı korur; kutup ışıkları (aurora) bu etkileşimin sonucudur.

## Akımın manyetik etkisi

> [!KURAL] Sağ el kuralı
> - **Düz tel:** Başparmak akım yönünü gösterecek şekilde tel kavranırsa, kıvrılan dört parmak manyetik alan çizgilerinin yönünü gösterir. Alan çizgileri tel etrafında eş merkezli çemberlerdir.
> - **Akım makarası (bobin):** Dört parmak akım yönünde kıvrılırsa başparmak bobinin **N** kutbunu gösterir.

> [!KURAL]
> - Telin oluşturduğu manyetik alan, akım şiddetiyle **doğru**, telden uzaklıkla **ters** orantılıdır.
> - Bobinin manyetik alanı; akım, sarım sayısı arttıkça ve içine demir çekirdek konulunca artar. Bu düzeneğe **elektromıknatıs** denir (hurdalık vinçleri, zil, röle, MR cihazı).

> [!DİKKAT]
> - Manyetik alan çizgileri mıknatısın dışında N'den S'ye gider; içinde ise S'den N'ye.
> - Akımın yönü değişirse oluşan manyetik alanın yönü de değişir.
> - Bakır, alüminyum, plastik ve cam mıknatıs tarafından (belirgin olarak) çekilmez.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> Bir çubuk mıknatıs ortasından ikiye kesiliyor. Parçaların kutupları hakkında ne söylenebilir?

> [!ÇÖZÜM]
> Her parça yine N ve S kutuplu tam bir mıknatıs olur. Tek kutuplu mıknatıs elde edilemez.

> [!ÖRNEK] Örnek 2
> Bir elektromıknatısın çekme etkisini artırmak için neler yapılabilir?

> [!ÇÖZÜM]
> Akımı artırmak, sarım sayısını artırmak ve bobinin içine demir çekirdek yerleştirmek.

> [!ÖRNEK] Örnek 3
> Pusula iğnesinin N kutbu neden coğrafi kuzeyi gösterir?

> [!ÇÖZÜM]
> Coğrafi kuzey kutbunun yakınında Dünya'nın manyetik S kutbu vardır. Zıt kutuplar çekiştiği için pusulanın N kutbu oraya yönelir.

## Özet

> [!ÖZET]
> - Aynı kutuplar iter, zıt kutuplar çeker; tek kutuplu mıknatıs yoktur.
> - Alan çizgileri dışarıda N'den S'ye, birbirini kesmez.
> - Akım geçen tel manyetik alan oluşturur; yön sağ el kuralıyla bulunur.
> - Elektromıknatısın gücü akım, sarım sayısı ve demir çekirdekle artar.
`,

  "tyt-fizik/basinc-ve-kaldirma-kuvveti": String.raw`
Basınç, birim yüzeye dik olarak etki eden kuvvettir. Katı, sıvı ve gaz basıncı; Pascal ilkesi; açık hava basıncı; kaldırma kuvveti ve yüzme-batma koşulları TYT Fizik'in en çok soru çıkan konularındandır. Sıvı basıncının kabın şekline değil **derinliğe** bağlı olduğunu kavramak birçok sorunun anahtarıdır.

## Katı basıncı

> [!FORMÜL]
> $$P = \frac{F}{A}$$
> Birimi pascal (Pa = N/m²). Aynı ağırlıkta yüzey alanı küçüldükçe basınç artar (bıçağın keskin tarafı, kayak takımı ile karda yürüme).

## Sıvı basıncı

> [!FORMÜL]
> $$P = h \cdot d \cdot g$$
> $h$: sıvı yüzeyinden itibaren derinlik, $d$: sıvının özkütlesi.

> [!KURAL]
> - Sıvı basıncı kabın **şekline ve sıvı miktarına bağlı değildir**; yalnızca derinliğe ve sıvının cinsine bağlıdır.
> - Aynı derinlikteki noktalarda basınç eşittir (bileşik kaplar).
> - Sıvının kabın tabanına uyguladığı **kuvvet** $F = P \cdot A$'dır; kap şekline göre sıvının ağırlığından büyük, küçük ya da eşit olabilir.

## Pascal ilkesi

> [!KURAL]
> Kapalı bir kaptaki sıvıya uygulanan basınç, sıvının her noktasına aynen iletilir.
> $$\frac{F_1}{A_1} = \frac{F_2}{A_2}$$
> Hidrolik fren, kriko ve berber koltuğu bu ilkeyle çalışır.

## Gaz basıncı ve açık hava basıncı

- **Açık hava basıncı:** Atmosferin yeryüzüne uyguladığı basınç. Deniz seviyesinde 0 °C'ta 76 cmHg (1 atm ≈ 10⁵ Pa)'dir. **Torricelli** deneyiyle ölçülür.
- Yükseklik arttıkça açık hava basıncı **azalır**; bu yüzden suyun kaynama noktası düşer.
- **Bernoulli ilkesi:** Akışkanın hızının arttığı yerde basıncı azalır (uçak kanadı, rüzgârlı havada çatının uçması).

## Kaldırma kuvveti

> [!FORMÜL] Arşimet ilkesi
> $$F_k = V_{\text{batan}} \cdot d_{\text{sıvı}} \cdot g$$
> Kaldırma kuvveti, cismin batan kısmının yerini değiştirdiği sıvının ağırlığına eşittir.

> [!KURAL] Yüzme, askıda kalma, batma
> | Durum | Koşul | Kaldırma kuvveti |
> |---|---|---|
> | Yüzme | $d_{\text{cisim}} < d_{\text{sıvı}}$ | $F_k = G$ |
> | Askıda kalma | $d_{\text{cisim}} = d_{\text{sıvı}}$ | $F_k = G$ |
> | Batma | $d_{\text{cisim}} > d_{\text{sıvı}}$ | $F_k < G$ |
> Yüzen cisimde batan hacmin toplam hacme oranı: $\dfrac{V_{\text{batan}}}{V} = \dfrac{d_{\text{cisim}}}{d_{\text{sıvı}}}$

> [!DİKKAT]
> - Sıvı basıncında $h$, **yüzeyden aşağı** ölçülen derinliktir, kabın tabanından yükseklik değil.
> - Kaldırma kuvveti cismin kendi özkütlesine değil, **sıvının** özkütlesine ve **batan hacme** bağlıdır.
> - Gemiler demirden yapılsa da içleri boş olduğundan ortalama özkütleleri sudan küçüktür.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> 600 N ağırlığındaki bir kişi toplam 0,2 m²'lik yüzeye basıyor. Yere uyguladığı basınç kaç Pa'dır?

> [!ÇÖZÜM]
> $P = \dfrac{600}{0{,}2} = 3000$ Pa.

> [!ÖRNEK] Örnek 2
> Bir havuzda 5 m derinlikteki suyun basıncı kaç Pa'dır? ($d_{\text{su}} = 1000$ kg/m³, $g = 10$ m/s²)

> [!ÇÖZÜM]
> $P = 5 \cdot 1000 \cdot 10 = 50\,000$ Pa (açık hava basıncı hariç).

> [!ÖRNEK] Örnek 3
> Bir hidrolik düzenekte küçük pistonun alanı 10 cm², büyük pistonun alanı 200 cm²'dir. Küçük pistona 50 N kuvvet uygulanırsa büyük piston kaç N kaldırabilir?

> [!ÇÖZÜM]
> $\dfrac{50}{10} = \dfrac{F}{200} \Rightarrow F = 1000$ N.

> [!ÖRNEK] Örnek 4
> Hacmi 0,002 m³ olan bir cisim suya tamamen batırılıyor. Kaldırma kuvveti kaç N'dur?

> [!ÇÖZÜM]
> $F_k = 0{,}002 \cdot 1000 \cdot 10 = 20$ N.

> [!ÖRNEK] Örnek 5
> Özkütlesi 600 kg/m³ olan bir tahta su üstünde yüzüyor. Hacminin yüzde kaçı suyun içindedir?

> [!ÇÖZÜM]
> $\dfrac{600}{1000} = 0{,}6 \Rightarrow \%60$'ı batar.

## Özet

> [!ÖZET]
> - Katı: $P = F/A$; sıvı: $P = hdg$, kap şekline bağlı değil.
> - Pascal: $F_1/A_1 = F_2/A_2$.
> - Yükseklik arttıkça açık hava basıncı azalır; akış hızı artınca basınç düşer.
> - $F_k = V_{\text{batan}} d_{\text{sıvı}} g$; yüzende $V_{\text{batan}}/V = d_c/d_s$.
`,

  "tyt-fizik/dalgalar": String.raw`
Dalga, enerjinin madde taşınmadan bir yerden başka bir yere iletilmesidir. Dalga türleri, periyot-frekans-dalga boyu ilişkisi, yay ve su dalgalarında yansıma ve kırılma, ses dalgaları ve deprem dalgaları TYT'de sorulur. Tüm dalga sorularının temel denklemi $v = \lambda \cdot f$'dir.

## Dalga türleri

> [!TANIM]
> - **Mekanik dalga:** Yayılmak için maddesel ortam gerekir (ses, su, yay dalgası).
> - **Elektromanyetik dalga:** Boşlukta da yayılır (ışık, radyo dalgası, X ışını).
> - **Enine dalga:** Ortam tanecikleri yayılma yönüne **dik** titreşir (su yüzeyi, ışık, ip dalgası).
> - **Boyuna dalga:** Tanecikler yayılma yönüne **paralel** titreşir (ses, sarmal yayda sıkışma-genleşme).

## Temel kavramlar

> [!FORMÜL]
> - Periyot ($T$): Bir tam dalganın oluşma süresi (s).
> - Frekans ($f$): 1 saniyedeki dalga sayısı (Hz). $f = \dfrac{1}{T}$
> - Dalga boyu ($\lambda$): Ardışık iki tepe arası uzaklık.
> - Genlik: Denge konumundan en büyük uzaklık; dalganın taşıdığı **enerjiyle** ilgilidir.
> $$v = \lambda \cdot f = \frac{\lambda}{T}$$

> [!KURAL]
> - **Frekans kaynağa** bağlıdır; dalga bir ortamdan diğerine geçerken frekans değişmez.
> - **Hız ortama** bağlıdır.
> - Aynı ortamda frekans artarsa dalga boyu azalır (hız sabit).

## Yay dalgaları

> [!KURAL]
> - Gergin yayda dalga hızı yayın gerginliği arttıkça artar, birim uzunluğunun kütlesi arttıkça azalır.
> - **Sabit uçtan** yansıyan atma **ters** döner; **serbest uçtan** yansıyan atma aynı yönde döner.
> - İnce yaydan kalın yaya geçişte yansıyan atma ters, kalından inceye geçişte düz yansır; iletilen atma her zaman düzdür.

## Su dalgaları

> [!KURAL]
> - Su dalgalarının hızı **derinlikle** artar.
> - Derin ortamdan sığ ortama geçen dalganın hızı ve dalga boyu **azalır**, frekansı değişmez.
> - Dalga sınırı eğik geçerse kırılır; sığ ortamda dalga, normale **yaklaşır**.

## Ses dalgaları

> [!KURAL]
> - Ses boyuna, mekanik bir dalgadır; boşlukta yayılmaz.
> - Sesin hızı genellikle **katılarda > sıvılarda > gazlarda**; havada yaklaşık 340 m/s.
> - **Yükseklik (incelik-kalınlık)** frekansa, **şiddet** genliğe, **tını** kaynağın yapısına bağlıdır.
> - Yansıyan sese **yankı** denir; kulak, aralarında 0,1 s'den fazla zaman olan sesleri ayırt edebilir.
> - **Rezonans:** Bir cismin, kendi doğal frekansında titreştirilince büyük genlikle titreşmesi.

## Deprem dalgaları

Yer kabuğundaki kırılmalarla oluşan mekanik dalgalardır. **P dalgaları** boyunadır ve en hızlısıdır; **S dalgaları** enine dalgalardır ve sıvılardan geçmez; **yüzey dalgaları** en yıkıcı olanlardır.

> [!DİKKAT]
> - Dalgayla madde değil **enerji** taşınır; su üstündeki mantar dalgayla ilerlemez, aşağı yukarı salınır.
> - Frekansı kaynak belirler; ortam değişince frekans değil, hız ve dalga boyu değişir.
> - Yankı sorularında ses gidip geldiği için yol **iki katıdır**.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> Dalga boyu 2 m, frekansı 5 Hz olan dalganın hızı kaç m/s'dir?

> [!ÇÖZÜM]
> $v = 2 \cdot 5 = 10$ m/s.

> [!ÖRNEK] Örnek 2
> Bir kaynak 2 saniyede 10 tam dalga oluşturuyor. Frekansı ve periyodu nedir?

> [!ÇÖZÜM]
> $f = \dfrac{10}{2} = 5$ Hz, $T = \dfrac{1}{5} = 0{,}2$ s.

> [!ÖRNEK] Örnek 3
> Derin bölgeden sığ bölgeye geçen bir su dalgasının hızı, frekansı ve dalga boyu nasıl değişir?

> [!ÇÖZÜM]
> Frekans değişmez; hız azalır; $\lambda = v/f$ olduğundan dalga boyu da azalır.

> [!ÖRNEK] Örnek 4
> Bir kişi sarp bir kayalığa doğru bağırıyor ve yankıyı 2 saniye sonra duyuyor. Kayalık kaç metre uzaktadır? ($v_{\text{ses}} = 340$ m/s)

> [!ÇÖZÜM]
> Ses 2 saniyede $340 \cdot 2 = 680$ m yol alır (gidiş-dönüş). Uzaklık $340$ m.

## Özet

> [!ÖZET]
> - Mekanik dalga ortam ister; elektromanyetik dalga boşlukta yayılır.
> - $v = \lambda f$; frekans kaynağa, hız ortama bağlı.
> - Sabit uçtan yansıma ters, serbest uçtan düz.
> - Su dalgası sığda yavaşlar; ses katıda en hızlı, boşlukta yayılmaz.
`,

  "tyt-fizik/optik": String.raw`
Optik, ışığın yayılmasını ve madde ile etkileşimini inceler. Gölge ve aydınlanma, yansıma ve düzlem ayna, küresel aynalar, kırılma ve tam yansıma, mercekler ve renkler TYT Fizik'te her yıl en az bir soruyla temsil edilir.

## Işığın yayılması ve aydınlanma

> [!KURAL]
> - Işık homojen ortamda **doğrusal** yayılır; boşluktaki hızı $c = 3 \cdot 10^8$ m/s'dir.
> - Noktasal kaynakla **tam gölge**, geniş kaynakla tam gölge ve **yarı gölge** oluşur. Güneş ve Ay tutulmaları bunun sonucudur.
> - **Aydınlanma şiddeti:** $E = \dfrac{I}{d^2}$; kaynaktan uzaklaştıkça uzaklığın karesiyle azalır.

## Yansıma ve düzlem ayna

> [!KURAL] Yansıma yasaları
> - Gelme açısı yansıma açısına eşittir (açılar **normalle** ölçülür).
> - Gelen ışın, normal ve yansıyan ışın aynı düzlemdedir.

> [!KURAL] Düzlem aynada görüntü
> - Görüntü **düz, cisimle aynı boyda, sanal** ve aynaya göre **simetriktir**.
> - Ayna $\alpha$ kadar döndürülürse yansıyan ışın $2\alpha$ döner.
> - Kişi aynaya $v$ hızıyla yaklaşırsa görüntüsüne $2v$ hızıyla yaklaşır.
> - Bir kişinin kendini boydan görmesi için aynanın boyu en az kişinin boyunun **yarısı** olmalıdır.

## Küresel aynalar

> [!FORMÜL]
> $$f = \frac{r}{2} \qquad \frac{1}{f} = \frac{1}{d_c} + \frac{1}{d_g} \qquad \frac{h_g}{h_c} = \frac{d_g}{d_c}$$
> Çukur aynada $f$ pozitif, tümsek aynada negatif alınır; gerçek görüntü uzaklığı pozitif, sanal görüntü negatiftir.

| Ayna | Görüntü | Kullanım |
|---|---|---|
| Çukur, cisim odak dışında | Gerçek, ters | Projektör, güneş ocağı |
| Çukur, cisim odak içinde | Sanal, düz, büyük | Makyaj ve diş hekimi aynası |
| Tümsek | Her zaman sanal, düz, küçük | Dikiz aynası, market güvenlik aynası (geniş görüş alanı) |

## Kırılma

> [!KURAL]
> - Işık bir ortamdan diğerine geçerken hızı değiştiği için yön değiştirir.
> - **Snell yasası:** $n_1 \sin\theta_1 = n_2 \sin\theta_2$.
> - Az yoğundan çok yoğuna geçen ışık normale **yaklaşır**; çok yoğundan az yoğuna geçen normalden **uzaklaşır**.
> - Çok yoğundan az yoğuna geçerken gelme açısı **sınır açısını** aşarsa ışık geçemez, **tam yansıma** yapar (fiber optik kablo, elmasın parlaması, serap).
> - Suya bakan göz, cisimleri olduğundan **yakında** (sığda) görür.

## Mercekler

- **İnce kenarlı (yakınsak):** Paralel ışınları odakta toplar. Hipermetropi tedavisi, büyüteç.
- **Kalın kenarlı (ıraksak):** Paralel ışınları dağıtır. Miyopi tedavisi.

## Renkler

> [!KURAL]
> - Beyaz ışık prizmada renklerine ayrılır: kırmızı en az, mor en çok kırılır.
> - Işığın ana renkleri **kırmızı, yeşil, mavi**: kırmızı + yeşil = sarı; kırmızı + mavi = magenta; yeşil + mavi = cyan; üçü birlikte = beyaz.
> - Cisim yalnızca **yansıttığı** rengi gösterir. Yeşil bir cisim kırmızı ışık altında **siyah** görünür.

> [!DİKKAT]
> - Açılar her zaman **normalle** ölçülür, yüzeyle değil.
> - Düzlem ayna görüntüsü sanaldır, perdeye düşmez.
> - Pigment (boya) renklerinin karışımı ışık renklerinin karışımı gibi değildir.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> Düzlem aynaya gelen ışın normalle $30^\circ$ açı yapıyor. Yansıma açısı ve yansıyan ışınla ayna arasındaki açı nedir?

> [!ÇÖZÜM]
> Yansıma açısı $30^\circ$; ayna ile açı $90 - 30 = 60^\circ$.

> [!ÖRNEK] Örnek 2
> Düzlem ayna $20^\circ$ döndürülürse yansıyan ışın kaç derece döner?

> [!ÇÖZÜM]
> $2 \cdot 20 = 40^\circ$.

> [!ÖRNEK] Örnek 3
> Odak uzaklığı 10 cm olan çukur aynanın önüne 30 cm uzaklıkta bir cisim konuyor. Görüntü nerede oluşur, özellikleri nedir?

> [!ÇÖZÜM]
> $\dfrac{1}{d_g} = \dfrac{1}{10} - \dfrac{1}{30} = \dfrac{2}{30} \Rightarrow d_g = 15$ cm. Pozitif: gerçek, ters; $\dfrac{15}{30} = \dfrac{1}{2}$ oranında küçük.

> [!ÖRNEK] Örnek 4
> Yeşil bir yaprak, yalnızca kırmızı ışıkla aydınlatılan bir odada nasıl görünür?

> [!ÇÖZÜM]
> Yaprak yalnızca yeşili yansıtır; kırmızıyı soğurur. Yansıyan ışık olmadığı için **siyah** görünür.

## Özet

> [!ÖZET]
> - Gelme açısı = yansıma açısı; ayna $\alpha$ dönerse ışın $2\alpha$ döner.
> - Küresel ayna: $\frac{1}{f} = \frac{1}{d_c} + \frac{1}{d_g}$, $f = r/2$.
> - Az yoğundan çok yoğuna normale yaklaşır; sınır açısı aşılırsa tam yansıma.
> - Kırmızı + yeşil = sarı; cisim yansıttığı rengi gösterir.
`,
};
