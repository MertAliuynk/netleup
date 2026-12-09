import { SiteFooter, SiteHeader } from "~/components/site-header";

export default function LegalLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <article className="prose-netle">{children}</article>
      </main>
      <SiteFooter />
    </>
  );
}
