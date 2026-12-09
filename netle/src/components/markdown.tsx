import "katex/contrib/mhchem"; // kimya: \ce{2H2 + O2 -> 2H2O}

import ReactMarkdown, { type Components } from "react-markdown";
import rehypeKatex from "rehype-katex";
import remarkBreaks from "remark-breaks";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";

import remarkNetle from "~/lib/remark-netle";
import { cn } from "~/lib/utils";
import { FunctionGraph, NumberLine } from "~/components/plots";

// remark-breaks: tek satır atlama da alt satıra geçsin (şiirler, dizeler, numaralı cümleler).
const remarkPlugins = [remarkGfm, remarkMath, remarkBreaks, remarkNetle];
const rehypePlugins = [[rehypeKatex, { strict: false, throwOnError: false }]] as const;

// ```grafik / ```sayidogrusu blokları remark-netle tarafından <div data-plot> olarak işaretlenir
const components: Components = {
  div({ node: _node, ...props }) {
    const p = props as Record<string, string | undefined>;
    if (p["data-plot"] === "graph") return <FunctionGraph source={p["data-source"] ?? ""} />;
    if (p["data-plot"] === "numberline") return <NumberLine source={p["data-source"] ?? ""} />;
    return <div {...props} />;
  },
};

/** Markdown + LaTeX ($...$ ve $$...$$) + Netle soru eklentilerini render eder. */
export function Markdown({
  children,
  className,
}: {
  children: string;
  className?: string;
}) {
  return (
    <div className={cn("prose-netle", className)}>
      <ReactMarkdown
        remarkPlugins={remarkPlugins}
        rehypePlugins={rehypePlugins as never}
        components={components}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}

/** Şıklar gibi tek satırlık metinler için: paragraf sarmalayıcısı olmadan. */
export function InlineMarkdown({
  children,
  className,
}: {
  children: string;
  className?: string;
}) {
  return (
    <span className={cn("inline-md", className)}>
      <ReactMarkdown
        remarkPlugins={remarkPlugins}
        rehypePlugins={rehypePlugins as never}
        components={components}
      >
        {children}
      </ReactMarkdown>
    </span>
  );
}

/**
 * Soru gövdesi: varsa ortak paragraf (çerçeveli) ve soru kökü.
 * Öğrenci ekranı, sonuç sayfası, defter ve yönetim önizlemesi aynı bileşeni kullanır.
 */
export function QuestionBody({
  passage,
  stem,
  className,
}: {
  passage?: string | null;
  stem: string;
  className?: string;
}) {
  return (
    <div className={className}>
      {passage && (
        <div className="mb-5 rounded-xl border border-line bg-paper px-5 py-4">
          <Markdown className="prose-question">{passage}</Markdown>
        </div>
      )}
      <Markdown className="prose-question">{stem}</Markdown>
    </div>
  );
}
