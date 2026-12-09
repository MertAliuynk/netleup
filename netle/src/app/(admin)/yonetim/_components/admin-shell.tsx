"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { LogoMark } from "~/components/logo";
import { ThemeToggle } from "~/components/theme";
import { cn } from "~/lib/utils";

const NAV = [
  { href: "/yonetim", label: "Genel bakış", exact: true },
  { href: "/yonetim/sorular", label: "Sorular" },
  { href: "/yonetim/metinler", label: "Ortak metinler" },
  { href: "/yonetim/konular", label: "Konular" },
  { href: "/yonetim/bildirimler", label: "Bildirimler" },
];

export function AdminShell({
  name,
  openReports,
  children,
}: {
  name: string;
  openReports: number;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-30 border-b border-line bg-surface">
        <div className="mx-auto flex h-14 max-w-[1500px] items-center gap-3 px-4 sm:gap-6 sm:px-6">
          <Link href="/yonetim" className="flex items-center gap-2">
            <LogoMark className="size-7" />
            <span className="hidden text-lg font-extrabold tracking-tight sm:inline">netle<span className="text-brand">up</span></span>
            <span className="hidden rounded-md bg-ink px-1.5 py-0.5 text-[11px] font-bold text-paper sm:inline">YÖNETİM</span>
          </Link>
          <nav className="flex min-w-0 flex-1 gap-1 overflow-x-auto">
            {NAV.map((n) => {
              const active = n.exact ? pathname === n.href : pathname.startsWith(n.href);
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  className={cn(
                    "relative shrink-0 rounded-lg px-3 py-1.5 text-sm font-bold whitespace-nowrap transition",
                    active ? "bg-brand-soft text-brand-dark" : "text-ink-2 hover:bg-paper-2 hover:text-ink",
                  )}
                >
                  {n.label}
                  {n.href === "/yonetim/bildirimler" && openReports > 0 && (
                    <span className="ml-1.5 rounded-full bg-bad px-1.5 py-0.5 text-[10px] font-extrabold text-white">
                      {openReports}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
          <Link href="/panel" className="shrink-0 rounded-lg p-2 text-ink-3 hover:bg-paper-2 sm:hidden" aria-label="Siteye dön">
            <ArrowLeft className="size-4" />
          </Link>
          <div className="hidden items-center gap-1 sm:flex">
            <span className="mr-2 text-sm text-ink-3">{name}</span>
            <ThemeToggle />
            <Link href="/panel" className="btn btn-ghost btn-sm">
              <ArrowLeft className="size-4" />
              Siteye dön
            </Link>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-[1500px] px-4 py-8 sm:px-6">{children}</main>
    </div>
  );
}
