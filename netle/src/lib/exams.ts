// YKS deneme sınavı yapıları.
// Bölüm ve ders soru sayıları ÖSYM'nin güncel sınav formatıyla aynıdır.
// Konu ağırlıkları son yılların sorularına göre yaklaşık ortalamadır; her yıl birkaç soru oynayabilir.

export type ExamPart = { subject: string; count: number };
export type ExamSection = { id: string; name: string; parts: ExamPart[] };
export type ExamDef = {
  id: string;
  name: string;
  short: string;
  description: string;
  durationMin: number;
  sections: ExamSection[];
  kind: "full" | "brans";
};

const TYT_SECTIONS: ExamSection[] = [
  { id: "tyt-turkce", name: "Türkçe", parts: [{ subject: "tyt-turkce", count: 40 }] },
  {
    id: "tyt-sosyal",
    name: "Sosyal Bilimler",
    parts: [
      { subject: "tyt-tarih", count: 5 },
      { subject: "tyt-cografya", count: 5 },
      { subject: "tyt-felsefe", count: 5 },
      { subject: "tyt-din", count: 5 },
    ],
  },
  {
    id: "tyt-matematik",
    name: "Temel Matematik",
    parts: [
      { subject: "tyt-matematik", count: 30 },
      { subject: "tyt-geometri", count: 10 },
    ],
  },
  {
    id: "tyt-fen",
    name: "Fen Bilimleri",
    parts: [
      { subject: "tyt-fizik", count: 7 },
      { subject: "tyt-kimya", count: 7 },
      { subject: "tyt-biyoloji", count: 6 },
    ],
  },
];

const AYT_SECTIONS: Record<string, ExamSection> = {
  edebiyat: {
    id: "ayt-edebiyat-sos1",
    name: "Türk Dili ve Edebiyatı-Sosyal Bilimler 1",
    parts: [
      { subject: "ayt-edebiyat", count: 24 },
      { subject: "ayt-tarih", count: 10 },
      { subject: "ayt-cografya", count: 6 },
    ],
  },
  sos2: {
    id: "ayt-sos2",
    name: "Sosyal Bilimler 2",
    parts: [
      { subject: "ayt-tarih", count: 11 },
      { subject: "ayt-cografya", count: 11 },
      { subject: "ayt-felsefe-grubu", count: 12 },
      { subject: "ayt-din", count: 6 },
    ],
  },
  matematik: {
    id: "ayt-matematik",
    name: "Matematik",
    parts: [
      { subject: "ayt-matematik", count: 30 },
      { subject: "ayt-geometri", count: 10 },
    ],
  },
  fen: {
    id: "ayt-fen",
    name: "Fen Bilimleri",
    parts: [
      { subject: "ayt-fizik", count: 14 },
      { subject: "ayt-kimya", count: 13 },
      { subject: "ayt-biyoloji", count: 13 },
    ],
  },
};

// Gerçek sınavda TYT 120 soru / 165 dk, AYT 160 soru / 180 dk.
const TYT_MIN_PER_Q = 165 / 120;
const AYT_MIN_PER_Q = 180 / 160;

const countOf = (s: ExamSection) => s.parts.reduce((a, p) => a + p.count, 0);

export const EXAMS: ExamDef[] = [
  {
    id: "tyt",
    name: "TYT Denemesi",
    short: "TYT",
    description: "120 soru · 165 dakika · Türkçe, Sosyal, Temel Matematik, Fen",
    durationMin: 165,
    sections: TYT_SECTIONS,
    kind: "full",
  },
  {
    id: "ayt-say",
    name: "AYT Sayısal Denemesi",
    short: "AYT SAY",
    description: "80 soru · 180 dakika · Matematik, Fen Bilimleri",
    durationMin: 180,
    sections: [AYT_SECTIONS.matematik!, AYT_SECTIONS.fen!],
    kind: "full",
  },
  {
    id: "ayt-ea",
    name: "AYT Eşit Ağırlık Denemesi",
    short: "AYT EA",
    description: "80 soru · 180 dakika · Matematik, Edebiyat-Sosyal 1",
    durationMin: 180,
    sections: [AYT_SECTIONS.matematik!, AYT_SECTIONS.edebiyat!],
    kind: "full",
  },
  {
    id: "ayt-soz",
    name: "AYT Sözel Denemesi",
    short: "AYT SÖZ",
    description: "80 soru · 180 dakika · Edebiyat-Sosyal 1, Sosyal Bilimler 2",
    durationMin: 180,
    sections: [AYT_SECTIONS.edebiyat!, AYT_SECTIONS.sos2!],
    kind: "full",
  },
  // Branş denemeleri: tek bölüm, süre gerçek sınavdaki soru başına süreyle orantılı.
  ...TYT_SECTIONS.map(
    (s): ExamDef => ({
      id: `brans-${s.id}`,
      name: `TYT ${s.name} Branş Denemesi`,
      short: `TYT ${s.name}`,
      description: `${countOf(s)} soru · ${Math.round(countOf(s) * TYT_MIN_PER_Q)} dakika`,
      durationMin: Math.round(countOf(s) * TYT_MIN_PER_Q),
      sections: [s],
      kind: "brans",
    }),
  ),
  ...Object.values(AYT_SECTIONS).map(
    (s): ExamDef => ({
      id: `brans-${s.id}`,
      name: `AYT ${s.name} Branş Denemesi`,
      short: `AYT ${s.name}`,
      description: `${countOf(s)} soru · ${Math.round(countOf(s) * AYT_MIN_PER_Q)} dakika`,
      durationMin: Math.round(countOf(s) * AYT_MIN_PER_Q),
      sections: [s],
      kind: "brans",
    }),
  ),
];

