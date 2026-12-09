import Link from "next/link";

import { Logo } from "~/components/logo";
import { ThemeToggle } from "~/components/theme";
import { AuthButtons } from "~/components/auth-buttons";
import { subjectPath } from "~/lib/seo";
import { curriculum } from "../../prisma/data/curriculum";

/**
 * loggedIn verilmezse giriş durumu tarayıcıda okunur. Böylece herkese açık sayfalar
 * önbelleğe alınabilir (sunucuda çerez okunmaz).
 */
export function SiteHeader({ loggedIn }: { loggedIn?: boolean }) {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-paper/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-10">
          <Logo />
          <nav className="hidden items-center gap-7 text-[15px] font-semibold text-ink-2 md:flex">
            <Link href="/konu-anlatimi" className="hover:text-ink">
              Konu anlatımları
            </Link>
            <Link href="/#nasil-calisir" className="hover:text-ink">
              Nasıl çalışır
            </Link>
            <Link href="/#sss" className="hover:text-ink">
              Sık sorulanlar
            </Link>
          </nav>
        </div>
        <div className="flex items-center gap-1 sm:gap-2">
          <Link href="/konu-anlatimi" className="btn btn-ghost btn-sm px-2.5 md:hidden">
            Konular
          </Link>
          <ThemeToggle className="hidden sm:block" />
          {loggedIn === undefined ? (
            <AuthButtons />
          ) : loggedIn ? (
            <Link href="/panel" className="btn btn-primary btn-sm">
              Panelime git
            </Link>
          ) : (
            <>
              <Link href="/giris" className="btn btn-ghost btn-sm hidden sm:inline-flex">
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
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.2fr_1fr_1fr_0.8fr]">
        <div>
          <Logo />
          <p className="mt-3 max-w-xs text-sm text-ink-3">
            YKS'ye hazırlananlar için konu anlatımları, sınırsız soru, deneme sınavları ve eksik konu takibi.
          </p>
        </div>
        {(["TYT", "AYT"] as const).map((exam) => (
          <nav key={exam} aria-label={`${exam} konu anlatımları`}>
            <div className="mb-3 text-sm font-bold text-ink">{exam} konu anlatımları</div>
            <ul className="space-y-1.5 text-sm">
              {curriculum
                .filter((s) => s.exam === exam)
                .map((s) => (
                  <li key={s.slug}>
                    <Link href={subjectPath(s.slug)} className="text-ink-2 hover:text-ink">
                      {s.name.replace(/^(TYT|AYT) /, "")}
                    </Link>
                  </li>
                ))}
            </ul>
          </nav>
        ))}
        <nav aria-label="NetleUp">
          <div className="mb-3 text-sm font-bold text-ink">NetleUp</div>
          <ul className="space-y-1.5 text-sm">
            <li><Link href="/konu-anlatimi" className="text-ink-2 hover:text-ink">Tüm konular</Link></li>
            <li><Link href="/#nasil-calisir" className="text-ink-2 hover:text-ink">Nasıl çalışır</Link></li>
            <li><Link href="/#sss" className="text-ink-2 hover:text-ink">Sık sorulanlar</Link></li>
            <li><Link href="/giris" className="text-ink-2 hover:text-ink">Giriş yap</Link></li>
            <li><Link href="/kayit" className="text-ink-2 hover:text-ink">Kayıt ol</Link></li>
          </ul>
        </nav>
      </div>
      <div className="mx-auto max-w-6xl px-4 pb-8 text-xs text-ink-3 sm:px-6">
        © {new Date().getFullYear()} NetleUp. Sorular editörler ve yapay zekâ ile hazırlanır, yayınlanmadan önce kontrol edilir.
      </div>
    </footer>
  );
}
