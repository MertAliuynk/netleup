import { SiteFooter, SiteHeader } from "~/components/site-header";

export default function PublicLessonsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">{children}</main>
      <SiteFooter />
    </>
  );
}
