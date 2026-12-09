import { env } from "~/env";

export const SITE_NAME = "NetleUp";
export const SITE_URL = env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");

export const abs = (path: string) => `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

export const topicPath = (subjectSlug: string, topicSlug: string) => `/konu-anlatimi/${subjectSlug}/${topicSlug}`;
export const subjectPath = (subjectSlug: string) => `/konu-anlatimi/${subjectSlug}`;

/** Markdown/LaTeX metinden sade metin (Google açıklaması için) */
export function plainText(md: string) {
  return md
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/\$\$[\s\S]*?\$\$/g, " ")
    .replace(/\$([^$\n]+)\$/g, (_m, tex: string) =>
      // Basit formülleri okunur bırak (x^2, 2{,}5), karmaşıkları at
      /\\(frac|dfrac|int|lim|sum|sqrt|begin)/.test(tex) ? " " : tex.replace(/\{,\}/g, ",").replace(/[{}\\]/g, ""),
    )
    .replace(/^>\s*\[![^\]]+\][^\n]*$/gm, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/\[\[[^\]]*\]\]/g, "…")
    .replace(/\{(I|II|III|IV|V|VI|VII|VIII|IX|X|[1-9])\}/g, "($1)")
    .replace(/\+\+([^+]+)\+\+/g, "$1")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/^\s*[-*>|]+\s?/gm, "")
    .replace(/[*_`|]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** Anlatımın ilk anlamlı paragrafından ~155 karakterlik açıklama */
export function excerpt(md: string, max = 155) {
  const firstPara = md
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .find((p) => p && !p.startsWith("#") && !p.startsWith("|") && !p.startsWith("```") && !p.startsWith(">"));
  const text = plainText(firstPara ?? md);
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return `${cut.slice(0, Math.max(cut.lastIndexOf(" "), max - 20)).trim()}…`;
}

/** ## ve ### başlıklarından içindekiler. id'ler remark-netle'nin ürettiğiyle aynı. */
export function headings(md: string) {
  const out: Array<{ depth: 2 | 3; text: string; id: string }> = [];
  let inCode = false;
  for (const line of md.split("\n")) {
    if (line.startsWith("```")) inCode = !inCode;
    if (inCode) continue;
    const m = /^(##|###)\s+(.+?)\s*#*$/.exec(line);
    if (m) {
      const text = plainText(m[2]!);
      out.push({ depth: m[1]!.length as 2 | 3, text, id: headingId(text) });
    }
  }
  return out;
}

export function headingId(text: string) {
  return (
    text
      .toLocaleLowerCase("tr")
      .replace(/ç/g, "c")
      .replace(/ğ/g, "g")
      .replace(/ı/g, "i")
      .replace(/ö/g, "o")
      .replace(/ş/g, "s")
      .replace(/ü/g, "u")
      .replace(/â/g, "a")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "baslik"
  );
}

/** <script type="application/ld+json"> içeriği; "</script>" kaçırılır */
export function jsonLd(data: unknown) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}
