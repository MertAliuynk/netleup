// TYT Biyoloji konu anlatımları (2): Mitoz ve Eşeysiz Üreme, Mayoz ve Eşeyli Üreme, Kalıtım,
// Ekosistem Ekolojisi

export const tytBiyoloji2: Record<string, string> = {
  "tyt-biyoloji/mitoz-ve-eseysiz-ureme": String.raw`
Mitoz, bir hücreden kalıtsal olarak kendisiyle aynı iki hücrenin oluştuğu bölünmedir. Çok hücrelilerde büyüme ve onarımı, tek hücrelilerde ise üremeyi sağlar. Hücre döngüsü, mitozun evreleri, sitokinez farkları ve eşeysiz üreme çeşitleri TYT'de sık sorulur.

## Hücre döngüsü

> [!TANIM]
> **İnterfaz** (bölünmeye hazırlık) ve **M evresi** (mitoz + sitokinez) olmak üzere iki ana bölümden oluşur.
> - **G1:** Hücre büyür, organel ve protein sentezi yapılır.
> - **S:** **DNA eşlenir** (kendini kopyalar); kromozomlar iki kromatitli olur.
> - **G2:** Bölünme için gerekli enerji ve proteinler hazırlanır; hayvan hücresinde sentrozom eşlenir.
> Hücre döngüsünün en uzun evresi interfazdır.

## Mitozun evreleri

| Evre | Olaylar |
|---|---|
| Profaz | Kromatin iplikler kısalıp kalınlaşarak kromozomları oluşturur; çekirdek zarı ve çekirdekçik kaybolur; iğ iplikleri oluşur. |
| Metafaz | Kromozomlar hücrenin ortasında (ekvator düzlemi) dizilir. Kromozomların sayılması ve incelenmesi için **en uygun** evredir. |
| Anafaz | **Kardeş kromatitler** birbirinden ayrılarak zıt kutuplara çekilir. |
| Telofaz | Kromozomlar kutuplarda incelir; çekirdek zarı ve çekirdekçik yeniden oluşur. |

## Sitokinez (sitoplazma bölünmesi)

- **Hayvan hücresi:** Hücre zarının ortadan içe doğru **boğumlanmasıyla**.
- **Bitki hücresi:** Hücre duvarı olduğu için ortada **ara lamel (hücre plağı)** oluşmasıyla. Bitki hücrelerinde iğ iplikleri sentrozom olmadan oluşur.

> [!KURAL] Mitozun sonuçları
> - $2n$ kromozomlu bir hücreden, kromozom sayısı ve genetik yapısı **aynı** iki $2n$ hücre oluşur.
> - Çok hücrelilerde büyüme, gelişme, yara onarımı; tek hücrelilerde **üreme**.
> - Mitozda genetik çeşitlilik oluşmaz (mutasyon olmazsa).
> - Kontrolsüz mitoz bölünmeleri **kanser**e yol açar.

## Eşeysiz üreme

Tek bir atadan, mitozla, genetik olarak kendisinin aynısı bireyler oluşur. Hızlıdır ama çeşitlilik sağlamaz; değişen çevre koşullarına uyum yeteneği düşüktür.

| Tür | Örnek |
|---|---|
| Bölünerek üreme | Bakteri, amip, öglena |
| Tomurcuklanma | Bira mayası, hidra |
| Sporla üreme | Mantarlar (küf), eğrelti otları |
| Rejenerasyon (yenilenme) | Planarya, deniz yıldızı (kopan parçadan yeni birey) |
| Vejetatif üreme | Çelik (söğüt, gül), aşı, yumru (patates), soğan, sürünücü gövde (çilek) |
| Partenogenez | Döllenmemiş yumurtadan birey gelişmesi (bal arısında erkek arılar) |

> [!DİKKAT]
> - Kertenkelenin kopan kuyruğunu yenilemesi **yenilenme (onarım)** dır, üreme değildir; çünkü yeni birey oluşmaz.
> - Bakteriler mitozla değil **bölünerek** (ikiye bölünme) çoğalır; prokaryotlarda mitoz yoktur.
> - Partenogenezle oluşan erkek arılar haploittir ($n$).

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> Kromozom sayısı $2n = 46$ olan bir insan deri hücresi mitozla bölünürse oluşan hücrelerin kromozom sayısı kaç olur?

> [!ÇÖZÜM]
> Mitozda kromozom sayısı korunur: her hücrede 46.

> [!ÖRNEK] Örnek 2
> Kromozomların sayılması için mitozun hangi evresi en uygundur? Kardeş kromatitler hangi evrede ayrılır?

> [!ÇÖZÜM]
> Metafaz (kromozomlar en kısa ve kalın, ekvatorda dizili). Kardeş kromatitler anafazda ayrılır.

> [!ÖRNEK] Örnek 3
> Bitki ve hayvan hücrelerinin mitoz bölünmesinde farklılık gösteren iki olay yazınız.

> [!ÇÖZÜM]
> Sitokinez: hayvanda boğumlanma, bitkide ara lamel. İğ iplikleri: hayvanda sentrozomdan, bitkide sentrozom olmadan oluşur.

## Özet

> [!ÖZET]
> - Döngü: G1 → S (DNA eşlenmesi) → G2 → mitoz → sitokinez.
> - Profaz, metafaz (sayım için en uygun), anafaz (kromatitler ayrılır), telofaz.
> - $2n$ → iki $2n$, genetik olarak aynı.
> - Eşeysiz üreme: bölünme, tomurcuklanma, spor, rejenerasyon, vejetatif, partenogenez.
`,

  "tyt-biyoloji/mayoz-ve-eseyli-ureme": String.raw`
Mayoz, eşeyli üreyen canlılarda üreme ana hücrelerinden kromozom sayısı yarıya inmiş **gametlerin** oluştuğu bölünmedir. Mayoz ve döllenme sayesinde türün kromozom sayısı nesiller boyunca sabit kalır ve genetik çeşitlilik ortaya çıkar. Mitoz-mayoz karşılaştırması TYT'nin klasik sorusudur.

## Mayozun genel özellikleri

> [!TANIM]
> - **Diploit ($2n$):** Her kromozomdan iki tane (homolog çift) bulunan hücre.
> - **Haploit ($n$):** Her kromozomdan bir tane bulunan hücre (gamet).
> - Mayozda bir $2n$ hücreden **dört $n$** hücre oluşur. Bunun için bir kez DNA eşlenir, art arda iki bölünme (Mayoz I ve Mayoz II) gerçekleşir.

## Mayoz I

> [!KURAL]
> - **Profaz I:** Homolog kromozomlar yan yana gelir (**sinaps**), dört kromatitli **tetrat** yapıları oluşur. Homolog kromozomların kardeş olmayan kromatitleri arasında parça değişimi (**krossing over**) olur.
> - **Metafaz I:** Homolog çiftler (tetratlar) ekvatorda dizilir.
> - **Anafaz I:** **Homolog kromozomlar** birbirinden ayrılır (kardeş kromatitler ayrılmaz). Kromozom sayısı burada yarıya iner.
> - **Telofaz I:** İki $n$ kromozomlu hücre oluşur.

## Mayoz II

Mitoza benzer. Mayoz II'den önce DNA eşlenmesi **olmaz**. Anafaz II'de **kardeş kromatitler** ayrılır. Sonuçta dört $n$ hücre oluşur.

## Genetik çeşitliliğin kaynakları

> [!KURAL]
> 1. **Krossing over** (Profaz I): Yeni gen kombinasyonları.
> 2. **Homolog kromozomların bağımsız dağılımı** (Metafaz I - Anafaz I): $n$ çift kromozomdan $2^n$ farklı gamet (krossing over olmadan).
> 3. **Döllenme:** Rastgele iki gametin birleşmesi.

## Mitoz ve mayoz karşılaştırması

| Özellik | Mitoz | Mayoz |
|---|---|---|
| Oluşan hücre sayısı | 2 | 4 |
| Kromozom sayısı | Korunur ($2n \to 2n$) | Yarıya iner ($2n \to n$) |
| Genetik yapı | Aynı | Farklı |
| Bölünme sayısı | 1 | 2 |
| Sinaps, tetrat, krossing over | Yok | Var |
| Nerede görülür? | Vücut hücreleri, tek hücreliler | Üreme ana hücreleri (eşey organları) |
| Amacı | Büyüme, onarım, eşeysiz üreme | Gamet oluşumu, çeşitlilik |

## Gamet oluşumu ve döllenme

- **Spermatogenez:** 1 üreme ana hücresinden 4 sperm.
- **Oogenez:** 1 üreme ana hücresinden 1 yumurta ve 3 kutup hücresi (sitoplazma eşit bölünmez; yumurta besin depolar).
- **Döllenme:** $n$ sperm + $n$ yumurta → $2n$ zigot. Zigot mitozla bölünerek embriyoyu oluşturur.
- Döllenme vücut içinde (iç döllenme: sürüngen, kuş, memeli) ya da dışında (dış döllenme: balık, kurbağa) olabilir.

> [!DİKKAT]
> - Kromozom sayısı **Anafaz I**'de yarıya iner; Mayoz II'de kromozom sayısı değişmez, kromatit sayısı yarıya iner.
> - Haploit canlılar (ör. erkek arı) gamet oluştururken mayoz değil **mitoz** geçirir.
> - Krossing over homolog kromozomlar arasında olur, kardeş kromatitler arasında değil.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> $2n = 8$ kromozomlu bir hücre mayoz geçirirse oluşan hücrelerin kromozom sayısı kaç olur? Krossing over olmazsa kaç çeşit gamet oluşabilir?

> [!ÇÖZÜM]
> $n = 4$. Bağımsız dağılımla $2^4 = 16$ çeşit gamet.

> [!ÖRNEK] Örnek 2
> Mayozun hangi evresinde homolog kromozomlar, hangi evresinde kardeş kromatitler ayrılır?

> [!ÇÖZÜM]
> Homologlar Anafaz I'de, kardeş kromatitler Anafaz II'de ayrılır.

> [!ÖRNEK] Örnek 3
> 10 üreme ana hücresinden kaç sperm, kaç yumurta oluşur?

> [!ÇÖZÜM]
> Spermatogenezde $10 \cdot 4 = 40$ sperm; oogenezde 10 yumurta (ve 30 kutup hücresi).

## Özet

> [!ÖZET]
> - Mayoz: $2n$ → dört $n$; bir DNA eşlenmesi, iki bölünme.
> - Profaz I: sinaps, tetrat, krossing over. Anafaz I: homologlar ayrılır.
> - Çeşitlilik: krossing over, bağımsız dağılım ($2^n$), döllenme.
> - 1 hücreden 4 sperm, 1 yumurta + 3 kutup hücresi.
`,

  "tyt-biyoloji/kalitim": String.raw`
Kalıtım, özelliklerin anne-babadan yavrulara aktarılmasıdır. Mendel'in bezelyelerle yaptığı deneylerle başlayan genetik bilimi; baskın-çekinik kalıtım, eksik ve eş baskınlık, kan grupları, eşeye bağlı kalıtım ve soy ağaçlarını içerir. TYT'de olasılık hesabı gerektiren çaprazlama soruları her yıl çıkar.

## Temel kavramlar

> [!TANIM]
> - **Gen:** Bir özelliği belirleyen DNA parçası. **Alel:** Bir genin farklı biçimleri (A ve a).
> - **Baskın alel (A):** Etkisini her durumda gösterir. **Çekinik alel (a):** Yalnızca homozigot (aa) durumda etkisini gösterir.
> - **Homozigot (saf döl):** AA ya da aa. **Heterozigot (melez):** Aa.
> - **Genotip:** Kalıtsal yapı (Aa). **Fenotip:** Dışa yansıyan özellik (genotip + çevre).

## Monohibrit çaprazlama

> [!KURAL]
> $\text{Aa} \times \text{Aa}$ çaprazlamasında:
> - Genotip oranı: **1 AA : 2 Aa : 1 aa**
> - Fenotip oranı: **3 baskın : 1 çekinik**

| | A | a |
|---|---|---|
| **A** | AA | Aa |
| **a** | Aa | aa |

> [!İPUCU] Test çaprazlaması
> Baskın fenotipli bir bireyin genotipini (AA mı Aa mı) anlamak için **çekinik homozigot (aa)** ile çaprazlanır. Yavruların hepsi baskın fenotipliyse birey AA, yarısı çekinikse Aa'dır.

## Gamet çeşidi ve dihibrit çaprazlama

> [!FORMÜL]
> - Bir bireyin oluşturabileceği gamet çeşidi: $2^n$ ($n$: heterozigot gen çifti sayısı, genler bağımsızsa). AaBbCC → $2^2 = 4$ çeşit.
> - $\text{AaBb} \times \text{AaBb}$ → fenotip oranı **9 : 3 : 3 : 1**.
> - Olasılık hesabında her gen ayrı çaprazlanır, sonuçlar **çarpılır**.

## Eksik baskınlık ve eş baskınlık

- **Eksik baskınlık:** İki alel de tam baskın değildir; heterozigotta ara fenotip görülür. Aslanağzı çiçeğinde kırmızı (KK) × beyaz (BB) → pembe (KB). KB × KB → 1 kırmızı : 2 pembe : 1 beyaz (fenotip oranı genotip oranına eşittir).
- **Eş baskınlık:** İki alel de etkisini birlikte gösterir: AB kan grubu.

## Kan grupları (çok alellilik)

> [!KURAL]
> ABO kan grubunu $I^A$, $I^B$ ve $i$ alelleri belirler. $I^A$ ve $I^B$ eş baskın, ikisi de $i$'ye baskındır.
>
> | Fenotip | Genotip |
> |---|---|
> | A | $I^A I^A$ veya $I^A i$ |
> | B | $I^B I^B$ veya $I^B i$ |
> | AB | $I^A I^B$ |
> | 0 | $ii$ |
>
> Rh faktöründe Rh⁺ (R) baskın, Rh⁻ (r) çekiniktir.

## Eşeye bağlı kalıtım

> [!KURAL]
> - İnsanda dişi XX, erkek XY'dir. Cinsiyeti babadan gelen gamet belirler.
> - **X'e bağlı çekinik** özellikler (renk körlüğü, hemofili): Erkeklerde tek X olduğundan tek çekinik alel yeterlidir; bu yüzden erkeklerde **daha sık** görülür. Kadın ancak $X^a X^a$ ise hastadır; $X^A X^a$ kadın **taşıyıcıdır**.
> - Erkek, X kromozomunu **annesinden** alır ve **kızlarına** verir. X'e bağlı özellik babadan oğula geçmez.
> - **Y'ye bağlı** özellikler yalnızca erkeklerde görülür ve babadan oğula geçer (ör. kulak kıllılığı).

## Mutasyon ve modifikasyon

- **Mutasyon:** DNA'da kalıcı değişiklik; üreme hücrelerinde olursa yavrulara aktarılır.
- **Modifikasyon:** Çevre etkisiyle fenotipte oluşan, kalıtsal **olmayan** değişiklik (güneşte bronzlaşma, Himalaya tavşanının soğukta kararan tüyleri).

> [!DİKKAT]
> - Soy ağacında **iki sağlıklı ebeveynden hasta çocuk** doğuyorsa özellik çekiniktir.
> - Olasılık sorularında önce ebeveynlerin genotiplerini kesinleştir; "fenotipi baskın" demek AA olduğu anlamına gelmez.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> Aa × Aa çaprazlamasında çekinik fenotipli yavru olma olasılığı nedir?

> [!ÇÖZÜM]
> $\dfrac{1}{4}$ (aa).

> [!ÖRNEK] Örnek 2
> AaBbCc genotipli bir birey kaç çeşit gamet oluşturur? AaBb × aabb çaprazlamasında fenotip oranı nedir?

> [!ÇÖZÜM]
> $2^3 = 8$ çeşit. AaBb × aabb test çaprazlamasıdır: 4 fenotip, oran **1 : 1 : 1 : 1**.

> [!ÖRNEK] Örnek 3
> $I^A i$ genotipli anne ile $I^B i$ genotipli babanın çocuklarında hangi kan grupları görülebilir?

> [!ÇÖZÜM]
> $I^A I^B$ (AB), $I^A i$ (A), $I^B i$ (B), $ii$ (0): her biri $\dfrac{1}{4}$ olasılıkla. Dört kan grubu da görülebilir.

> [!ÖRNEK] Örnek 4
> Taşıyıcı bir kadın ($X^R X^r$) ile renk körü olmayan bir erkeğin ($X^R Y$) oğullarının renk körü olma olasılığı nedir?

> [!ÇÖZÜM]
> Oğullar X'i anneden alır: $\dfrac{1}{2}$ olasılıkla $X^r Y$ (renk körü). Kızların hiçbiri renk körü değildir (yarısı taşıyıcı).

## Özet

> [!ÖZET]
> - Aa × Aa → 1:2:1 genotip, 3:1 fenotip; gamet çeşidi $2^n$.
> - Eksik baskınlıkta ara fenotip (pembe), eş baskınlıkta AB kan grubu.
> - X'e bağlı çekinik özellik erkekte sık, babadan oğula geçmez.
> - Modifikasyon kalıtsal değildir.
`,

  "tyt-biyoloji/ekosistem-ekolojisi": String.raw`
Ekoloji, canlıların birbirleriyle ve çevreleriyle ilişkilerini inceler. Ekosistemin bileşenleri, besin zinciri ve enerji akışı, madde döngüleri, türler arası ilişkiler ve güncel çevre sorunları TYT Biyoloji'de her yıl yer alır. Enerji piramidi ve biyolojik birikim kavramları sıkça sorulur.

## Ekosistemin bileşenleri

> [!TANIM]
> - **Abiyotik (cansız) faktörler:** Işık, sıcaklık, su, toprak, mineraller, pH.
> - **Biyotik (canlı) faktörler:** Üreticiler, tüketiciler, ayrıştırıcılar.
> - **Popülasyon:** Belirli bir alanda yaşayan aynı türden bireyler. **Komünite:** Aynı alandaki farklı popülasyonlar. **Ekosistem:** Komünite + cansız çevre. **Biyosfer:** Dünya'daki tüm ekosistemler.
> - **Habitat:** Canlının yaşadığı yer. **Ekolojik niş:** Canlının ekosistemdeki görevi, "mesleği".

## Biyotik bileşenler

| Grup | Özellik | Örnek |
|---|---|---|
| Üreticiler (ototroflar) | Besinini fotosentez ya da kemosentezle üretir | Bitkiler, algler, siyanobakteriler, kemosentetik bakteriler |
| Tüketiciler (heterotroflar) | Hazır besin tüketir | Otçullar (1. tüketici), etçiller, hepçiller |
| Ayrıştırıcılar | Ölü organizmaları parçalayarak mineralleri toprağa geri kazandırır | Saprofit bakteriler ve mantarlar |

## Besin zinciri ve enerji akışı

> [!KURAL]
> - Enerjinin kaynağı **Güneş**'tir. Enerji üreticilerden tüketicilere **tek yönlü** akar; döngü yapmaz.
> - Her beslenme basamağında enerjinin büyük kısmı solunumla ısı olarak kaybolur; bir üst basamağa yaklaşık **%10'u** aktarılır.
> - Bu yüzden basamak sayısı sınırlıdır ve **enerji piramidinde** en altta üreticiler bulunur.
> - Besin zincirlerinin birbirine bağlanmasıyla **besin ağı** oluşur; besin ağı karmaşık olan ekosistem daha kararlıdır.

> [!KURAL] Biyolojik birikim
> Doğada parçalanamayan maddeler (DDT gibi tarım ilaçları, cıva, kurşun) besin zincirinde basamaktan basamağa **birikerek artar**. En yüksek derişim zincirin **en üst** basamağındaki tüketicilerde görülür.

## Madde döngüleri

> [!KURAL] Karbon döngüsü
> Fotosentezle atmosferdeki $\ce{CO2}$ organik maddeye dönüşür; solunum, ayrıştırma ve fosil yakıtların yanmasıyla tekrar atmosfere verilir.

> [!KURAL] Azot döngüsü
> - Atmosferdeki $\ce{N2}$'yi canlıların çoğu doğrudan kullanamaz.
> - **Azot bağlayıcı bakteriler** (baklagillerin kök nodüllerindeki *Rhizobium* gibi) ve şimşekler $\ce{N2}$'yi bağlar.
> - **Ayrıştırıcılar** ölü organizmalardaki azotlu maddeleri amonyağa çevirir; **nitrifikasyon bakterileri** amonyağı nitrata dönüştürür. Bitkiler azotu en çok nitrat olarak alır.
> - **Denitrifikasyon bakterileri** nitratı yeniden $\ce{N2}$ olarak atmosfere verir.

Su döngüsünde buharlaşma, terleme, yoğuşma ve yağış; canlılar suyu solunum ve terlemeyle döngüye katar.

## Türler arası ilişkiler

| İlişki | Taraflar | Örnek |
|---|---|---|
| Mutualizm | + / + (iki taraf da yararlanır, zorunlu) | Baklagil – *Rhizobium*, liken (alg + mantar) |
| Kommensalizm | + / 0 | Köpek balığı – vantuzlu balık |
| Parazitlik | + / − | Bit, tenya, pire |
| Av-avcı | + / − | Tilki – tavşan |
| Rekabet | − / − | Aynı besini paylaşan türler |

## Çevre sorunları

> [!DİKKAT]
> - **Küresel ısınma:** Fosil yakıtlar ve ormansızlaşmayla artan sera gazları ($\ce{CO2}$, $\ce{CH4}$) sera etkisini güçlendirir.
> - **Ozon tabakasının incelmesi:** CFC gazları; zararlı UV ışınlarının artmasına neden olur.
> - **Asit yağmurları:** Kükürt ve azot oksitlerinin su buharıyla birleşmesi; ormanlara, göllere ve tarihi eserlere zarar verir.
> - **Biyoçeşitlilik kaybı:** Habitat tahribatı, aşırı avlanma, istilacı türler.
> - Sera etkisi doğal ve yaşam için gereklidir; sorun, onun **aşırı** artmasıdır.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> Üreticilerin 10 000 kJ enerji tuttuğu bir besin zincirinde ikincil tüketicilere yaklaşık ne kadar enerji ulaşır?

> [!ÇÖZÜM]
> Birincil tüketici ~1000 kJ, ikincil tüketici ~100 kJ.

> [!ÖRNEK] Örnek 2
> "Ot → çekirge → kurbağa → yılan → kartal" zincirinde DDT birikimi en fazla hangi canlıda görülür?

> [!ÇÖZÜM]
> En üst basamaktaki **kartalda**.

> [!ÖRNEK] Örnek 3
> Atmosferdeki azotu doğrudan kullanabilen canlılar hangileridir? Baklagiller ile bu canlılar arasındaki ilişki nedir?

> [!ÇÖZÜM]
> Azot bağlayıcı bakteriler. Baklagil bakteriye besin ve barınak, bakteri bitkiye azot sağlar: **mutualizm**.

## Özet

> [!ÖZET]
> - Üretici → tüketici → ayrıştırıcı; enerji tek yönlü, her basamakta ~%10 aktarılır.
> - Biyolojik birikim en üst tüketicide en fazla.
> - Azot: bağlayıcı bakteriler, ayrıştırıcılar, nitrifikasyon, denitrifikasyon.
> - Mutualizm (+/+), kommensalizm (+/0), parazitlik (+/−).
`,
};
