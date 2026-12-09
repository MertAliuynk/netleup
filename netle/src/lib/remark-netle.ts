import type { PhrasingContent, Root, Text } from "mdast";
import { SKIP, visit } from "unist-util-visit";

import { headingId, plainText } from "~/lib/seo";

/**
 * Netle soru yazım eklentileri (Markdown + LaTeX'e ek olarak):
 *
 *   ++metin++        → altı çizili metin (ÖSYM'nin "altı çizili sözcük" soruları)
 *   [[ ]]            → boşluk çizgisi (boşluk doldurma)
 *   [[I]] / [[3]]    → içinde numara olan boşluk
 *   {I} {II} {3}     → kalın (I), (II), (3) işareti (numaralı cümle, noktalama yerleri)
 *
 * Matematik ($...$) ve kod blokları etkilenmez, çünkü onlar "text" düğümü değildir.
 */
const PATTERN = /\+\+([^+\n]+?)\+\+|\[\[([^\]\n]{0,8})\]\]|\{(I|II|III|IV|V|VI|VII|VIII|IX|X|[1-9])\}/g;

function element(hName: string, className: string, children: PhrasingContent[]): PhrasingContent {
  // Var olan bir mdast türünü (emphasis) taşıyıcı olarak kullanıp HTML etiketini data.hName ile değiştiriyoruz.
  return {
    type: "emphasis",
    data: { hName, hProperties: { className: [className] } },
    children,
  };
}

function split(value: string): PhrasingContent[] | null {
  PATTERN.lastIndex = 0;
  if (!PATTERN.test(value)) return null;
  PATTERN.lastIndex = 0;

  const out: PhrasingContent[] = [];
  let last = 0;
  for (const m of value.matchAll(PATTERN)) {
    const start = m.index;
    if (start > last) out.push({ type: "text", value: value.slice(last, start) });
    if (m[1] !== undefined) {
      out.push(element("u", "q-u", [{ type: "text", value: m[1] }]));
    } else if (m[2] !== undefined) {
      const label = m[2].trim();
      out.push(element("span", "q-blank", label ? [{ type: "text", value: label }] : []));
    } else if (m[3] !== undefined) {
      out.push(element("span", "q-num", [{ type: "text", value: `(${m[3]})` }]));
    }
    last = start + m[0].length;
  }
  if (last < value.length) out.push({ type: "text", value: value.slice(last) });
  return out;
}

// Konu anlatımı kutucukları: > [!DİKKAT] İsteğe bağlı başlık
export const CALLOUTS: Record<string, { cls: string; title: string }> = {
  TANIM: { cls: "tanim", title: "Tanım" },
  KURAL: { cls: "kural", title: "Kural" },
  FORMÜL: { cls: "formul", title: "Formül" },
  FORMUL: { cls: "formul", title: "Formül" },
  DİKKAT: { cls: "dikkat", title: "Dikkat" },
  DIKKAT: { cls: "dikkat", title: "Dikkat" },
  İPUCU: { cls: "ipucu", title: "İpucu" },
  IPUCU: { cls: "ipucu", title: "İpucu" },
  ÖRNEK: { cls: "ornek", title: "Örnek" },
  ORNEK: { cls: "ornek", title: "Örnek" },
  ÖZET: { cls: "ozet", title: "Özet" },
  OZET: { cls: "ozet", title: "Özet" },
  ÇÖZÜM: { cls: "cozum", title: "Çözümü göster" },
  COZUM: { cls: "cozum", title: "Çözümü göster" },
};

const CALLOUT_RE = /^\[!([A-Za-zÇĞİÖŞÜçğıöşü]+)\][ \t]*/;

type Data = { hName?: string; hProperties?: Record<string, string | string[]> };

function transformCallouts(tree: Root) {
  visit(tree, "blockquote", (node) => {
    const first = node.children[0];
    if (first?.type !== "paragraph") return;
    const text = first.children[0];
    if (text?.type !== "text") return;
    const m = CALLOUT_RE.exec(text.value);
    if (!m) return;
    const def = CALLOUTS[m[1]!.toLocaleUpperCase("tr")];
    if (!def) return;

    // İşaretten sonra aynı satırda yazılan metin başlık olur
    const rest = text.value.slice(m[0].length);
    const nl = rest.indexOf("\n");
    const titleText = (nl === -1 ? rest : rest.slice(0, nl)).trim();
    text.value = nl === -1 ? "" : rest.slice(nl + 1);
    if (!text.value) first.children.shift();
    // remark-breaks başlık satırının sonuna bir <br> koymuş olabilir
    if (!titleText || nl === -1) {
      if (first.children[0]?.type === "break") first.children.shift();
    }
    if (first.children.length === 0) node.children.shift();

    // Çözüm kutusu <details><summary> olur: tarayıcı kendisi açıp kapatır, JavaScript gerekmez
    const isSolution = def.cls === "cozum";
    node.children.unshift({
      type: "paragraph",
      data: { hName: isSolution ? "summary" : "div", hProperties: { className: ["callout-title"] } },
      children: [{ type: "text", value: titleText || def.title }],
    });

    node.data = {
      hName: isSolution ? "details" : "aside",
      hProperties: { className: ["callout", `callout-${def.cls}`] },
    };
  });
}

// ```grafik ve ```sayidogrusu blokları: <div data-plot="…"> olarak işaretlenir, Markdown bileşeni çizer
function transformPlots(tree: Root) {
  visit(tree, "code", (node, index, parent) => {
    if (!parent || index === undefined) return;
    const lang = (node.lang ?? "").toLocaleLowerCase("tr");
    const kind = lang === "grafik" ? "graph" : lang === "sayidogrusu" || lang === "sayıdoğrusu" ? "numberline" : null;
    if (!kind) return;
    parent.children.splice(index, 1, {
      type: "paragraph",
      data: { hName: "div", hProperties: { dataPlot: kind, dataSource: node.value } } as Data,
      children: [],
    } as never);
  });
}

// ## ve ### başlıklara id: içindekiler bağlantıları ve paylaşılabilir #bölüm adresleri için
function textOf(node: { type: string; value?: string; children?: unknown[] }): string {
  if (typeof node.value === "string") return node.value;
  return (node.children ?? []).map((c) => textOf(c as never)).join("");
}

function transformHeadings(tree: Root) {
  visit(tree, "heading", (node) => {
    if (node.depth !== 2 && node.depth !== 3) return;
    const id = headingId(plainText(textOf(node)));
    node.data = { ...node.data, hProperties: { ...(node.data?.hProperties ?? {}), id } };
  });
}

export default function remarkNetle() {
  return (tree: Root) => {
    transformHeadings(tree);
    transformPlots(tree);
    transformCallouts(tree);
    visit(tree, "text", (node: Text, index, parent) => {
      if (!parent || index === undefined) return;
      const parts = split(node.value);
      if (!parts) return;
      (parent.children as PhrasingContent[]).splice(index, 1, ...parts);
      return [SKIP, index + parts.length];
    });
  };
}
