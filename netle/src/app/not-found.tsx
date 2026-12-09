import Link from "next/link";

import { Logo } from "~/components/logo";

export const metadata = { title: "Sayfa bulunamadı", robots: { index: false } };

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col items-start justify-center px-6 py-16">
      <Logo />
      <p className="mt-10 font-hand text-5xl text-pen">Hmm, bu sayfa yok.</p>
      <h1 className="mt-4 text-2xl font-extrabold tracking-tight">Aradığın sayfayı bulamadık</h1>
      <p className="mt-2 text-ink-2">
        Bağlantı eskimiş ya da yanlış yazılmış olabilir. Konu anlatımlarına göz atabilir ya da panele dönebilirsin.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/konu-anlatimi" className="btn btn-primary">
          Konu anlatımları
        </Link>
        <Link href="/panel" className="btn btn-secondary">
          Panele dön
        </Link>
      </div>
    </main>
  );
}
