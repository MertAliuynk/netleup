import Anthropic from "@anthropic-ai/sdk";
import { betaZodOutputFormat } from "@anthropic-ai/sdk/helpers/beta/zod";
import { z } from "zod/v4";

import { env } from "~/env";
import { LETTERS, shuffle } from "~/lib/utils";

let client: Anthropic | null = null;

export function aiEnabled() {
  return Boolean(env.ANTHROPIC_API_KEY);
}

function getClient() {
  client ??= new Anthropic({ apiKey: env.ANTHROPIC_API_KEY });
  return client;
}

// Sunucu tarafı yedek model (refusal fallback) sadece bu modellerde destekleniyor.
const FALLBACK_MODELS = new Set([
  "claude-opus-5-5",
  "claude-opus-5",
  "claude-fable-5-1",
  "claude-sonnet-5-5",
]);

function requestOptions(effort: "low" | "medium" | "high") {
  const model = env.ANTHROPIC_MODEL;
  const withFallback = FALLBACK_MODELS.has(model);
  return {
    model,
    ...(withFallback
      ? {
          betas: ["server-side-fallback-2026-07-01"],
          fallbacks: "default" as const,
        }
      : {}),
    // Haiku effort parametresini desteklemiyor.
    effortConfig: model.includes("haiku") ? {} : { effort },
  };
}

// ---------------------------------------------------------------------------
// Şemalar
// ---------------------------------------------------------------------------

const OptionMap = z.object({
  A: z.string(),
  B: z.string(),
  C: z.string(),
  D: z.string(),
  E: z.string(),
});

const GeneratedQuestionSchema = z.object({
  outcome: z
    .string()
    .describe("Sorunun ölçtüğü alt kazanım, kısa bir ifade."),
  difficulty: z.enum(["kolay", "orta", "zor"]),
  stem: z
    .string()
    .describe("Soru metni. Markdown; matematik ifadeleri $...$ içinde LaTeX."),
  options: OptionMap.describe("Beş şık. Şık harfi yazma, sadece içerik."),
  correct: z.enum(LETTERS),
  solution: z
    .string()
    .describe("Kısa, adım adım çözüm. Markdown + LaTeX."),
  distractorNotes: OptionMap.describe(
    "Her yanlış şık için: bu şıkkı seçen öğrenci büyük ihtimalle hangi hatayı yaptı? Tek cümle, öğrenciye hitaben (sen dili). Doğru şık için boş string.",
  ),
});

const GenerationSchema = z.object({
  questions: z.array(GeneratedQuestionSchema),
});

const VerificationSchema = z.object({
  answers: z.array(
    z.object({
      number: z.number().int(),
      answer: z
        .enum([...LETTERS, "BELIRSIZ"])
        .describe(
          "Doğru şık. Hiçbir şık doğru değilse, birden fazla şık doğruysa ya da soru hatalı/eksikse BELIRSIZ.",
        ),
    }),
  ),
});

export type DraftQuestion = {
  stem: string;
  options: string[];
  correctIndex: number;
  solution: string;
  distractors: string[];
  outcome: string;
  difficulty: 1 | 2 | 3;
};

const DIFFICULTY_MAP = { kolay: 1, orta: 2, zor: 3 } as const;

// ---------------------------------------------------------------------------
// Promptlar
// ---------------------------------------------------------------------------

const GENERATOR_SYSTEM = `Sen YKS (TYT/AYT) için soru yazan deneyimli bir soru yazarısın. Yazdığın sorular ÖSYM'nin soru tarzına, diline ve zorluk ayarına uygun olmalı.

Kurallar:
- Her soru 5 şıklı (A-E) çoktan seçmeli ve TEK bir doğru cevaba sahip olmalı. Diğer dört şık kesinlikle yanlış olmalı.
- Soruyu yazdıktan sonra kendin baştan çöz ve cevabın gerçekten doğru şık olduğundan emin ol. Sayısal sorularda her ara işlemi kontrol et.
- Çeldiriciler rastgele sayılar olmasın: her biri öğrencilerin gerçekten yaptığı tipik bir hatadan (işlem hatası, kavram yanılgısı, koşulu gözden kaçırma) gelmeli.
- Şekil, grafik, tablo görseli veya resim gerektiren soru yazma. Gereken her bilgi metinde olsun.
- Matematik ifadelerini LaTeX ile yaz: satır içi için $...$ kullan. Ondalık ayırıcı olarak virgül kullan ({,} şeklinde: $2{,}5$).
- Dil: akıcı, doğal, hatasız Türkçe. Gereksiz uzun hikâyeler yazma.
- Verilen örnek sorular sadece tarz ve seviye içindir; onları kopyalama veya sayılarını değiştirerek tekrar etme.
- "Daha önce üretilmiş sorular" listesindekilere benzeyen (aynı kurgu, aynı sayılar, aynı soru kalıbı) soru yazma.
- Aynı istekteki sorular birbirinden farklı alt kazanımları ve farklı soru kalıplarını kullansın.`;

