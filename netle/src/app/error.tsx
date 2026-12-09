"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-start justify-center px-6 py-16">
      <p className="font-hand text-5xl text-pen">Bir şeyler ters gitti.</p>
      <h1 className="mt-4 text-2xl font-extrabold tracking-tight">Sayfa yüklenirken bir hata oluştu</h1>
      <p className="mt-2 text-ink-2">
        Çözdüğün sorular ve cevapların kaydedildi. Sayfayı yeniden denemek çoğu zaman sorunu çözer.
      </p>
      {error.digest && <p className="mt-2 font-mono text-xs text-ink-3">Hata kodu: {error.digest}</p>}
      <div className="mt-8 flex flex-wrap gap-3">
        <button onClick={reset} className="btn btn-primary">
          Tekrar dene
        </button>
        <Link href="/panel" className="btn btn-secondary">
          Panele dön
        </Link>
      </div>
    </main>
  );
}
