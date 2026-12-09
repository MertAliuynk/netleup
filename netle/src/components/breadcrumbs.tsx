import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { abs, jsonLd } from "~/lib/seo";

/** Görünür "sayfa yolu" + Google için BreadcrumbList işaretlemesi */
export function Breadcrumbs({ items }: { items: Array<{ name: string; href: string }> }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: abs(it.href),
    })),
  };
  return (
    <>
      <nav aria-label="Sayfa yolu" className="mb-5 flex flex-wrap items-center gap-1 text-sm font-semibold text-ink-3">
        {items.map((it, i) => (
          <span key={it.href} className="flex items-center gap-1">
            {i > 0 && <ChevronRight className="size-3.5" />}
            {i < items.length - 1 ? (
              <Link href={it.href} className="hover:text-ink">
                {it.name}
              </Link>
            ) : (
              <span className="text-ink-2" aria-current="page">
                {it.name}
              </span>
            )}
          </span>
        ))}
      </nav>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(data)} />
    </>
  );
}
