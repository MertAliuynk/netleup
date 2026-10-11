// Elle yazılmış başlangıç soruları. Hem API anahtarı olmadan siteyi denemek için
// hem de yapay zekâya "bu tarzda soru yaz" örneği olarak kullanılıyor.
// Şıklar seed sırasında karıştırılır; burada doğru cevabın yeri önemli değil.

type Letter = "A" | "B" | "C" | "D" | "E";

export type SeedQuestion = {
  topic: string; // "<ders-slug>/<konu-slug>"
  difficulty: 1 | 2 | 3;
  outcome: string;
  stem: string;
  options: [string, string, string, string, string];
  correct: Letter;
  solution: string;
  notes?: Partial<Record<Letter, string>>;
};

const r = String.raw;

export const seedQuestions: SeedQuestion[] = [
  // ---------------- Temel Kavramlar ----------------
  {
    topic: "tyt-matematik/temel-kavramlar",
    difficulty: 1,
    outcome: "Rakamlarla ilgili en büyük / en küçük değer soruları",
    stem: r`$a$, $b$ ve $c$ birbirinden farklı rakamlardır. Buna göre $a + b + c$ toplamının alabileceği en büyük değer kaçtır?`,
    options: ["21", "23", "24", "25", "27"],
    correct: "C",
    solution: r`Toplamın en büyük olması için en büyük üç farklı rakamı seçeriz: $9 + 8 + 7 = 24$.`,
    notes: {
      E: "Rakamların farklı olması gerektiğini atlayıp 9'u üç kez kullanmış olabilirsin.",
      D: "Bir rakamı iki kez kullanmış olabilirsin ($9 + 8 + 8$). Rakamlar birbirinden farklı olmalı.",
    },
  },
  {
    topic: "tyt-matematik/temel-kavramlar",
    difficulty: 1,
    outcome: "Ardışık sayılar ve toplamları",
    stem: r`Ardışık üç tek sayının toplamı 81'dir. Bu sayıların en büyüğü kaçtır?`,
    options: ["25", "27", "29", "31", "33"],
    correct: "C",
    solution: r`Ortanca sayı $81 / 3 = 27$. Ardışık tek sayılar 2'şer arttığı için sayılar 25, 27, 29'dur. En büyüğü 29.`,
    notes: {
      B: "Ortanca sayıyı buldun ama en büyüğünü sormuştu.",
      A: "En küçük sayıyı buldun; soru en büyüğünü soruyordu.",
      D: "Ardışık tek sayılar 2'şer artar; ortanca sayının üzerine 4 eklemiş olabilirsin.",
    },
  },
  {
    topic: "tyt-matematik/temel-kavramlar",
    difficulty: 2,
    outcome: "Sayı kümeleri (doğal, tam, rasyonel, reel)",
    stem: r`$x$ ve $y$ pozitif tam sayılar olmak üzere $3x + 5y = 47$ olduğuna göre $x$'in alabileceği en büyük değer kaçtır?`,
    options: ["12", "13", "14", "15", "16"],
    correct: "C",
    solution: r`$x$'in en büyük olması için $y$ en küçük olmalı. $y = 1$ için $3x = 42$, $x = 14$. Bu değer tam sayı olduğu için en büyük $x$ 14'tür.`,
    notes: {
      B: "$y$'yi en küçük seçmeyip başka bir değer denemiş olabilirsin. $x$'in en büyük olması için $y$ en küçük olmalı.",
    },
  },
  {
    topic: "tyt-matematik/temel-kavramlar",
    difficulty: 1,
    outcome: "Asal sayılar ve aralarında asallık",
    stem: r`İki basamaklı en büyük asal sayı ile iki basamaklı en küçük asal sayının farkı kaçtır?`,
    options: ["84", "86", "87", "88", "89"],
    correct: "B",
    solution: r`İki basamaklı en büyük asal sayı 97, en küçük asal sayı 11'dir. $97 - 11 = 86$.`,
    notes: {
      C: "10'u asal saymış olabilirsin. 10 = 2 · 5 olduğu için asal değil.",
      D: "99'u asal saymış olabilirsin. 99 = 9 · 11.",
    },
  },
  {
    topic: "tyt-matematik/temel-kavramlar",
    difficulty: 2,
    outcome: "Pozitif ve negatif sayılarla işaret incelemesi",
    stem: r`$-3 < x < 4$ olduğuna göre $x$ tam sayısının alabileceği değerlerin toplamı kaçtır?`,
    options: ["0", "3", "4", "6", "10"],
    correct: "B",
    solution: r`$x \in \{-2, -1, 0, 1, 2, 3\}$. Toplam: $(-2) + (-1) + 0 + 1 + 2 + 3 = 3$.`,
    notes: {
      C: "Aralığın uç noktalarını (−3 ve 4) dahil etmişsin. Eşitsizlik kesin olduğu için dahil değiller.",
      A: "−3'ü dahil etmiş olabilirsin. $-3 < x$ olduğu için −3 aralıkta değil.",
      D: "Sadece pozitif değerleri toplamışsın; negatifler de tam sayıdır.",
    },
  },

  // ---------------- Bölme ve Bölünebilme ----------------
  {
    topic: "tyt-matematik/bolme-ve-bolunebilme",
    difficulty: 2,
    outcome: "2, 3, 4, 5, 8, 9, 10, 11 ile bölünebilme kuralları",
    stem: r`Dört basamaklı $5a2b$ sayısı 5 ve 9 ile tam bölünebildiğine göre $a$'nın alabileceği değerlerin toplamı kaçtır?`,
    options: ["2", "6", "8", "9", "11"],
    correct: "C",
    solution: r`5 ile bölünme için $b = 0$ veya $b = 5$.

- $b = 0$: rakamlar toplamı $7 + a$ 9'un katı olmalı, $a = 2$.
- $b = 5$: rakamlar toplamı $12 + a$ 9'un katı olmalı, $a = 6$.

Toplam: $2 + 6 = 8$.`,
    notes: {
      A: "Sadece $b = 0$ durumunu incelemişsin; $b = 5$ de mümkün.",
      B: "Sadece $b = 5$ durumunu incelemişsin; $b = 0$ da mümkün.",
    },
  },
  {
    topic: "tyt-matematik/bolme-ve-bolunebilme",
    difficulty: 1,
    outcome: "Kalan bulma ve kalanlar aritmetiği",
    stem: r`Bir doğal sayı 6 ile bölündüğünde kalan 4'tür. Bu sayının 3 katının 6 ile bölümünden kalan kaçtır?`,
    options: ["0", "1", "2", "3", "4"],
    correct: "A",
    solution: r`Sayı $6k + 4$ ise 3 katı $18k + 12$'dir. $18k$ ve $12$ 6'ya tam bölündüğü için kalan $0$'dır.`,
    notes: {
      E: "Kalanı 3 ile çarpmayı unutup aynen yazmış olabilirsin.",
    },
  },
  {
    topic: "tyt-matematik/bolme-ve-bolunebilme",
    difficulty: 2,
    outcome: "Ardışık bölme işlemleri",
    stem: r`$A$, $B$ ve $C$ pozitif tam sayılardır. $A$ sayısı 7 ile bölündüğünde bölüm $B$, kalan 5; $B$ sayısı 4 ile bölündüğünde bölüm $C$, kalan 3'tür.

Buna göre $A$ sayısının 28 ile bölümünden kalan kaçtır?`,
    options: ["5", "21", "24", "26", "27"],
    correct: "D",
    solution: r`$A = 7B + 5$ ve $B = 4C + 3$. Yerine yazarsak:
$$A = 7(4C + 3) + 5 = 28C + 26$$
Kalan 26'dır ($26 < 28$).`,
    notes: {
      B: "$7 \\cdot 3 = 21$'i buldun ama ilk bölmedeki kalan 5'i eklemeyi unuttun.",
      A: "Sadece ilk bölmenin kalanını yazmışsın; iki bölmeyi birleştirmen gerekiyordu.",
    },
  },
  {
    topic: "tyt-matematik/bolme-ve-bolunebilme",
    difficulty: 2,
    outcome: "Kalan bulma ve kalanlar aritmetiği",
    stem: r`$x$ bir doğal sayı olmak üzere $3x + 2$ sayısı 7 ile tam bölünebiliyorsa $x$'in alabileceği en küçük değer kaçtır?`,
    options: ["1", "2", "3", "4", "5"],
    correct: "D",
    solution: r`Değerleri sırayla deneyelim: $x = 0 \Rightarrow 2$, $x = 1 \Rightarrow 5$, $x = 2 \Rightarrow 8$, $x = 3 \Rightarrow 11$, $x = 4 \Rightarrow 14$. 14, 7'ye tam bölünür. En küçük $x = 4$.`,
  },
  {
    topic: "tyt-matematik/bolme-ve-bolunebilme",
    difficulty: 3,
    outcome: "Belirli bir aralıktaki katları sayma",
    stem: r`1'den 100'e kadar olan doğal sayılardan kaç tanesi 4 ile tam bölünür ancak 6 ile tam bölünmez?`,
    options: ["8", "16", "17", "25", "33"],
    correct: "C",
    solution: r`4'ün katları: $\lfloor 100/4 \rfloor = 25$.
Hem 4 hem 6 ile bölünenler, EKOK(4, 6) = 12'nin katlarıdır: $\lfloor 100/12 \rfloor = 8$.
Cevap: $25 - 8 = 17$.`,
    notes: {
      D: "6 ile bölünmeme koşulunu uygulamadan sadece 4'ün katlarını saymışsın.",
      A: "Çıkarman gereken 12'nin katlarını cevap olarak yazmışsın.",
      B: "Ortak katları 4 · 6 = 24'ün katları sanmış olabilirsin; doğrusu EKOK(4, 6) = 12.",
    },
  },

  // ---------------- Üslü Sayılar ----------------
  {
    topic: "tyt-matematik/uslu-sayilar",
    difficulty: 1,
    outcome: "Üslü denklemler",
    stem: r`$2^{x+3} = 64$ olduğuna göre $x$ kaçtır?`,
    options: ["2", "3", "4", "5", "6"],
    correct: "B",
    solution: r`$64 = 2^6$ olduğundan $x + 3 = 6$, yani $x = 3$.`,
    notes: { E: "$x + 3$ yerine üssü doğrudan $x$ olarak almışsın." },
  },
  {
    topic: "tyt-matematik/uslu-sayilar",
    difficulty: 1,
    outcome: "Üssün üssü ve tabanı eşitleme",
    stem: r`$\dfrac{3^{5} \cdot 9^{2}}{27^{2}}$ işleminin sonucu kaçtır?`,
    options: ["3", "9", "27", "81", "243"],
    correct: "C",
    solution: r`Tabanları 3'e çevirelim: $9^2 = 3^4$, $27^2 = 3^6$.
$$\frac{3^5 \cdot 3^4}{3^6} = 3^{5 + 4 - 6} = 3^3 = 27$$`,
    notes: {
      E: "$27^2$'yi $3^4$ sanmış olabilirsin. $27 = 3^3$ olduğundan $27^2 = 3^6$.",
    },
  },
  {
    topic: "tyt-matematik/uslu-sayilar",
    difficulty: 2,
    outcome: "Üslü ifadelerde işaret (negatif tabanın tek/çift kuvveti)",
    stem: r`$(-2)^4 - 2^4 + (-1)^7$ işleminin sonucu kaçtır?`,
    options: ["−33", "−17", "−1", "1", "31"],
    correct: "C",
    solution: r`$(-2)^4 = 16$ (çift kuvvet), $2^4 = 16$, $(-1)^7 = -1$ (tek kuvvet).
$$16 - 16 + (-1) = -1$$`,
    notes: {
      A: "$(-2)^4$'ü negatif almışsın. Negatif sayının çift kuvveti pozitiftir.",
      D: "$(-1)^7$'yi pozitif almışsın. Negatif sayının tek kuvveti negatiftir.",
      E: "$2^4$'ün önündeki eksi işaretini gözden kaçırmış olabilirsin.",
    },
  },
  {
    topic: "tyt-matematik/uslu-sayilar",
    difficulty: 2,
    outcome: "Üssün üssü ve tabanı eşitleme",
    stem: r`$5^x = a$ olduğuna göre $25^{x+1}$ ifadesinin $a$ türünden eşiti aşağıdakilerden hangisidir?`,
    options: [r`$a^2$`, r`$5a^2$`, r`$25a$`, r`$25a^2$`, r`$125a^2$`],
    correct: "D",
    solution: r`$25^{x+1} = 25^x \cdot 25 = (5^2)^x \cdot 25 = (5^x)^2 \cdot 25 = 25a^2$.`,
    notes: {
      A: "$+1$ üssünden gelen 25 çarpanını unutmuşsun.",
      C: "$25^x$'i $a$ sanmışsın; $25^x = (5^x)^2 = a^2$ olmalı.",
    },
  },
  {
    topic: "tyt-matematik/uslu-sayilar",
    difficulty: 2,
    outcome: "Ortak paranteze alarak toplama",
    stem: r`$2^{10} + 2^{10} + 2^{10} + 2^{10}$ toplamı aşağıdakilerden hangisine eşittir?`,
    options: [r`$2^{11}$`, r`$2^{12}$`, r`$2^{14}$`, r`$2^{40}$`, r`$8^{10}$`],
    correct: "B",
    solution: r`Dört tane aynı terim var: $4 \cdot 2^{10} = 2^2 \cdot 2^{10} = 2^{12}$.`,
    notes: {
      D: "Toplamada üsleri toplamışsın. Üsler sadece çarpmada toplanır.",
      A: "İki terimi toplamış gibi davranmışsın ($2 \\cdot 2^{10}$); dört terim var.",
    },
  },

  // ---------------- Köklü Sayılar ----------------
  {
    topic: "tyt-matematik/koklu-sayilar",
    difficulty: 1,
    outcome: "Köklü ifadelerde toplama ve çıkarma",
    stem: r`$\sqrt{50} + \sqrt{18} - \sqrt{8}$ işleminin sonucu kaçtır?`,
    options: [r`$4\sqrt{2}$`, r`$6\sqrt{2}$`, r`$8\sqrt{2}$`, r`$10\sqrt{2}$`, r`$\sqrt{60}$`],
    correct: "B",
    solution: r`$\sqrt{50} = 5\sqrt{2}$, $\sqrt{18} = 3\sqrt{2}$, $\sqrt{8} = 2\sqrt{2}$.
$$5\sqrt{2} + 3\sqrt{2} - 2\sqrt{2} = 6\sqrt{2}$$`,
    notes: {
      E: "Kök içlerini doğrudan toplayıp çıkarmışsın. $\\sqrt{a} + \\sqrt{b} \\neq \\sqrt{a + b}$.",
      D: "$\\sqrt{8}$'i çıkarmak yerine eklemiş olabilirsin.",
    },
  },
  {
    topic: "tyt-matematik/koklu-sayilar",
    difficulty: 1,
    outcome: "Ondalık sayıların karekökü",
    stem: r`$\sqrt{0{,}09} + \sqrt{0{,}16}$ işleminin sonucu kaçtır?`,
    options: ["0,07", "0,5", "0,7", "5", "7"],
    correct: "C",
    solution: r`$\sqrt{0{,}09} = 0{,}3$ ve $\sqrt{0{,}16} = 0{,}4$. Toplam $0{,}7$.`,
    notes: {
      B: "Önce sayıları toplayıp sonra kök almışsın: $\\sqrt{0{,}25} = 0{,}5$. Kökler ayrı ayrı alınmalı.",
      A: "Kökleri $0{,}03$ ve $0{,}04$ almışsın. $0{,}3^2 = 0{,}09$ olduğu için doğrusu $0{,}3$ ve $0{,}4$.",
    },
  },
  {
    topic: "tyt-matematik/koklu-sayilar",
    difficulty: 1,
    outcome: "Paydayı rasyonel yapma",
    stem: r`$\dfrac{6}{\sqrt{3}}$ ifadesinin eşiti aşağıdakilerden hangisidir?`,
    options: [r`$\sqrt{3}$`, r`$2\sqrt{3}$`, r`$3\sqrt{3}$`, r`$6\sqrt{3}$`, "2"],
    correct: "B",
    solution: r`Pay ve paydayı $\sqrt{3}$ ile çarpalım: $\dfrac{6\sqrt{3}}{3} = 2\sqrt{3}$.`,
    notes: {
      D: "Payı $\\sqrt{3}$ ile çarpıp paydayı sadeleştirmeyi unutmuşsun.",
      E: "$6$'yı $\\sqrt{3}$ yerine $3$'e bölmüşsün.",
    },
  },
  {
    topic: "tyt-matematik/koklu-sayilar",
    difficulty: 2,
    outcome: "İç içe kökler",
    stem: r`$\sqrt{7 + \sqrt{x}} = 3$ olduğuna göre $x$ kaçtır?`,
    options: ["2", "4", "9", "16", "81"],
    correct: "B",
    solution: r`Her iki tarafın karesini alalım: $7 + \sqrt{x} = 9 \Rightarrow \sqrt{x} = 2 \Rightarrow x = 4$.`,
    notes: {
      A: "$\\sqrt{x} = 2$'yi buldun ama $x$'i bulmak için bir kez daha kare alman gerekiyordu.",
      E: "Kökün dışındaki 7'yi hesaba katmadan $\\sqrt{x} = 9$ almış olabilirsin.",
    },
  },
  {
    topic: "tyt-matematik/koklu-sayilar",
    difficulty: 3,
    outcome: "Köklü sayılarda sıralama",
    stem: r`$a = \sqrt{3}$, $b = \sqrt[3]{4}$, $c = \sqrt[6]{30}$ olduğuna göre aşağıdaki sıralamalardan hangisi doğrudur?`,
    options: [r`$a < b < c$`, r`$b < a < c$`, r`$b < c < a$`, r`$c < a < b$`, r`$a < c < b$`],
    correct: "B",
    solution: r`Kök derecelerinin EKOK'u 6. Her sayının 6. kuvvetini alalım:
$a^6 = 3^3 = 27$, $b^6 = 4^2 = 16$, $c^6 = 30$.
$16 < 27 < 30$ olduğundan $b < a < c$.`,
    notes: {
      A: "Kök içindeki sayılara (3, 4, 30) bakarak sıralamışsın; önce dereceleri eşitlemelisin.",
    },
  },

  // ---------------- Yaş Problemleri ----------------
  {
    topic: "tyt-matematik/yas-problemleri",
    difficulty: 2,
    outcome: "Kat ilişkisi kurulan yaş problemleri",
    stem: r`Bir annenin yaşı kızının yaşının 4 katıdır. 6 yıl sonra annenin yaşı, kızının yaşının 2,5 katı olacaktır.

Buna göre kızın bugünkü yaşı kaçtır?`,
    options: ["4", "5", "6", "8", "9"],
    correct: "C",
    solution: r`Kız $x$, anne $4x$ yaşında olsun. 6 yıl sonra:
$$4x + 6 = 2{,}5(x + 6) \Rightarrow 4x + 6 = 2{,}5x + 15 \Rightarrow 1{,}5x = 9 \Rightarrow x = 6$$`,
  },
  {
    topic: "tyt-matematik/yas-problemleri",
    difficulty: 1,
    outcome: "Yaş farkının zamanla değişmemesi",
    stem: r`Ali 15, babası 43 yaşındadır. Kaç yıl sonra babasının yaşı Ali'nin yaşının 2 katı olur?`,
    options: ["11", "12", "13", "14", "28"],
    correct: "C",
    solution: r`$43 + t = 2(15 + t) \Rightarrow 43 + t = 30 + 2t \Rightarrow t = 13$.

Kontrol: 13 yıl sonra Ali 28, babası 56 yaşında olur.`,
    notes: {
      E: "Yaş farkını (28) buldun. Bu, o anda Ali'nin olacağı yaş; geçen süre değil.",
    },
  },
  {
    topic: "tyt-matematik/yas-problemleri",
    difficulty: 1,
    outcome: "Yaşlar toplamının zamanla değişimi (kişi sayısı x yıl)",
    stem: r`Üç kardeşin bugünkü yaşları toplamı 36'dır. Bu kardeşlerin 4 yıl önceki yaşları toplamı kaçtır?`,
    options: ["24", "28", "30", "32", "34"],
    correct: "A",
    solution: r`4 yıl önce her kardeş 4 yaş küçüktü. Toplam $3 \cdot 4 = 12$ azalır: $36 - 12 = 24$.`,
    notes: {
      D: "Toplamdan sadece 4 çıkarmışsın; üç kişinin her biri 4 yaş küçüktü.",
    },
  },
  {
    topic: "tyt-matematik/yas-problemleri",
    difficulty: 2,
    outcome: "Yaşlar toplamının zamanla değişimi (kişi sayısı x yıl)",
    stem: r`Bir babanın yaşı, iki çocuğunun yaşları toplamından 26 fazladır.

Kaç yıl sonra babanın yaşı, çocuklarının yaşları toplamına eşit olur?`,
    options: ["13", "24", "26", "39", "52"],
    correct: "C",
    solution: r`Her yıl babanın yaşı 1, iki çocuğun yaşları toplamı 2 artar. Aradaki fark her yıl 1 azalır. 26'lık fark $26$ yılda kapanır.`,
    notes: {
      A: "Farkın her yıl 2 kapandığını düşünmüşsün; baba da her yıl 1 yaş büyüyor.",
      E: "Fark her yıl 1 kapanıyor; 2 ile çarpmana gerek yoktu.",
    },
  },
  {
    topic: "tyt-matematik/yas-problemleri",
    difficulty: 3,
    outcome: "Geçmiş ve gelecek zaman ifadeleri",
    stem: r`Ayşe'nin yaşı, Elif'in yaşının 3 katından 2 eksiktir. Elif'in 5 yıl önceki yaşı ile Ayşe'nin 3 yıl sonraki yaşının toplamı 40'tır.

Buna göre Elif bugün kaç yaşındadır?`,
    options: ["9", "10", "11", "12", "13"],
    correct: "C",
    solution: r`Elif $E$, Ayşe $3E - 2$ yaşında.
$$(E - 5) + (3E - 2 + 3) = 40 \Rightarrow 4E - 4 = 40 \Rightarrow E = 11$$
Kontrol: Ayşe 31; $6 + 34 = 40$.`,
  },

  // ---------------- Yüzde Problemleri ----------------
  {
    topic: "tyt-matematik/yuzde-problemleri",
    difficulty: 1,
    outcome: "Ardışık yüzde artış ve azalışlar",
    stem: r`Bir ürünün fiyatı önce %20 artırılıyor, ardından yeni fiyat üzerinden %20 indirim yapılıyor.

Ürünün son fiyatı ilk fiyatına göre nasıl değişmiştir?`,
    options: [
      "Değişmemiştir",
      "%2 azalmıştır",
      "%4 azalmıştır",
      "%4 artmıştır",
      "%40 azalmıştır",
    ],
    correct: "C",
    solution: r`Çarpanlar: $1{,}2 \cdot 0{,}8 = 0{,}96$. Son fiyat ilk fiyatın %96'sı, yani %4 azalmıştır.`,
    notes: {
      A: "Yüzdeleri toplamışsın (+20 − 20 = 0). Ardışık değişimlerde çarpanlar çarpılır.",
    },
  },
  {
    topic: "tyt-matematik/yuzde-problemleri",
    difficulty: 2,
    outcome: "Yüzde ile verilen oranlardan bütünü bulma",
    stem: r`Bir sınıftaki öğrencilerin %40'ı kızdır. Bu sınıfta erkek öğrenci sayısı kız öğrenci sayısından 6 fazla olduğuna göre sınıf mevcudu kaçtır?`,
    options: ["15", "24", "30", "36", "60"],
    correct: "C",
    solution: r`Erkekler %60, kızlar %40. Fark %20, bu da 6 öğrenciye denk gelir: $0{,}2x = 6 \Rightarrow x = 30$.`,
    notes: {
      A: "6'yı %40'a karşılık gelen sayı olarak almışsın; fark %20'ye karşılık geliyor.",
      E: "6'yı %10'a karşılık gelen sayı olarak almışsın.",
    },
  },
  {
    topic: "tyt-matematik/yuzde-problemleri",
    difficulty: 1,
    outcome: "Bir sayının yüzdesini bulma",
    stem: r`Bir sayının %25'inin %40'ı 18 olduğuna göre bu sayı kaçtır?`,
    options: ["72", "120", "180", "270", "450"],
    correct: "C",
    solution: r`$x \cdot \dfrac{1}{4} \cdot \dfrac{2}{5} = 18 \Rightarrow \dfrac{x}{10} = 18 \Rightarrow x = 180$.`,
    notes: {
      A: "Sadece %25'i kullanmışsın ($18 \\cdot 4$); %40'ı da hesaba katmalısın.",
    },
  },
  {
    topic: "tyt-matematik/yuzde-problemleri",
    difficulty: 1,
    outcome: "Zam ve indirim",
    stem: r`Fiyatı 250 TL olan bir ürüne %30 zam yapılıyor. Ürünün zamlı fiyatı kaç TL'dir?`,
    options: ["255", "280", "300", "325", "330"],
    correct: "D",
    solution: r`$250 \cdot 1{,}3 = 325$ TL.`,
    notes: {
      B: "Zam miktarını 30 TL almışsın; %30 zam $250 \\cdot 0{,}3 = 75$ TL eder.",
    },
  },
  {
    topic: "tyt-matematik/yuzde-problemleri",
    difficulty: 3,
    outcome: "Yüzde ile verilen oranlardan bütünü bulma",
    stem: r`Tuz oranı %15 olan 40 gramlık bir tuzlu su karışımına 10 gram tuz ekleniyor.

Yeni karışımın tuz oranı yüzde kaçtır?`,
    options: ["25", "30", "32", "35", "40"],
    correct: "C",
    solution: r`Başlangıçta $40 \cdot 0{,}15 = 6$ gram tuz var. Ekleme sonrası tuz 16 gram, karışım 50 gram.
$$\frac{16}{50} = 0{,}32 = \%32$$`,
    notes: {
      A: "Eklenen tuzu doğrudan yüzde olarak eklemişsin (15 + 10).",
      E: "Payda olarak eski karışım kütlesini (40) kullanmışsın: $16/40 = \%40$. Tuz eklenince karışım da 50 gram olur.",
    },
  },
];