const VERIFIER_SYSTEM = `Sen YKS sorularını kontrol eden titiz bir editörsün. Sana verilen her soruyu bağımsız olarak, dikkatle ve adım adım çöz; sonra doğru şıkkı bildir.

Sorunun hatalı olduğu durumlarda (hiçbir şık doğru değilse, birden fazla şık doğruysa, soru eksik veya çelişkili bilgi içeriyorsa) BELIRSIZ yaz. Emin olmadığında tahmin etme, BELIRSIZ yaz.`;

const CONTEXT_IDEAS = [
  "market alışverişi",
  "otobüs ve yolculuk",
  "spor salonu",
  "kütüphane",
  "okul kantini",
  "bahçe ve tarım",
  "fabrika üretimi",
  "kafe ve restoran",
  "kitap okuma planı",
  "bisiklet turu",
  "telefon faturası",
  "kermes",
  "sinema",
  "aile bütçesi",
  "deneme sınavı",
  "yüzme havuzu",
  "kargo şirketi",
  "konser bileti",
];

export type GenerationInput = {
  subjectName: string;
  topicName: string;
  outcomes: string[];
  count: number;
  difficulty?: 1 | 2 | 3;
  examples: Array<{ stem: string; options: string[]; correctIndex: number }>;
  avoid: string[];
};

function buildGenerationPrompt(input: GenerationInput) {
  const outcomes = shuffle(input.outcomes).slice(0, 8);
  const contexts = shuffle(CONTEXT_IDEAS).slice(0, 4);
  const difficultyLine = input.difficulty
    ? `Tüm sorular "${["kolay", "orta", "zor"][input.difficulty - 1]}" zorlukta olsun.`
    : "Zorlukları karışık olsun (kolay, orta ve zor sorular).";

  const parts = [
    `Ders: ${input.subjectName}`,
    `Konu: ${input.topicName}`,
    outcomes.length
      ? `Alt kazanımlar (soruları bunlar arasında dağıt):\n${outcomes.map((o) => `- ${o}`).join("\n")}`
      : "",
    `Üretilecek soru sayısı: ${input.count}`,
    difficultyLine,
    `Problem sorularında kullanabileceğin bağlam fikirleri (zorunlu değil): ${contexts.join(", ")}`,
  ];

  if (input.examples.length) {
    const ex = input.examples
      .map(
        (q, i) =>
          `<ornek_${i + 1}>\n${q.stem}\n${q.options.map((o, j) => `${LETTERS[j]}) ${o}`).join("\n")}\nCevap: ${LETTERS[q.correctIndex]}\n</ornek_${i + 1}>`,
      )
      .join("\n\n");
    parts.push(`Örnek sorular (sadece tarz ve seviye için):\n${ex}`);
  }

  if (input.avoid.length) {
    parts.push(
      `Daha önce üretilmiş sorular (bunlara benzeyen soru yazma):\n${input.avoid.map((s) => `- ${s}`).join("\n")}`,
    );
  }

  return parts.filter(Boolean).join("\n\n");
}

function textOf(content: Anthropic.Beta.BetaContentBlock[]) {
  return content
    .filter((b): b is Anthropic.Beta.BetaTextBlock => b.type === "text")
    .map((b) => b.text)
    .join("");
}

// ---------------------------------------------------------------------------
// Üretim + doğrulama
// ---------------------------------------------------------------------------

async function generateRaw(input: GenerationInput) {
  const { effortConfig, ...opts } = requestOptions("medium");
  const response = await getClient().beta.messages.parse({
    ...opts,
    max_tokens: 16000,
    system: GENERATOR_SYSTEM,
    output_config: {
      ...effortConfig,
      format: betaZodOutputFormat(GenerationSchema),
    },
    messages: [{ role: "user", content: buildGenerationPrompt(input) }],
  });

  if (response.stop_reason === "refusal") {
    throw new Error("Model soru üretmeyi reddetti.");
  }
  if (response.stop_reason === "max_tokens" || !response.parsed_output) {
    throw new Error("Model çıktısı eksik geldi.");
  }
  return response.parsed_output.questions;
}

