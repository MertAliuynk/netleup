"use client";

import Link from "next/link";
import { useState } from "react";

import { authClient } from "~/server/better-auth/client";
import { ErrorBox, Spinner } from "~/components/ui";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const { error } = await authClient.requestPasswordReset({ email: email.trim(), redirectTo: "/sifre-sifirla" });
    setLoading(false);
    // Güvenlik: e-posta kayıtlı olsun olmasın aynı mesaj gösterilir
    if (error && error.status !== 404) {
      setError(error.message ?? "Bir sorun oluştu, biraz sonra tekrar dene.");
      return;
    }
    setSent(true);
  }

  return (
    <>
      <h1 className="text-[30px] font-extrabold tracking-tight">Şifreni mi unuttun?</h1>
      {sent ? (
        <div className="mt-6 rounded-xl bg-ok-soft px-4 py-4 text-[15px] text-ink">
          Bu e-posta adresiyle bir hesap varsa şifre sıfırlama bağlantısı gönderdik. Gelen kutunu (ve gereksiz klasörünü)
          kontrol et. Bağlantı 1 saat geçerli.
        </div>
      ) : (
        <>
          <p className="mt-2 text-ink-2">E-posta adresini yaz, sana şifreni yenilemen için bir bağlantı gönderelim.</p>
          <form onSubmit={onSubmit} className="mt-8 space-y-4">
            {error && <ErrorBox message={error} />}
            <div>
              <label htmlFor="email" className="label">E-posta</label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                required
                className="input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <button className="btn btn-primary w-full" disabled={loading}>
              {loading && <Spinner />}
              Bağlantı gönder
            </button>
          </form>
        </>
      )}
      <p className="mt-8 text-center text-[15px] text-ink-2">
        <Link href="/giris" className="font-bold text-brand hover:underline">Girişe dön</Link>
      </p>
    </>
  );
}
