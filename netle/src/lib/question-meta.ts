// Soru tipleri, şablonlar ve etiketler. Yönetim paneli ve sunucu ortak kullanır.

export type QuestionType =
  | "standard"
  | "paragraph"
  | "premise"
  | "blank"
  | "underline"
  | "numbered"
  | "punctuation"
  | "visual"
  | "graph"
  | "table";

export type TypeDef = {
  id: QuestionType;
  label: string;
  hint: string;
  /** Soru kökü şablonu (boş editöre uygulanır) */
  stem: string;
  /** Şık şablonu (boşsa dokunulmaz) */
  options?: [string, string, string, string, string];
  /** Bu tipte genelde bir metin/paragraf olur */
  hasText?: boolean;
};

export const QUESTION_TYPES: TypeDef[] = [
  {
    id: "standard",
    label: "Standart",
    hint: "Düz soru kökü ve 5 şık. Matematik, fen, sözel her ders.",
    stem: "",
  },
  {
    id: "paragraph",
    label: "Paragraf",
    hint: "Önce bir metin, ardından metne dayalı soru. Metin ortak olabilir (1-3. sorular gibi).",
    stem: "Bu parçada asıl anlatılmak istenen aşağıdakilerden hangisidir?",
    hasText: true,
  },
  {
    id: "premise",
    label: "Öncüllü (I, II, III)",
    hint: "Numaralı yargılar ve \"Yalnız I, I ve II...\" şıkları.",
    stem: "Buna göre,\n\nI. \nII. \nIII. \n\nifadelerinden hangileri **doğrudur**?",
    options: ["Yalnız I", "Yalnız II", "I ve II", "II ve III", "I, II ve III"],
  },
  {
    id: "blank",
    label: "Boşluk doldurma",
    hint: "Cümlede/parçada boş bırakılan yer. Boşluk için [[ ]] kullan.",
    stem: "Bu cümlede boş bırakılan yere aşağıdakilerden hangisi getirilmelidir?",
    hasText: true,
  },
  {
    id: "underline",
    label: "Altı çizili",
    hint: "Altı çizili sözcük veya söz öbeği. Altını çizmek için ++sözcük++ yaz.",
    stem: "Aşağıdaki cümlelerin hangisinde altı çizili sözcük, mecaz anlamda kullanılmıştır?",
  },
  {
    id: "numbered",
    label: "Numaralı cümleler",
    hint: "Parçadaki cümleler {I}, {II} ile numaralanır; şıklar numaralardır.",
    stem: "Bu parçadaki numaralanmış cümlelerden hangisi düşünceyi geliştirme yollarından **örneklemeye** başvurulmuştur?",
    options: ["I", "II", "III", "IV", "V"],
    hasText: true,
  },
  {
    id: "punctuation",
    label: "Noktalama / yazım",
    hint: "Numaralanmış yerler {I} {II} ile gösterilir.",
    stem: "Bu cümlede numaralanmış yerlerden hangisine virgül (,) getirilmelidir?",
    options: ["I", "II", "III", "IV", "V"],
    hasText: true,
  },
  {
    id: "visual",
    label: "Şekilli / grafikli",
    hint: "Geometri şekli, grafik, harita... Görsel yükle butonunu kullan.",
    stem: "",
  },
  {
    id: "graph",
    label: "Fonksiyon grafiği",
    hint: "Grafiği site çizer: limit, türev, integral (taralı alan), parabol, fizik grafikleri. Araç çubuğundaki grafik düğmesini kullan.",
    stem: "Şekilde $y = f(x)$ fonksiyonunun grafiği verilmiştir.\n\n```grafik\nf(x) = x^2 - 2x - 3\nx: -3..5\n```\n\nBuna göre aşağıdakilerden hangisi doğrudur?",
  },
  {
    id: "table",
    label: "Tablolu",
    hint: "Veri tablosu içeren soru.",
    stem: "| | | |\n|---|---|---|\n| | | |\n| | | |\n\nTabloya göre aşağıdakilerden hangisi söylenebilir?",
  },
];

export function typeDef(id: string) {
  return QUESTION_TYPES.find((t) => t.id === id) ?? QUESTION_TYPES[0]!;
}

// ---------------- Konuya özel hızlı şablonlar ----------------
// Editörde konu seçilince görünür. Sayılar örnektir; şablon tutarlıdır ama soruyu kendine göre değiştir.

export type TopicTemplate = { label: string; stem: string; options?: string[]; correctIndex?: number; solution?: string };

