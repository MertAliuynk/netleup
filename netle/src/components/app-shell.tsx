"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  BarChart3,
  BookMarked,
  BookOpen,
  ClipboardList,
  History,
  LayoutGrid,
  LogOut,
  Menu,
  PlusCircle,
  Settings,
  Shield,
  Timer,
  Users,
  X,
} from "lucide-react";

import { Logo } from "~/components/logo";
import { ThemeToggle } from "~/components/theme";
import { authClient } from "~/server/better-auth/client";
import { cn } from "~/lib/utils";

type NavItem = { href: string; label: string; icon: typeof LayoutGrid; match?: (p: string) => boolean };

const STUDENT_NAV: NavItem[] = [
  { href: "/panel", label: "Panel", icon: LayoutGrid },
  { href: "/dersler", label: "Dersler", icon: BookOpen },
  { href: "/test/olustur", label: "Test oluştur", icon: PlusCircle },
  { href: "/deneme", label: "Deneme sınavı", icon: Timer },
  { href: "/defter", label: "Yanlış defteri", icon: BookMarked },
  {
    href: "/testlerim",
    label: "Testlerim",
    icon: History,
    match: (p) => p.startsWith("/test/") && !p.startsWith("/test/olustur"),
  },
  { href: "/analiz", label: "Analiz", icon: BarChart3 },
  { href: "/siniflar", label: "Sınıflarım", icon: Users },
  { href: "/ayarlar", label: "Ayarlar", icon: Settings },
];

const TEACHER_NAV: NavItem[] = [
  { href: "/siniflar", label: "Sınıflarım", icon: Users },
  { href: "/dersler", label: "Dersler", icon: BookOpen },
  { href: "/test/olustur", label: "Test oluştur", icon: ClipboardList },
  { href: "/ayarlar", label: "Ayarlar", icon: Settings },
];

function NavLinks({ items, onNavigate }: { items: NavItem[]; onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <nav className="flex flex-col gap-0.5">
      {items.map((item) => {
        const active =
          pathname === item.href ||
          (item.href !== "/panel" && pathname.startsWith(item.href + "/")) ||
          !!item.match?.(pathname);
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={cn(
              "flex h-10 items-center gap-3 rounded-xl px-3 text-[15px] font-semibold transition",
              active
                ? "bg-brand-soft text-brand-dark"
                : "text-ink-2 hover:bg-paper-2 hover:text-ink",
            )}
          >
            <item.icon className="size-[18px]" strokeWidth={active ? 2.5 : 2} />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

function UserBox({ name, email, role }: { name: string; email: string; role: string }) {
  const router = useRouter();
  async function logout() {
    await authClient.signOut();
    router.push("/");
    router.refresh();
  }
  return (
    <div className="flex items-center gap-2.5 rounded-xl border border-line bg-surface p-2.5">
      <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-marker font-extrabold text-on-marker">
        {name.slice(0, 1).toLocaleUpperCase("tr")}
      </div>
      <div className="min-w-0 flex-1">
        <div className="truncate text-sm font-bold">{name}</div>
        <div className="truncate text-xs text-ink-3">
          {role === "teacher" ? "Öğretmen" : email}
        </div>
      </div>
      <ThemeToggle />
      <button
        onClick={logout}
        className="rounded-lg p-2 text-ink-3 hover:bg-paper-2 hover:text-ink"
        title="Çıkış yap"
        aria-label="Çıkış yap"
      >
        <LogOut className="size-4" />
      </button>
    </div>
  );
}

export function AppShell({
  user,
  children,
}: {
  user: { name: string; email: string; role: string };
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const items =
    user.role === "teacher"
      ? TEACHER_NAV
      : user.role === "admin"
        ? [...STUDENT_NAV, { href: "/yonetim", label: "Yönetim paneli", icon: Shield }]
        : STUDENT_NAV;

  useEffect(() => setOpen(false), [pathname]);

  return (
    <div className="min-h-screen lg:pl-[260px]">
      {/* Masaüstü kenar menü */}
      <aside className="fixed inset-y-0 left-0 hidden w-[260px] flex-col border-r border-line bg-paper px-4 py-5 lg:flex">
        <Logo href="/panel" className="px-2" />
        <div className="mt-7 flex-1 overflow-y-auto">
          <NavLinks items={items} />
        </div>
        <UserBox {...user} />
      </aside>

      {/* Mobil üst bar */}
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-line bg-paper/95 px-4 backdrop-blur-sm lg:hidden">
        <Logo href="/panel" />
        <div className="flex items-center">
          <ThemeToggle />
          <button
            onClick={() => setOpen(true)}
            className="rounded-lg p-2 hover:bg-paper-2"
            aria-label="Menüyü aç"
          >
            <Menu className="size-5" />
          </button>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setOpen(false)} />
          <div className="animate-rise absolute inset-y-0 right-0 flex w-[280px] flex-col bg-paper px-4 py-4">
            <div className="mb-6 flex items-center justify-between">
              <Logo href="/panel" />
              <button
                onClick={() => setOpen(false)}
                className="rounded-lg p-2 hover:bg-paper-2"
                aria-label="Menüyü kapat"
              >
                <X className="size-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">
              <NavLinks items={items} onNavigate={() => setOpen(false)} />
            </div>
            <UserBox {...user} />
          </div>
        </div>
      )}

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-8 lg:py-10">{children}</main>
    </div>
  );
}