function toDraft(
  q: z.infer<typeof GeneratedQuestionSchema>,
): DraftQuestion | null {
  const raw = LETTERS.map((l) => q.options[l].trim());
  if (raw.some((o) => !o) || new Set(raw).size !== 5 || !q.stem.trim()) {
    return null;
  }

  // Doğru cevabın yeri modele bırakılmasın diye şıkları kendimiz karıştırıyoruz.
  const order = shuffle([0, 1, 2, 3, 4]);
  const correctOriginal = LETTERS.indexOf(q.correct);
  return {
    stem: q.stem.trim(),
    options: order.map((i) => raw[i]!),
    correctIndex: order.indexOf(correctOriginal),
    solution: q.solution.trim(),
    distractors: order.map((i) =>
      i === correctOriginal ? "" : q.distractorNotes[LETTERS[i]!].trim(),
    ),
    outcome: q.outcome.trim(),
    difficulty: DIFFICULTY_MAP[q.difficulty],
  };
}

async function verify(drafts: DraftQuestion[]) {
  const { effortConfig, ...opts } = requestOptions("high");
  const list = drafts
    .map(
      (q, i) =>
        `<soru numara="${i + 1}">\n${q.stem}\n${q.options.map((o, j) => `${LETTERS[j]}) ${o}`).join("\n")}\n</soru>`,
    )
    .join("\n\n");

  const response = await getClient().beta.messages.parse({
    ...opts,
    max_tokens: 16000,
    system: VERIFIER_SYSTEM,
    output_config: {
      ...effortConfig,
      format: betaZodOutputFormat(VerificationSchema),
    },
    messages: [
      {
        role: "user",
        content: `Aşağıdaki ${drafts.length} soruyu çöz ve her biri için doğru şıkkı ver.\n\n${list}`,
      },
    ],
  });

  if (response.stop_reason === "refusal" || !response.parsed_output) {
    return drafts.map(() => false);
  }
  const answers = new Map(
    response.parsed_output.answers.map((a) => [a.number, a.answer]),
  );
  return drafts.map((q, i) => answers.get(i + 1) === LETTERS[q.correctIndex]);
}

/**
 * Bir konu için soru üretir ve her soruyu ayrı bir çağrıda bağımsız olarak çözdürür.
 * Sadece iki çözümün aynı şıkta buluştuğu sorular döner.
 */
export async function generateVerifiedQuestions(
  input: GenerationInput,
): Promise<{ accepted: DraftQuestion[]; rejected: number }> {
  const generated = await generateRaw(input);
  const drafts = generated
    .map(toDraft)
    .filter((d): d is DraftQuestion => d !== null);
  if (drafts.length === 0) return { accepted: [], rejected: generated.length };

  const results = await verify(drafts);
  const accepted = drafts.filter((_, i) => results[i]);
  return { accepted, rejected: generated.length - accepted.length };
}

// ---------------------------------------------------------------------------
// Konu anlatımı taslağı
// ---------------------------------------------------------------------------

const LESSON_SYSTEM = `Sen YKS'ye hazırlanan öğrenciler için konu anlatımı yazan, anlatımı sade ve samimi bir öğretmensin.

- Markdown kullan: ## ve ### başlıklar, kısa paragraflar, gerektiğinde listeler ve tablolar.
- Matematik ifadeleri LaTeX: satır içi $...$, ayrı satırda $$...$$. Ondalık ayırıcı virgül ({,}).
- Yapı: konunun özü, temel tanım ve kurallar, sık yapılan hatalar ("Dikkat" bölümü), 2-3 çözümlü örnek, kısa özet.
- Öğrenciye "sen" diye hitap et. Gereksiz giriş cümleleri ve abartılı ifadeler kullanma.
- En üste konu adını başlık olarak yazma, doğrudan içerikle başla.`;

export async function generateLessonDraft(input: {
  subjectName: string;
  topicName: string;
  outcomes: string[];
}) {
  const { effortConfig, ...opts } = requestOptions("medium");
  const response = await getClient().beta.messages.create({
    ...opts,
    max_tokens: 16000,
    system: LESSON_SYSTEM,
    output_config: effortConfig,
    messages: [
      {
        role: "user",
        content: [
          `Ders: ${input.subjectName}`,
          `Konu: ${input.topicName}`,
          input.outcomes.length
            ? `Kapsanacak kazanımlar:\n${input.outcomes.map((o) => `- ${o}`).join("\n")}`
            : "",
          "Bu konu için YKS seviyesinde bir konu anlatımı yaz.",
        ]
          .filter(Boolean)
          .join("\n\n"),
      },
    ],
  });

  if (response.stop_reason === "refusal") {
    throw new Error("Model konu anlatımı yazmayı reddetti.");
  }
  return textOf(response.content).trim();
}