export const TOPIC_TEMPLATES: Record<string, TopicTemplate[]> = {
  "limit-ve-sureklilik": [
    {
      label: "0/0 belirsizliği",
      stem: "$$\\lim_{x \\to 2} \\dfrac{x^2 - 4}{x - 2}$$\n\nlimitinin değeri kaçtır?",
      options: ["0", "2", "4", "8", "Limit yoktur"],
      correctIndex: 2,
      solution: "$x^2 - 4 = (x - 2)(x + 2)$ olduğundan sadeleştirince $\\lim_{x \\to 2}(x + 2) = 4$ olur.",
    },
    {
      label: "Grafikten limit",
      stem: "Şekilde $y = f(x)$ fonksiyonunun grafiği verilmiştir.\n\n```grafik\nf(x) = x + 1 [-3..1]\ng(x) = 4 - x [1..4]\nx: -3..4\ny: -2..5\nbos: 1, 2\nbos: 1, 3\nnokta: 1, 1\n```\n\nBuna göre $\\lim_{x \\to 1^{-}} f(x) + f(1)$ toplamı kaçtır?",
      options: ["1", "2", "3", "4", "5"],
      correctIndex: 2,
      solution: "Soldan limit $2$, $f(1) = 1$ (dolu nokta). Toplam $2 + 1 = 3$.",
    },
    {
      label: "Parçalı fonksiyonda süreklilik",
      stem: "$$f(x) = \\begin{cases} x^2 + a, & x < 2 \\\\ 3x - 1, & x \\geq 2 \\end{cases}$$\n\nfonksiyonu $x = 2$ noktasında sürekli olduğuna göre $a$ kaçtır?",
      options: ["-1", "0", "1", "2", "5"],
      correctIndex: 2,
      solution: "Süreklilik için soldan limit = sağdan limit = $f(2)$: $4 + a = 5$, $a = 1$.",
    },
    {
      label: "Sonsuzda limit",
      stem: "$$\\lim_{x \\to \\infty} \\dfrac{6x^2 - x + 1}{2x^2 + 5}$$\n\nlimitinin değeri kaçtır?",
      options: ["0", "1", "3", "6", "∞"],
      correctIndex: 2,
      solution: "Payın ve paydanın dereceleri eşit; baş katsayılar oranı $\\dfrac{6}{2} = 3$.",
    },
  ],
  turev: [
    {
      label: "Kuralla türev",
      stem: "$f(x) = 2x^3 - 4x^2 + 5x - 1$ olduğuna göre $f'(1)$ kaçtır?",
      options: ["1", "2", "3", "4", "5"],
      correctIndex: 2,
      solution: "$f'(x) = 6x^2 - 8x + 5$, $f'(1) = 6 - 8 + 5 = 3$.",
    },
    {
      label: "Zincir kuralı",
      stem: "$f(x) = (x^2 + 1)^3$ olduğuna göre $f'(1)$ kaçtır?",
      options: ["12", "18", "24", "36", "48"],
      correctIndex: 2,
      solution: "$f'(x) = 3(x^2 + 1)^2 \\cdot 2x$, $f'(1) = 3 \\cdot 4 \\cdot 2 = 24$.",
    },
    {
      label: "Teğet denklemi",
      stem: "$f(x) = x^2 - 3x + 4$ eğrisine apsisi $2$ olan noktasından çizilen teğetin denklemi aşağıdakilerden hangisidir?",
      options: ["$y = x$", "$y = x + 1$", "$y = 2x - 2$", "$y = -x + 4$", "$y = x - 1$"],
      correctIndex: 0,
      solution: "$f(2) = 2$, $f'(x) = 2x - 3 \\Rightarrow f'(2) = 1$. Teğet: $y - 2 = 1 \\cdot (x - 2)$, yani $y = x$.",
    },
    {
      label: "f′ grafiği yorumu",
      stem: "Şekilde $f$ fonksiyonunun türevi olan $y = f'(x)$ fonksiyonunun grafiği verilmiştir.\n\n```grafik\nf'(x) = (x + 2)(x - 1)\nx: -4..3\neksen: x, y\n```\n\nBuna göre $f$ fonksiyonunun yerel minimum noktasının apsisi kaçtır?",
      options: ["-2", "-1", "0", "1", "2"],
      correctIndex: 3,
      solution: "$f'$, $x = 1$'de negatiften pozitife geçer; bu nokta yerel minimumdur.",
    },
    {
      label: "Ekstremum / optimizasyon",
      stem: "Toplamları $20$ olan iki pozitif gerçek sayının çarpımı en fazla kaçtır?",
      options: ["64", "75", "96", "100", "120"],
      correctIndex: 3,
      solution: "$x(20 - x)$ ifadesinin türevi $20 - 2x = 0 \\Rightarrow x = 10$. En büyük çarpım $10 \\cdot 10 = 100$.",
    },
  ],
  integral: [
    {
      label: "Belirli integral",
      stem: "$$\\int_{0}^{2} (3x^2 + 1)\\,dx$$\n\nintegralinin değeri kaçtır?",
      options: ["6", "8", "10", "12", "14"],
      correctIndex: 2,
      solution: "$\\Big[x^3 + x\\Big]_0^2 = (8 + 2) - 0 = 10$.",
    },
    {
      label: "Taralı alan",
      stem: "Şekilde $f(x) = 4 - x^2$ fonksiyonunun grafiği ile $x$ ekseni arasında kalan bölge taranmıştır.\n\n```grafik\nf(x) = 4 - x^2\nx: -3..3\nalan: -2..2\n```\n\nTaralı bölgenin alanı kaç birimkaredir?",
      options: ["$\\dfrac{16}{3}$", "$8$", "$\\dfrac{32}{3}$", "$12$", "$16$"],
      correctIndex: 2,
      solution: "$\\displaystyle\\int_{-2}^{2} (4 - x^2)\\,dx = \\Big[4x - \\dfrac{x^3}{3}\\Big]_{-2}^{2} = \\dfrac{16}{3} - \\left(-\\dfrac{16}{3}\\right) = \\dfrac{32}{3}$.",
    },
    {
      label: "Belirsiz integral",
      stem: "$\\displaystyle\\int (6x^2 - 4x)\\,dx$ aşağıdakilerden hangisine eşittir? ($c$ sabit)",
      options: ["$2x^3 - 2x^2 + c$", "$3x^3 - 2x^2 + c$", "$12x - 4 + c$", "$2x^3 - 4x^2 + c$", "$6x^3 - 4x^2 + c$"],
      correctIndex: 0,
      solution: "Kuvvet kuralıyla $\\dfrac{6x^3}{3} - \\dfrac{4x^2}{2} + c = 2x^3 - 2x^2 + c$.",
    },
    {
      label: "İki eğri arası alan",
      stem: "$y = x^2$ ve $y = 2x$ eğrileri arasında kalan bölgenin alanı kaç birimkaredir?\n\n```grafik\nf(x) = 2x\ng(x) = x^2\nx: -1..3\nalan: 0..2 arası\n```",
      options: ["$\\dfrac{2}{3}$", "$1$", "$\\dfrac{4}{3}$", "$2$", "$\\dfrac{8}{3}$"],
      correctIndex: 2,
      solution: "Kesişim $x = 0$ ve $x = 2$. $\\displaystyle\\int_0^2 (2x - x^2)\\,dx = \\Big[x^2 - \\dfrac{x^3}{3}\\Big]_0^2 = 4 - \\dfrac{8}{3} = \\dfrac{4}{3}$.",
    },
  ],
  "ustel-ve-logaritmik-fonksiyonlar": [
    {
      label: "Logaritma özellikleri",
      stem: "$\\log_2 24 - \\log_2 3$ işleminin sonucu kaçtır?",
      options: ["1", "2", "3", "4", "8"],
      correctIndex: 2,
      solution: "$\\log_2 \\dfrac{24}{3} = \\log_2 8 = 3$.",
    },
    {
      label: "Logaritmik denklem",
      stem: "$\\log_3 (x - 1) + \\log_3 (x + 1) = 1$ denkleminin kökü kaçtır?",
      options: ["1", "2", "3", "4", "$\\sqrt{2}$"],
      correctIndex: 1,
      solution: "$\\log_3 (x^2 - 1) = 1 \\Rightarrow x^2 - 1 = 3 \\Rightarrow x = 2$ ($x = -2$ tanım kümesinde değil).",
    },
  ],
  trigonometri: [
    {
      label: "Özdeşlik",
      stem: "$\\sin x = \\dfrac{3}{5}$ ve $x$ dar açı olduğuna göre $\\tan x$ kaçtır?",
      options: ["$\\dfrac{3}{4}$", "$\\dfrac{4}{5}$", "$\\dfrac{4}{3}$", "$\\dfrac{5}{4}$", "$\\dfrac{3}{5}$"],
      correctIndex: 0,
      solution: "$\\cos x = \\dfrac{4}{5}$ (dar açı), $\\tan x = \\dfrac{3/5}{4/5} = \\dfrac{3}{4}$.",
    },
  ],
  "karmasik-sayilar": [
    {
      label: "i'nin kuvvetleri",
      stem: "$i^{2026} + i^{2027}$ işleminin sonucu aşağıdakilerden hangisidir? ($i^2 = -1$)",
      options: ["$-1 - i$", "$-1 + i$", "$1 - i$", "$1 + i$", "$0$"],
      correctIndex: 0,
      solution: "$2026 = 4 \\cdot 506 + 2 \\Rightarrow i^{2026} = -1$; $i^{2027} = i^3 = -i$. Toplam $-1 - i$.",
    },
  ],
  diziler: [
    {
      label: "Aritmetik dizi",
      stem: "Bir aritmetik dizide $a_3 = 7$ ve $a_8 = 22$ olduğuna göre $a_{10}$ kaçtır?",
      options: ["25", "26", "27", "28", "30"],
      correctIndex: 3,
      solution: "$5r = 22 - 7 = 15 \\Rightarrow r = 3$. $a_{10} = a_8 + 2r = 28$.",
    },
    {
      label: "Toplam sembolü",
      stem: "$$\\sum_{k=1}^{10} (2k + 1)$$\n\ntoplamının değeri kaçtır?",
      options: ["100", "110", "120", "121", "130"],
      correctIndex: 2,
      solution: "$2 \\cdot \\dfrac{10 \\cdot 11}{2} + 10 = 110 + 10 = 120$.",
    },
  ],
  "permutasyon-kombinasyon-ve-olasilik": [
    {
      label: "Kombinasyon",
      stem: "6 kişilik bir gruptan 3 kişilik bir ekip kaç farklı şekilde seçilebilir?",
      options: ["18", "20", "36", "60", "120"],
      correctIndex: 1,
      solution: "$\\binom{6}{3} = \\dfrac{6!}{3!\\,3!} = 20$.",
    },
  ],
  parabol: [
    {
      label: "Tepe noktası",
      stem: "$f(x) = x^2 - 6x + 5$ parabolünün tepe noktasının ordinatı kaçtır?\n\n```grafik\nf(x) = x^2 - 6x + 5\nx: -1..7\n```",
      options: ["-4", "-3", "0", "3", "5"],
      correctIndex: 0,
      solution: "$r = -\\dfrac{b}{2a} = 3$, $k = f(3) = 9 - 18 + 5 = -4$.",
    },
  ],
  "basit-esitsizlikler": [
    {
      label: "Çözüm aralığı",
      stem: "$-1 \\leq 2x + 3 < 9$ eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?",
      options: ["$[-2, 3)$", "$(-2, 3]$", "$[-2, 3]$", "$(-2, 3)$", "$[-1, 9)$"],
      correctIndex: 0,
      solution: "$-4 \\leq 2x < 6 \\Rightarrow -2 \\leq x < 3$.\n\n```sayidogrusu\n[-2, 3)\n```",
    },
  ],
  "hareket-ve-kuvvet": [
    {
      label: "Hız-zaman grafiği",
      stem: "Doğrusal yolda hareket eden bir aracın hız-zaman grafiği şekildeki gibidir.\n\n```grafik\ny = 2x [0..4]\ny = 8 [4..8]\nx: 0..9\ny: 0..10\neksen: t (s), v (m/s)\nalan: 0..4\n```\n\nAracın ilk 4 saniyede aldığı yol kaç metredir?",
      options: ["8", "12", "16", "24", "32"],
      correctIndex: 2,
      solution: "Hız-zaman grafiğinin altındaki alan yolu verir: $\\dfrac{4 \\cdot 8}{2} = 16$ m.",
    },
  ],
  "mol-kavrami-ve-kimyasal-hesaplamalar": [
    {
      label: "Tepkime hesabı",
      stem: "$$\\ce{2H2 + O2 -> 2H2O}$$\n\ntepkimesine göre $4$ mol $\\ce{H2}$ gazının tamamen tepkimeye girmesi için kaç mol $\\ce{O2}$ gerekir?",
      options: ["1", "2", "4", "6", "8"],
      correctIndex: 1,
      solution: "Katsayılara göre $\\ce{H2} : \\ce{O2} = 2 : 1$. $4$ mol $\\ce{H2}$ için $2$ mol $\\ce{O2}$ gerekir.",
    },
  ],
  kalitim: [
    {
      label: "Çaprazlama",
      stem: "$AaBb \\times AaBb$ çaprazlamasında $aabb$ genotipli bireylerin oluşma olasılığı kaçtır? (Genler bağımsız)",
      options: ["$\\dfrac{1}{4}$", "$\\dfrac{1}{8}$", "$\\dfrac{1}{9}$", "$\\dfrac{1}{16}$", "$\\dfrac{3}{16}$"],
      correctIndex: 3,
      solution: "$P(aa) = \\dfrac{1}{4}$, $P(bb) = \\dfrac{1}{4}$; bağımsız olduğu için $\\dfrac{1}{16}$.",
    },
  ],
};

