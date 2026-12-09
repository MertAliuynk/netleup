import Link from "next/link";

import { cn } from "~/lib/utils";

/** "n" harfi ve sağ üstte yukarı bakan sarı ok: netini yükselt */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={cn("size-8", className)} aria-hidden>
      <rect width="32" height="32" rx="8" fill="#2756c9" />
      <path d="M8 25V12h3.5v1.7c.9-1.3 2.4-2 4.2-2 3.2 0 5 2 5 5.5V25h-3.6v-7.2c0-1.9-.9-2.9-2.6-2.9-1.8 0-3 1.2-3 3.3V25z" fill="#fff" />
      <path d="M21.5 9.5 25 6l3.5 3.5" fill="none" stroke="#ffd84a" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Logo({
  href = "/",
  className,
}: {
  href?: string;
  className?: string;
}) {
  return (
    <Link href={href} className={cn("inline-flex items-center gap-2", className)} aria-label="NetleUp ana sayfa">
      <LogoMark />
      <span className="text-[22px] leading-none font-extrabold tracking-tight text-ink">
        netle<span className="text-brand">up</span>
      </span>
    </Link>
  );
}
