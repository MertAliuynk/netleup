// AYT Edebiyat konu anlatımları (1): Şiir Bilgisi, Edebi Sanatlar, İslamiyet Öncesi ve Geçiş Dönemi,
// Divan Edebiyatı, Halk Edebiyatı

export const aytEdebiyat1: Record<string, string> = {
  "ayt-edebiyat/siir-bilgisi": String.raw`
Şiir bilgisi; nazım birimi, ölçü, kafiye ve redif, kafiye şemaları, nazım biçimleri ve şiir türlerini kapsar. AYT Edebiyat'ta her yıl bir şiirin ölçüsü, kafiye türü, redifi ya da nazım biçimi sorulur; bu bilgiler dönem sorularının da anahtarıdır.

## Nazım birimi

> [!TANIM]
> - **Dize (mısra):** Şiirin her bir satırı.
> - **Beyit:** İki dizelik nazım birimi; Divan şiirinin temel birimidir.
> - **Dörtlük:** Dört dizelik birim; halk şiirinin temel birimidir.
> - **Bent:** Dörtten fazla dizeden oluşan birim (murabba, muhammes, terkib-i bent).

## Ölçü

> [!KURAL] Hece ölçüsü (parmak hesabı)
> Dizelerdeki hece sayılarının eşitliğine dayanır; Türklerin millî ölçüsüdür.
> - Duraklar dizeyi bölümlere ayırır: 7'li hece **4+3**; 8'li **4+4**; 11'li **6+5** ya da **4+4+3**; 14'lü **7+7**.
> - Halk şiirinde mani 7'li, koşma 11'li, semai 8'lidir.

> [!KURAL] Aruz ölçüsü
> Hecelerin **uzunluk-kısalığına** (açık-kapalı) dayanır; Arap ve Fars edebiyatından geçmiştir. Divan şiirinde kullanılır.
> - Kapalı hece (ünsüzle biten) ve uzun ünlülü hece **uzun**, ünlüyle biten hece **kısa** sayılır.
> - **İmale:** Kısa heceyi uzun okuma. **Zihaf:** Uzun heceyi kısa okuma. **Vasl (ulama):** Ünsüzle biten sözcüğü ünlüyle başlayan sözcüğe bağlama.
> - Kalıplar "fâilâtün, mefâilün, müstefilün" gibi tefilelerle gösterilir.

> [!TANIM] Serbest ölçü
> Belirli bir ölçüye bağlı olmayan şiir. Cumhuriyet döneminde Nazım Hikmet ve Garip şairleriyle yaygınlaştı.

## Kafiye ve redif

> [!KURAL]
> - **Redif:** Dize sonlarında tekrarlanan **görevdeş** ek, sözcük ya da söz öbeği. Redif kafiyeden **sonra** gelir.
> - **Kafiye:** Redif ayrıldıktan sonra kalan, dize sonlarındaki **ses benzerliği**.
>
> | Kafiye türü | Benzerlik | Örnek |
> |---|---|---|
> | Yarım kafiye | Tek ses | "ka**r**" – "ye**r**" (yalnız "r") |
> | Tam kafiye | İki ses | "y**ar**" – "v**ar**" ("ar") |
> | Zengin kafiye | Üç ve daha fazla ses | "d**algın**" – "s**algın**" ("algın") |
> | Tunç kafiye | Bir sözcüğün tamamı, diğer sözcüğün içinde | "**dal**" – "san**dal**" |
> | Cinaslı kafiye | Yazılışı aynı, anlamı farklı sözcükler | "yüz (sayı)" – "yüz (çehre)" |

> [!İPUCU] Kafiye bulma yöntemi
> 1. Dize sonlarındaki ortak ekleri ve sözcükleri (redifi) sağdan sola ayır.
> 2. Kalan kısımdaki ortak sesleri say: 1 ses yarım, 2 ses tam, 3+ ses zengin kafiye.
> Örnek: "yol**larda**" – "kol**larda**": "-larda" redif (ek), "ol" kafiye (iki ses: tam kafiye).

## Kafiye şemaları

| Şema | Düzen | Nerede? |
|---|---|---|
| Düz kafiye | aaaa / aaba | Mani (aaxa) |
| Sarma kafiye | abba | Sone'nin dörtlükleri |
| Çapraz kafiye | abab | Batı etkili şiir |
| Koşma kafiyesi | xaxa / bbba / ccca | Koşma, semai, varsağı |
| Gazel kafiyesi | aa / xa / xa | Gazel, kaside |
| Mesnevi kafiyesi | aa / bb / cc | Mesnevi (her beyit kendi içinde) |

## Nazım biçimleri

| Biçim | Gelenek | Özellik |
|---|---|---|
| Mani | Halk (anonim) | 7'li hece, tek dörtlük, aaxa |
| Koşma | Halk (âşık) | 11'li hece, 3-5 dörtlük, xaxa bbba |
| Semai | Halk (âşık) | 8'li hece |
| Varsağı | Halk (âşık) | 8'li hece; "bre, hey" gibi seslenmeler; Toros Türkmenleri |
| Gazel | Divan | 5-15 beyit; ilk beyit **matla**, son beyit **makta** (şairin mahlası); aşk, şarap, güzellik |
| Kaside | Divan | 33-99 beyit; bölümleri nesib, girizgâh, methiye, fahriye, dua; övgü |
| Mesnevi | Divan | aa bb cc; uzun olay anlatımı; beyit sayısı sınırsız |
| Rubai | Divan | Dört dize, aaxa; özel aruz kalıpları; felsefi-tasavvufi |
| Tuyuğ | Divan | Dört dize, aaxa; Türklere özgü; fâilâtün fâilâtün fâilün |
| Şarkı | Divan | Bentlerle, nakarat dizeli; Nedim'le gelişti |
| Sone | Batı | 14 dize (4+4+3+3) |

## Şiir türleri

- **Lirik:** Coşkun duygular (aşk, ayrılık, özlem).
- **Epik:** Kahramanlık, savaş (destan, koçaklama).
- **Didaktik:** Öğretici, ahlaki (Ziya Paşa, Nabi).
- **Pastoral:** Doğa ve kır hayatı (koşmaların güzellemeleri, eklog).
- **Satirik:** Eleştiri, alay (hiciv, taşlama).
- **Dramatik:** Tiyatroya dönük, manzum oyunlar.

> [!DİKKAT]
> - Redif önce ayrılır, kafiye **sonra** bulunur.
> - Gazelde mahlasın geçtiği son beyte **makta**, en güzel beyte **beytü'l-gazel** (şah beyit) denir.
> - Tuyuğ Türk edebiyatına, rubai İran edebiyatına özgüdür; ikisi de aaxa kafiyelidir.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> "Gönlüm uçar dağlarda / Yüreğim kalır bağlarda" dizelerinde redif ve kafiye nedir?

> [!ÇÖZÜM]
> "-larda" ortak çekim ekleri: **redif**. Kalan "dağ" – "bağ"da "ağ" sesleri ortak: iki ses, **tam kafiye**.

> [!ÖRNEK] Örnek 2
> 11'li hece ölçüsüyle, 4 dörtlükten oluşan ve son dörtlükte âşığın mahlasını söylediği halk şiiri hangi nazım biçimidir?

> [!ÇÖZÜM]
> **Koşma**.

> [!ÖRNEK] Örnek 3
> Her beyti kendi içinde kafiyeli (aa, bb, cc…), uzun bir aşk hikâyesini anlatan Divan şiiri hangi biçimdedir?

> [!ÇÖZÜM]
> **Mesnevi**.

## Özet

> [!ÖZET]
> - Beyit Divan, dörtlük halk şiirinin birimi.
> - Hece: sayı eşitliği (7'li 4+3, 11'li 6+5); aruz: uzunluk-kısalık; imale, zihaf, vasl.
> - Önce redif, sonra kafiye: 1 ses yarım, 2 ses tam, 3+ zengin; tunç ve cinaslı kafiye.
> - Gazel 5-15 beyit, kaside övgü, mesnevi aa-bb, rubai felsefi, tuyuğ Türk'e özgü.
`,

  "ayt-edebiyat/edebi-sanatlar": String.raw`
Edebi sanatlar (söz sanatları), anlatımı güzelleştirmek, etkileyici kılmak ve anlamı derinleştirmek için başvurulan yollardır. AYT'de bir dizedeki sanatı belirleme ya da belirli bir sanatın bulunmadığı seçeneği bulma soruları her yıl çıkar. Aşağıdaki örnek dizeler, sanatı açıkça göstermek amacıyla oluşturulmuştur.

## Benzetmeye dayalı sanatlar

> [!TANIM] Teşbih (benzetme)
> Aralarında ortak bir özellik bulunan iki varlıktan zayıf olanı güçlü olana benzetmektir. Öğeleri:
> - **Benzeyen**, **kendisine benzetilen**, **benzetme yönü**, **benzetme edatı** (gibi, kadar, sanki…).
> - "Kızın yüzü **ay gibi** parlaktı." → benzeyen: yüz, benzetilen: ay, yön: parlaklık, edat: gibi.
> - Yalnız benzeyen ve kendisine benzetilenle yapılan güçlü benzetmeye **teşbih-i beliğ** denir: "Yüzü ay."

> [!TANIM] İstiare (eğretileme)
> Benzetmenin temel iki öğesinden yalnız birinin kullanılmasıdır.
> - **Açık istiare:** Yalnız **kendisine benzetilen** söylenir. "Bahçede bir **ay** dolaşıyor." (güzel bir kız kastedilir)
> - **Kapalı istiare:** Yalnız **benzeyen** söylenir; benzetilenin bir özelliği verilir. "Rüzgâr **hıçkıra hıçkıra** ağladı." (rüzgâr insana benzetilmiş)

> [!TANIM] Teşhis ve intak
> - **Teşhis (kişileştirme):** İnsan dışı varlıklara insana özgü özellikler vermek. "Dağlar **küsmüş** bize."
> - **İntak (konuşturma):** İnsan dışı varlıkları konuşturmak; intakın bulunduğu yerde teşhis de vardır. "Çınar dedi ki: 'Yüz yıldır buradayım.'"

## Anlam ilişkisine dayalı sanatlar

| Sanat | Tanım | Örnek (kurgusal) |
|---|---|---|
| **Mecaz-ı mürsel** (ad aktarması) | Benzetme amacı gütmeden bir sözcüğü başka bir sözcük yerine kullanmak | "Bütün **şehir** sokağa döküldü." (halk) |
| **Kinaye** | Sözü hem gerçek hem mecaz anlamı düşündürecek biçimde kullanmak, ama mecazı kastetmek | "Evin **ocağı söndü**." |
| **Tevriye** | Birden fazla anlamlı bir sözcüğü, yakın anlamını düşündürüp uzak anlamını kastederek kullanmak | "Bu **yüz** ile mi geldin?" (sayı / çehre / utanmazlık) |
| **Tariz** | Söylenenin tersini kastederek iğnelemek | "Ne kadar çalışkansın, kitabı açmadın bile!" |
| **Tezat** | Zıt kavramları bir arada kullanmak | "Gece ile **gündüzü** aynı gözle gördüm." |
| **Tenasüp** | Anlamca ilgili sözcükleri bir arada kullanmak | "**Gül, bülbül, bahar, bahçe**…" |
| **Mübalağa** | Bir durumu olduğundan çok büyük ya da küçük göstermek | "Gözyaşlarım **ırmak oldu**, denizlere aktı." |
| **Hüsn-i talil** | Bir olayın gerçek nedenini bir yana bırakıp güzel, hayalî bir neden göstermek | "Sen gidince **güller utanıp** soldu." |
| **Tecahül-i arif** | Bilinen bir şeyi bilmezden gelmek | "Bu yüz müdür, yoksa sabahın kendisi mi?" |
| **Telmih** | Herkesçe bilinen bir olaya, kişiye ya da hikâyeye gönderme yapmak | "**Ferhat** gibi dağları deldim." |
| **İrsal-i mesel** | Bir düşünceyi atasözü ya da özdeyişle desteklemek | "Sabret gönül; **sabrın sonu selamettir**." |
| **Tekrir** | Etkiyi artırmak için sözcük ya da sözü tekrarlamak | "Yürüdüm **yürüdüm**, yolun sonu gelmedi." |
| **Leff ü neşr** | Önce birkaç sözcük sayıp sonra bunlarla ilgili sözcükleri sırayla ya da karışık sıralamak | "Yüzün ve saçın: **gün** ve **gece**." |
| **İktibas** | Ayet ya da hadisten alıntı yapmak | — |

## Ses ve söyleyişe dayalı sanatlar

- **Cinas:** Yazılışları aynı, anlamları farklı sözcükleri bir arada kullanmak: "Bu **yaz** da geçti, gel bir mektup **yaz**."
- **Aliterasyon:** Ünsüz tekrarı ile ahenk: "**S**essiz **s**ular **s**ızdı **s**abaha."
- **Asonans:** Ünlü tekrarı ile ahenk.
- **İstifham:** Soruyu cevap beklemeden, duyguyu güçlendirmek için sormak.
- **Nida:** Seslenme ve coşkuyla anlatım: "Ey vatan!"
- **Rücu:** Söylenenden vazgeçip daha güçlüsünü söylemek: "Yüzün güle benzer; yok yok, gül bile ondan utanır."

> [!İPUCU] Benzetme sorularında sıra
> 1. Benzetme edatı var mı ve iki öğe de mi söyleniyor? → **teşbih**.
> 2. Yalnız benzetilen mi söyleniyor? → **açık istiare**.
> 3. Yalnız benzeyen var, benzetilenin özelliği mi veriliyor? → **kapalı istiare** (genellikle teşhisle birlikte).

> [!DİKKAT]
> - Her kişileştirme (teşhis) aynı zamanda **kapalı istiaredir**.
> - Mecaz-ı mürselde benzetme yoktur; istiarede benzetme vardır.
> - Hüsn-i talilde doğal bir olaya **güzel bir neden** uydurulur; mübalağada ise durum abartılır.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> "Rüzgâr sokak sokak ağlıyordu." dizesinde hangi sanatlar vardır?

> [!ÇÖZÜM]
> Rüzgâra insana özgü "ağlama" verilmiş: **teşhis**; rüzgâr insana benzetilmiş, yalnız benzeyen söylenmiş: **kapalı istiare**.

> [!ÖRNEK] Örnek 2
> "Yağmur, senin gidişine dayanamayan göğün gözyaşlarıdır." cümlesindeki sanat nedir?

> [!ÇÖZÜM]
> Yağmurun gerçek nedeni bir yana bırakılıp hayalî bir neden gösterilmiş: **hüsn-i talil** (ayrıca gök kişileştirilmiştir).

> [!ÖRNEK] Örnek 3
> "Bütün sınıf bu habere sevindi." cümlesinde hangi sanat vardır?

> [!ÇÖZÜM]
> "Sınıf" ile sınıftaki öğrenciler kastedilmiştir; benzetme yoktur: **mecaz-ı mürsel**.

## Özet

> [!ÖZET]
> - Teşbih: benzeyen + benzetilen (+ yön, edat); teşbih-i beliğ iki öğeli.
> - Açık istiare yalnız benzetilen, kapalı istiare yalnız benzeyen; teşhis = kapalı istiare.
> - Mecaz-ı mürsel benzetmesiz aktarma; kinaye, tevriye, tariz çok anlamlılığa dayanır.
> - Tezat, tenasüp, mübalağa, hüsn-i talil, tecahül-i arif, telmih, irsal-i mesel, cinas.
`,

  "ayt-edebiyat/islamiyet-oncesi-ve-gecis-donemi": String.raw`
İslamiyet öncesi Türk edebiyatı sözlü ve yazılı olmak üzere iki koldan gelişti; Türklerin İslamiyet'i kabulüyle birlikte 11-13. yüzyıllarda eski gelenek ile İslami kültürün kaynaştığı **geçiş dönemi** eserleri ortaya çıktı. AYT'de dönemin türleri, destanları ve eser-yazar eşleştirmeleri sorulur.

## Sözlü edebiyat

> [!KURAL]
> Ürünler dinî ve toplumsal törenlerde (**sığır**: sürek avları; **şölen**: ölüm sonrası ya da kutlama yemekleri; **yuğ**: cenaze törenleri) ortaya çıktı.
> - Ürünleri söyleyenler: **ozan, kam, baksı, şaman** (hem din adamı hem sanatçı).
> - Hece ölçüsü, dörtlük nazım birimi ve genellikle **yarım kafiye** kullanıldı; ürünler **anonimdir**.

| Tür | Özellik |
|---|---|
| **Koşuk** | Sığır ve şölenlerde söylenen; doğa, aşk, kahramanlık konulu lirik şiir (halk şiirindeki koşmanın karşılığı) |
| **Sagu** | Yuğ törenlerinde ölen kişinin ardından söylenen ağıt (Alp Er Tunga Sagusu) |
| **Destan** | Bir milletin hayatında iz bırakan olayları anlatan uzun, olağanüstü öğeli manzum anlatı |
| **Sav** | Atasözü karşılığı; öğüt ve yargı bildiren kısa söz |

## Türk destanları

| Destan | Ait olduğu topluluk / konusu |
|---|---|
| Alp Er Tunga | Sakalar (İskitler); kahramanın ölümü |
| Şu | Sakalar; Büyük İskender'le savaş |
| Oğuz Kağan | Asya Hunları; Oğuz Kağan'ın doğuşu ve fetihleri |
| Bozkurt | Göktürkler; Türklerin dişi bir kurttan türeyişi |
| Ergenekon | Göktürkler; Ergenekon'dan demirci önderliğinde çıkış |
| Türeyiş | Uygurlar |
| Göç | Uygurlar; Uygurların göçü |
İslamiyet sonrası destanlar: **Satuk Buğra Han**, **Manas** (Kırgız), **Cengiz Han**, **Battal Gazi**, **Danişmend Gazi**.

## Yazılı edebiyat

> [!KURAL]
> - **Göktürk (Orhun) Yazıtları (8. yüzyıl):** Türk adının geçtiği ilk Türk yazılı belgeleri. **Tonyukuk** (yaklaşık 720-725, vezir Tonyukuk adına), **Kül Tigin** (732) ve **Bilge Kağan** (735) yazıtları. Kül Tigin ve Bilge Kağan yazıtlarını **Yollug Tigin** yazmıştır. Söylev (hitabet) türünün ilk örnekleri sayılır. Danimarkalı **Thomsen** 1893'te okudu.
> - **Uygur metinleri:** Maniheizm ve Budizm etkisinde, çoğunlukla dinî içerikli metinler (Altun Yaruk, Sekiz Yükmek).

## Geçiş dönemi eserleri (11-13. yüzyıl)

| Eser | Yazar | Özellik |
|---|---|---|
| **Kutadgu Bilig** (1069-1070) | Yusuf Has Hacip | İlk Türk-İslam eseri sayılır; **mesnevi** biçiminde, **aruzla**; mutluluk veren bilgi; siyasetname. Dört sembolik kişi: **Kün Togdı** (hükümdar - adalet), **Ay Toldı** (vezir - talih/devlet), **Ögdülmiş** (vezirin oğlu - akıl), **Odgurmuş** (zahit - akıbet) |
| **Divanü Lügati't-Türk** (1072-1074) | Kaşgarlı Mahmud | Türkçenin Arapçadan aşağı kalmadığını göstermek için **Arapça** yazılmış Türkçe sözlük; içinde sagu, koşuk, sav örnekleri ve ilk Türk dünya haritası |
| **Atabetü'l-Hakayık** | Edip Ahmet Yükneki | Didaktik, ahlaki; dörtlükler ve beyitler, aruz |
| **Divan-ı Hikmet** | Ahmet Yesevi | Tasavvufi **hikmetler**; hece ölçüsü, dörtlük; halk diliyle; tasavvufi halk şiirinin öncüsü |
| **Dede Korkut Hikâyeleri** | Anonim | 12 hikâye; Oğuzların yaşayışı; destan ile halk hikâyesi arasında **geçiş** ürünü; nazım-nesir karışık |

> [!DİKKAT]
> - Kutadgu Bilig **aruzla** yazılmış ilk büyük Türk-İslam eseri; Divan-ı Hikmet **heceyle**.
> - Divanü Lügati't-Türk Türkçe değil, **Arapça** yazılmıştır.
> - Sagu ağıt, koşuk lirik şiir, sav atasözüdür.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> "Dört sembolik kişi aracılığıyla devlet yönetimini anlatan, aruzla yazılmış mesnevi" hangi eserdir?

> [!ÇÖZÜM]
> **Kutadgu Bilig** (Yusuf Has Hacip).

> [!ÖRNEK] Örnek 2
> Yuğ törenlerinde söylenen şiirlerin halk edebiyatındaki karşılığı nedir?

> [!ÇÖZÜM]
> Sagu; halk edebiyatındaki karşılığı **ağıttır**.

> [!ÖRNEK] Örnek 3
> Dede Korkut Hikâyeleri neden geçiş dönemi eseri sayılır?

> [!ÇÖZÜM]
> Eski Türk destan geleneğinin izlerini (Oğuz yaşayışı, kahramanlık, olağanüstülük) taşırken İslami unsurlar da içerir; destandan halk hikâyesine geçişi temsil eder.

## Özet

> [!ÖZET]
> - Sözlü: sığır, şölen, yuğ; ozan-kam-baksı; koşuk, sagu, destan, sav; hece ve yarım kafiye.
> - Destanlar: Alp Er Tunga, Şu (Saka), Oğuz Kağan (Hun), Bozkurt-Ergenekon (Göktürk), Türeyiş-Göç (Uygur).
> - Orhun Yazıtları: Tonyukuk, Kül Tigin, Bilge Kağan.
> - Geçiş: Kutadgu Bilig, Divanü Lügati't-Türk, Atabetü'l-Hakayık, Divan-ı Hikmet, Dede Korkut.
`,

  "ayt-edebiyat/divan-edebiyati": String.raw`
Divan edebiyatı, 13. yüzyıldan 19. yüzyılın ortalarına kadar saray çevresinde ve medrese eğitimi almış aydınlar arasında gelişen, Arap ve Fars edebiyatlarının etkisindeki yazılı edebiyattır. Genel özellikleri, nazım biçimleri, nesir türleri ve yüzyıllara göre önemli şairler AYT'de her yıl sorulur.

## Genel özellikler

> [!KURAL]
> - **Aruz ölçüsü** kullanıldı; nazım birimi **beyittir**.
> - Dil Arapça ve Farsça sözcük ve tamlamalarla yüklü, ağırdır.
> - Nazım biçimleri kalıplaşmıştır (gazel, kaside, mesnevi, rubai…).
> - **Mazmun** adı verilen kalıplaşmış benzetmeler kullanıldı (sevgilinin boyu servi, yanağı gül, dudağı kadeh).
> - Konular aşk, şarap, tasavvuf, doğadır; gerçekçilik yerine **soyut ve idealize** edilmiş bir dünya anlatılır.
> - Şiirde **parça güzelliği** önemlidir; beyitler genellikle kendi içinde anlam bütünlüğü taşır.
> - Sanat sanat içindir; söz sanatlarına ağırlık verilir.
> - Şairlerin şiirlerini topladıkları kitaba **divan** denir.

## Nesir türleri

| Tür | İçerik |
|---|---|
| Tezkire | Şairlerin hayatı ve şiirlerinden örnekler (biyografi); ilki Anadolu'da **Sehi Bey**'in *Heşt Behişt*'i |
| Siyasetname | Devlet yönetimine dair öğütler |
| Seyahatname | Gezi yazısı; **Evliya Çelebi**, *Seyahatname* |
| Sefaretname | Elçilerin gittikleri ülkeleri anlattığı eserler; **Yirmisekiz Mehmet Çelebi**'nin Fransa sefaretnamesi |
| Münşeat | Mektup örnekleri |
| Surname | Düğün ve şenlikleri anlatan eserler |
| Tarih | Vakanüvislik; Naima Tarihi |
Nesir **süslü** (sanatlı), **orta** ve **sade** olmak üzere üç üslupla yazıldı.

## Yüzyıllara göre önemli temsilciler

| Yüzyıl | Şair / yazar | Öne çıkan özellik ve eser |
|---|---|---|
| 13. | **Hoca Dehhani** | Anadolu'da bilinen ilk Divan şairi (Türkiye Selçukluları) |
| 14. | Kadı Burhaneddin, **Nesimi** (Hurufilik), Ahmedi (*İskendername*) | Divan şiirinin kuruluşu |
| 15. | **Şeyhi** (*Harname*: hiciv), Ahmet Paşa, **Necati** (atasözü kullanımı, mahallîlik), **Süleyman Çelebi** (*Vesiletü'n-Necat*: Mevlid), **Ali Şir Nevai** (Çağatayca; *Muhakemetü'l-Lügateyn*: Türkçenin Farsçadan üstünlüğü) | Gelişme dönemi |
| 16. | **Fuzuli** (*Leyla ile Mecnun*, *Su Kasidesi*, *Şikâyetname*; aşk ve ıstırap, lirizm), **Baki** ("sultanü'ş-şuara", Kanuni Mersiyesi), Hayali | Divan şiirinin **altın çağı** |
| 17. | **Nef'i** (kasidede usta; *Siham-ı Kaza*: hiciv), **Nabi** (hikemî/didaktik şiir, *Hayriyye*), Şeyhülislam Yahya, **Naili** (Sebk-i Hindi), **Kâtip Çelebi** (*Keşfü'z-Zünun*, *Cihannüma*), **Evliya Çelebi** (*Seyahatname*) | Hikemî şiir ve Sebk-i Hindi |
| 18. | **Nedim** (Lale Devri; mahallîleşme, **şarkı** biçimi, İstanbul hayatı), **Şeyh Galip** (*Hüsn ü Aşk*; son büyük Divan şairi; Sebk-i Hindi) | Mahallîleşme akımı |

> [!TANIM] Akımlar
> - **Sebk-i Hindi (Hint üslubu):** Kapalı anlatım, ince hayaller, girift anlam; Naili, Şeyh Galip.
> - **Mahallîleşme:** Yerli söyleyiş, gündelik hayat, İstanbul Türkçesi; Nedim, Enderunlu Fazıl.
> - **Hikemî tarz:** Öğüt ve hayat felsefesi; Nabi.

> [!DİKKAT]
> - "Su Kasidesi" Fuzuli'nin, "Kanuni Mersiyesi" Baki'nin, "Hüsn ü Aşk" Şeyh Galip'in eseridir; sık karıştırılır.
> - Nedim'in şarkıları ve mahallî söyleyişi, Divan şiirinde yerlileşmenin en güçlü örneğidir.
> - Ali Şir Nevai Anadolu sahasında değil, **Çağatay** sahasında yazmıştır.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> "Lale Devri'nin eğlenceli hayatını mahallî bir söyleyişle anlatan, şarkı nazım biçimini geliştiren şair" kimdir?

> [!ÇÖZÜM]
> **Nedim**.

> [!ÖRNEK] Örnek 2
> Divan şiirinde sevgilinin boyunun servi, yanağının gül olarak anılması hangi kavramla açıklanır?

> [!ÇÖZÜM]
> **Mazmun** (kalıplaşmış benzetme).

> [!ÖRNEK] Örnek 3
> Şairlerin hayatlarını ve şiirlerinden örnekleri veren eserlere ne denir? Anadolu'daki ilk örneği hangisidir?

> [!ÇÖZÜM]
> **Tezkire**; ilk örnek Sehi Bey'in *Heşt Behişt*'i.

## Özet

> [!ÖZET]
> - Aruz, beyit, ağır dil, mazmun, soyut güzellik, parça güzelliği.
> - Nesir: tezkire, siyasetname, seyahatname, sefaretname, münşeat, surname.
> - 15. yy Şeyhi, Necati, Süleyman Çelebi; 16. yy Fuzuli, Baki; 17. yy Nef'i, Nabi, Naili; 18. yy Nedim, Şeyh Galip.
> - Sebk-i Hindi kapalılık, mahallîleşme yerlilik, hikemî öğüt.
`,

  "ayt-edebiyat/halk-edebiyati": String.raw`
Halk edebiyatı, halkın duygu ve düşüncelerini sade bir dille, hece ölçüsüyle dile getiren edebiyattır. **Anonim halk edebiyatı**, **âşık edebiyatı** ve **dinî-tasavvufi halk edebiyatı** olmak üzere üç kolda incelenir. Nazım biçimleri ve temsilciler AYT'de düzenli olarak sorulur.

## Genel özellikler

> [!KURAL]
> - **Hece ölçüsü** ve **dörtlük** nazım birimi kullanılır; çoğunlukla **yarım kafiye** ve redif tercih edilir.
> - Dil sade ve halkın konuştuğu Türkçedir.
> - Konular aşk, doğa, ayrılık, gurbet, kahramanlık, ölümdür.
> - Ürünler sözlü olarak yayılır; âşıklar şiirlerini **saz** eşliğinde söyler.

## Anonim halk edebiyatı

| Tür | Özellik |
|---|---|
| **Mani** | 7'li hece, tek dörtlük, aaxa; ilk iki dize çoğunlukla doldurma, asıl anlam son iki dizededir |
| **Türkü** | Ezgiyle söylenen; bent ve bağlama (nakarat) bölümleri vardır |
| **Ağıt** | Ölüm ve acıların ardından söylenen |
| **Ninni**, **bilmece**, **tekerleme** | Çocuk edebiyatı ürünleri |
| **Masal** | Olağanüstü olaylar, belirsiz yer-zaman, tekerlemeyle başlar |
| **Efsane** | İnanılan olağanüstü olayları anlatır |
| **Halk hikâyesi** | Nazım-nesir karışık; aşk (Kerem ile Aslı, Arzu ile Kamber) ve kahramanlık (Köroğlu) konulu |
| **Fıkra** | Kısa, güldürürken düşündüren anlatı (Nasreddin Hoca, Bektaşi, İncili Çavuş) |
| **Halk tiyatrosu** | Karagöz (gölge oyunu), ortaoyunu, meddah, köy seyirlik oyunları |

## Âşık edebiyatı

> [!KURAL]
> - Şiirler bilinen âşıklar tarafından söylenir; âşık son dörtlükte **mahlasını** söyler.
> - **Usta-çırak** ilişkisiyle yetişilir; "**badeli âşık**" inancı vardır (rüyada bade içerek âşık olmak).
> - Saz eşliğinde, sözlü yaratılır; **atışma** (karşılıklı doğaçlama) geleneği vardır.

| Nazım biçimi | Özellik |
|---|---|
| **Koşma** | 11'li hece (6+5 ya da 4+4+3), 3-5 dörtlük. Türleri: **güzelleme** (aşk ve doğa), **koçaklama** (yiğitlik), **taşlama** (eleştiri), **ağıt** |
| **Semai** | 8'li hece (4+4), özel ezgiyle söylenir |
| **Varsağı** | 8'li hece; "bre, hey, behey" gibi seslenmelerle; Toroslarda Türkmenler arasında |
| **Destan** | 11'li ya da 8'li hece; savaş, afet, ilginç olaylar; dörtlük sayısı sınırsız |

## Dinî-tasavvufi halk edebiyatı

> [!KURAL]
> Tasavvuf düşüncesini halka sade bir dille anlatır. Türleri: **ilahi** (Allah sevgisi), **nefes** (Alevi-Bektaşi şairlerin şiirleri), **deme**, **nutuk** (tarikat bilgilerinin öğretilmesi), **devriye** (varlığın Allah'tan gelip yine O'na dönüşü), **şathiye** (alaycı görünüp derin anlam taşıyan).

## Önemli temsilciler

| Şair | Yüzyıl | Özellik |
|---|---|---|
| **Yunus Emre** | 13-14 | Tasavvufi halk şiirinin en büyük ismi; sevgi ve insan; *Divan*, *Risaletü'n-Nushiyye* |
| Hacı Bayram Veli, Kaygusuz Abdal, Eşrefoğlu Rumi | 14-15 | Tasavvufi şiir |
| **Pir Sultan Abdal** | 16 | Alevi-Bektaşi nefesleri, toplumsal başkaldırı |
| **Köroğlu** | 16 | Koçaklama |
| **Karacaoğlan** | 17 | Doğa ve aşk; güzelleme; sade, içten dil; âşık edebiyatının en önemli ismi |
| **Kayıkçı Kul Mustafa** | 17 | "Genç Osman" destanı |
| **Gevheri** | 17 | Divan şiiri etkisi; aruzla da şiir yazdı |
| **Âşık Ömer** | 17-18 | Divan etkisi |
| **Dadaloğlu** | 19 | Avşar Türkmenlerinin iskânına karşı koçaklamalar |
| **Erzurumlu Emrah**, **Bayburtlu Zihni** | 19 | Divan etkili âşıklar |
| **Âşık Veysel** | 20 | Âşık geleneğinin Cumhuriyet dönemindeki temsilcisi |

> [!DİKKAT]
> - Koşma 11'li, semai ve varsağı 8'li, mani 7'li hecedir.
> - Koçaklama yiğitlik, güzelleme aşk-doğa, taşlama eleştiri temalıdır.
> - Nefes Alevi-Bektaşi geleneğine, ilahi genel tasavvufi geleneğe aittir.

## Çözümlü örnekler

> [!ÖRNEK] Örnek 1
> "8'li hece ölçüsüyle söylenen, 'bre, hey' gibi seslenmeler içeren, Toroslarda yaygın âşık şiiri" hangisidir?

> [!ÇÖZÜM]
> **Varsağı**.

> [!ÖRNEK] Örnek 2
> Doğa ve aşk temalı güzellemeleriyle tanınan 17. yüzyıl âşığı kimdir?

> [!ÇÖZÜM]
> **Karacaoğlan**.

> [!ÖRNEK] Örnek 3
> Anonim halk şiiri ile âşık şiirini birbirinden ayıran temel özellik nedir?

> [!ÇÖZÜM]
> Anonim ürünlerin söyleyeni bilinmez ve mahlas yoktur; âşık şiirinde söyleyen bellidir ve son dörtlükte mahlas kullanılır.

## Özet

> [!ÖZET]
> - Hece, dörtlük, yarım kafiye, sade dil, saz.
> - Anonim: mani, türkü, ağıt, masal, halk hikâyesi, fıkra, Karagöz-ortaoyunu.
> - Âşık: koşma (güzelleme, koçaklama, taşlama, ağıt), semai, varsağı, destan; mahlas, usta-çırak.
> - Tasavvufi: ilahi, nefes, nutuk, devriye, şathiye; Yunus Emre, Pir Sultan Abdal.
> - Karacaoğlan, Köroğlu, Dadaloğlu, Âşık Veysel.
`,
};
