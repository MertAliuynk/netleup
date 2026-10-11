import ReactMarkdown from "react-markdown";
import rehypeKatex from "rehype-katex";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";

import { cn } from "~/lib/utils";

const remarkPlugins = [remarkGfm, remarkMath];
const rehypePlugins = [[rehypeKatex, { strict: false, throwOnError: false }]] as const;

/** Markdown + LaTeX ($...$ ve $$...$$) render eder. */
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
      >
        {children}
      </ReactMarkdown>
    </span>
  );
}
