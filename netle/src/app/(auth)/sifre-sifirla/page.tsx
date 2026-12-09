"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";

import { authClient } from "~/server/better-auth/client";
import { ErrorBox, Spinner } from "~/components/ui";

function ResetForm() {
  const params = useSearchParams();
  const router = useRouter();
  const token = params.get("token");
  const linkError = params.get("error");
  const [password, setPassword] = useState("");
  const [again, setAgain] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  if (!token || linkError) {
    return (
      <>
        <h1 className="text-[30px] font-extrabold tracking-tight">Bağlantı geçersiz</h1>
        <p className="mt-2 text-ink-2">Şifre sıfırlama bağlantısının süresi dolmuş ya da daha önce kullanılmış.</p>
        <Link href="/sifremi-unuttum" className="btn btn-primary mt-8 w-full">Yeni bağlantı iste</Link>
      </>
    );
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (password.length < 8) return setError("Şifren en az 8 karakter olmalı.");
    if (password !== again) return setError("Şifreler aynı değil.");
    setLoading(true);
    const { error } = await authClient.resetPassword({ newPassword: password, token: token! });
    setLoading(false);
    if (error) {
      setError(error.message ?? "Şifre değiştirilemedi. Bağlantının süresi dolmuş olabilir.");
      return;
    }
    setDone(true);
    setTimeout(() => router.push("/giris"), 1500);
  }

  return (
    <>
      <h1 className="text-[30px] font-extrabold tracking-tight">Yeni şifreni belirle</h1>
      {done ? (
        <p className="mt-6 rounded-xl bg-ok-soft px-4 py-4 text-[15px]">Şifren değişti. Giriş sayfasına yönlendiriliyorsun…</p>
      ) : (
        <form onSubmit={onSubmit} className="mt-8 space-y-4">
          {error && <ErrorBox message={error} />}
          <div>
            <label htmlFor="pw" className="label">Yeni şifre</label>
            <input id="pw" type="password" autoComplete="new-password" className="input" placeholder="En az 8 karakter" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          <div>
            <label htmlFor="pw2" className="label">Yeni şifre (tekrar)</label>
            <input id="pw2" type="password" autoComplete="new-password" className="input" value={again} onChange={(e) => setAgain(e.target.value)} required />
          </div>
          <button className="btn btn-primary w-full" disabled={loading}>
            {loading && <Spinner />}
            Şifremi değiştir
          </button>
        </form>
      )}
    </>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense>
      <ResetForm />
    </Suspense>
  );
}
