import Link from "next/link";

import { cn } from "~/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={cn("size-8", className)} aria-hidden>
      <rect width="32" height="32" rx="8" fill="#2756c9" />
      <path
        d="M9 23V9.5h3.6l6.8 8.6V9.5H23V23h-3.5l-6.9-8.7V23z"
        fill="#fff"
      />
      <rect x="7" y="25" width="18" height="2.6" rx="1.3" fill="#ffd84a" />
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
    <Link
      href={href}
      className={cn("inline-flex items-center gap-2", className)}
      aria-label="Netle ana sayfa"
    >
      <LogoMark />
      <span className="text-[22px] font-extrabold tracking-tight text-ink">
        netle
      </span>
    </Link>
  );
}
