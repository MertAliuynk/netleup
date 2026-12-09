"use client";

import Link from "next/link";

import { authClient } from "~/server/better-auth/client";

/** Giriş durumu tarayıcıda okunur; sunucu sayfayı herkes için aynı (önbelleklenebilir) üretir. */
export function AuthButtons() {
  const { data, isPending } = authClient.useSession();
  if (!isPending && data?.user) {
    return (
      <Link href="/panel" className="btn btn-primary btn-sm">
        Panelime git
      </Link>
    );
  }
  return (
    <>
      <Link href="/giris" className="btn btn-ghost btn-sm hidden sm:inline-flex">
        Giriş yap
      </Link>
      <Link href="/kayit" className="btn btn-primary btn-sm">
        Ücretsiz başla
      </Link>
    </>
  );
}
