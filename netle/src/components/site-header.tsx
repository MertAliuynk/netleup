import Link from "next/link";

import { Logo } from "~/components/logo";
import { ThemeToggle } from "~/components/theme";

export function SiteHeader({ loggedIn }: { loggedIn: boolean }) {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-paper/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-10">
          <Logo />
          <nav className="hidden items-center gap-7 text-[15px] font-semibold text-ink-2 md:flex">
            <a href="#nasil-calisir" className="hover:text-ink">
              Nasıl çalışır
            </a>
            <a href="#dersler" className="hover:text-ink">
              Dersler
            </a>
            <a href="#sss" className="hover:text-ink">
              Sık sorulanlar
            </a>
          </nav>
        </div>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          {loggedIn ? (
            <Link href="/panel" className="btn btn-primary btn-sm">
              Panelime git
            </Link>
          ) : (
            <>
              <Link href="/giris" className="btn btn-ghost btn-sm">
                Giriş yap
              </Link>
              <Link href="/kayit" className="btn btn-primary btn-sm">
                Ücretsiz başla
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <Logo />
          <p className="mt-2 text-sm text-ink-3">
            YKS'ye hazırlanan öğrenciler için soru bankası ve çalışma takibi.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-ink-2">
          <a href="#nasil-calisir" className="hover:text-ink">
            Nasıl çalışır
          </a>
          <a href="#sss" className="hover:text-ink">
            SSS
          </a>
          <Link href="/giris" className="hover:text-ink">
            Giriş yap
          </Link>
          <Link href="/kayit" className="hover:text-ink">
            Kayıt ol
          </Link>
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-4 pb-8 text-xs text-ink-3 sm:px-6">
        © {new Date().getFullYear()} Netle. Sorular yapay zekâ ile üretilir ve
        yayınlanmadan önce otomatik olarak kontrol edilir.
      </div>
    </footer>
  );
}