export const TAGS: Array<{ id: string; label: string }> = [
  { id: "olumsuz-kok", label: "Olumsuz soru kökü" },
  { id: "kavram-yanilgisi", label: "Kavram yanılgısı tuzağı" },
  { id: "islem-hatasi", label: "İşlem hatası tuzağı" },
  { id: "dikkat", label: "Gözden kaçan koşul" },
  { id: "kelime-tuzagi", label: "Kelime / anlam tuzağı" },
  { id: "yorum", label: "Okuduğunu yorumlama" },
  { id: "yeni-nesil", label: "Yeni nesil / beceri temelli" },
  { id: "cikmis-benzeri", label: "Çıkmış soru benzeri" },
  { id: "birim", label: "Birim dönüşümü" },
  { id: "grafik-okuma", label: "Grafik / tablo okuma" },
];

/** ÖSYM olumsuz ifadeleri kalın ve altı çizili yazar. Biçimlenmemiş olanları bulur. */
const NEGATIVE = /(değildir|yoktur|olamaz|bulunmaz|yanlıştır|söylenemez|ulaşılamaz|getirilemez|çıkarılamaz|kullanılmamıştır|yer almaz|bulunmamaktadır|beklenemez|gösterilemez|değinilmemiştir)/giu;

export function findUnformattedNegatives(stem: string) {
  const found = new Set<string>();
  for (const m of stem.matchAll(NEGATIVE)) {
    const i = m.index;
    const before = stem.slice(Math.max(0, i - 4), i);
    // **++değildir++** veya ++değildir++ biçimindeyse sorun yok
    if (before.endsWith("++")) continue;
    found.add(m[0]);
  }
  return [...found];
}