export function getExam(id: string) {
  return EXAMS.find((e) => e.id === id);
}

export function examQuestionCount(e: ExamDef) {
  return e.sections.reduce((a, s) => a + countOf(s), 0);
}

/** Alana göre önerilen AYT denemesi */
export const AYT_BY_FIELD: Record<string, string | undefined> = {
  SAY: "ayt-say",
  EA: "ayt-ea",
  SOZ: "ayt-soz",
};

// Konu ağırlıkları (konu slug'ı -> ağırlık). Listede olmayan konular 1 sayılır, 0 olanlar hiç gelmez.
export const TOPIC_WEIGHTS: Record<string, Record<string, number>> = {
  "tyt-turkce": {
    "sozcukte-anlam": 3,
    "cumlede-anlam": 4,
    "paragrafta-anlam": 22,
    "ses-bilgisi": 1,
    "yazim-kurallari": 2,
    "noktalama-isaretleri": 2,
    "sozcuk-turleri": 2,
    "fiiller-ve-fiilimsiler": 1,
    "cumlenin-ogeleri": 1,
    "cumle-turleri": 1,
    "anlatim-bozukluklari": 1,
  },
  "tyt-matematik": {
    "temel-kavramlar": 3,
    "sayi-basamaklari": 1,
    "bolme-ve-bolunebilme": 1,
    "ebob-ekok": 1,
    "rasyonel-sayilar": 1,
    "basit-esitsizlikler": 1,
    "mutlak-deger": 1,
    "uslu-sayilar": 1,
    "koklu-sayilar": 1,
    "carpanlara-ayirma": 1,
    "oran-oranti": 1,
    "denklem-cozme": 1,
    "sayi-problemleri": 2,
    "kesir-problemleri": 1,
    "yas-problemleri": 1,
    "yuzde-problemleri": 1,
    "kar-zarar-problemleri": 1,
    "karisim-problemleri": 1,
    "hareket-problemleri": 1,
    "isci-ve-havuz-problemleri": 1,
    kumeler: 1,
    mantik: 1,
    fonksiyonlar: 1,
    "permutasyon-ve-kombinasyon": 1,
    olasilik: 1,
    "veri-ve-istatistik": 1,
    polinomlar: 0.5,
    "ikinci-dereceden-denklemler": 0.5,
  },
  "tyt-geometri": {
    "dogruda-ve-ucgende-acilar": 2,
  },
  "ayt-matematik": {
    fonksiyonlar: 3,
    polinomlar: 2,
    "ikinci-dereceden-denklemler-ve-esitsizlikler": 2,
    "karmasik-sayilar": 1,
    parabol: 2,
    trigonometri: 4,
    "ustel-ve-logaritmik-fonksiyonlar": 3,
    diziler: 2,
    "permutasyon-kombinasyon-ve-olasilik": 2,
    "limit-ve-sureklilik": 3,
    turev: 4,
    integral: 4,
  },
  "ayt-edebiyat": {
    "siir-bilgisi": 3,
    "edebi-sanatlar": 3,
  },
};

/** Toplam soruyu konulara ağırlıklarına göre dağıtır (en büyük kalan yöntemi). */
export function allocateByWeight<T extends { slug: string }>(
  subject: string,
  topics: T[],
  total: number,
): Map<T, number> {
  const weights = TOPIC_WEIGHTS[subject] ?? {};
  const rows = topics
    .map((t) => ({ t, w: weights[t.slug] ?? 1 }))
    .filter((r) => r.w > 0);
  const sum = rows.reduce((a, r) => a + r.w, 0);
  const result = new Map<T, number>();
  if (sum === 0) return result;

  const exact = rows.map((r) => ({ ...r, exact: (r.w / sum) * total }));
  let given = 0;
  for (const r of exact) {
    const n = Math.floor(r.exact);
    result.set(r.t, n);
    given += n;
  }
  const byRemainder = [...exact].sort(
    (a, b) => b.exact - Math.floor(b.exact) - (a.exact - Math.floor(a.exact)),
  );
  for (let i = 0; given < total && i < byRemainder.length; i++, given++) {
    const r = byRemainder[i]!;
    result.set(r.t, (result.get(r.t) ?? 0) + 1);
  }
  return result;
}