export function formatNegatives(stem: string) {
  return stem.replace(NEGATIVE, (w, _g, offset: number) => {
    const before = stem.slice(Math.max(0, offset - 4), offset);
    return before.endsWith("++") ? w : `**++${w}++**`;
  });
}

// ---------------- Soru kodu ----------------

const SUBJECT_CODES: Record<string, string> = {
  matematik: "MAT",
  geometri: "GEO",
  turkce: "TUR",
  fizik: "FIZ",
  kimya: "KIM",
  biyoloji: "BIY",
  tarih: "TAR",
  cografya: "COG",
  felsefe: "FEL",
  "felsefe-grubu": "FEG",
  din: "DIN",
  edebiyat: "EDB",
};

/** "tyt-matematik", 14 → "TMAT-15-" (sıra numarası sonra eklenir) */
export function codePrefix(subjectSlug: string, topicOrder: number) {
  const [exam, ...rest] = subjectSlug.split("-");
  const key = rest.join("-");
  const sub = SUBJECT_CODES[key] ?? key.slice(0, 3).toUpperCase();
  return `${(exam ?? "x").slice(0, 1).toUpperCase()}${sub}-${String(topicOrder + 1).padStart(2, "0")}-`;
}

export const STATUS_LABEL = {
  draft: "Taslak",
  published: "Yayında",
  retired: "Emekli",
} as const;

export type QuestionStatus = keyof typeof STATUS_LABEL;

export function statusOf(q: { verified: boolean; disabled: boolean }): QuestionStatus {
  if (q.disabled) return "retired";
  return q.verified ? "published" : "draft";
}

export function flagsOf(status: QuestionStatus) {
  return {
    verified: status !== "draft",
    disabled: status === "retired",
  };
}

export const REPORT_REASON_LABEL: Record<string, string> = {
  "wrong-answer": "Cevap anahtarı yanlış",
  "no-answer": "Doğru cevap şıklarda yok",
  unclear: "Anlaşılmıyor / eksik bilgi",
  typo: "Yazım veya formül hatası",
  other: "Başka bir sorun",
};
