"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

import { authClient } from "~/server/better-auth/client";
import { ErrorBox, Spinner } from "~/components/ui";

export function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const { error } = await authClient.signIn.email({
      email: email.trim(),
      password,
      rememberMe: true,
    });
    setLoading(false);
    if (error) {
      setError(
        error.status === 401
          ? "E-posta ya da şifre hatalı."
          : (error.message ?? "Giriş yapılamadı. Tekrar dene."),
      );
      return;
    }
    const next = params.get("next");
    router.push(next?.startsWith("/") ? next : "/panel");
    router.refresh();
  }

  return (
    <>
      <h1 className="text-[30px] font-extrabold tracking-tight">Tekrar hoş geldin</h1>
      <p className="mt-2 text-ink-2">Kaldığın yerden devam et.</p>

      <form onSubmit={onSubmit} className="mt-8 space-y-4">
        {error && <ErrorBox message={error} />}
        <div>
          <label htmlFor="email" className="label">
            E-posta
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            required
            className="input"
            placeholder="ornek@mail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <div className="mb-1.5 flex items-baseline justify-between">
            <label htmlFor="password" className="label mb-0">
              Şifre
            </label>
            <Link href="/sifremi-unuttum" className="text-sm font-semibold text-brand hover:underline">
              Şifremi unuttum
            </Link>
          </div>
          <div className="relative">
            <input
              id="password"
              type={show ? "text" : "password"}
              autoComplete="current-password"
              required
              className="input pr-11"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="button"
              onClick={() => setShow((s) => !s)}
              className="absolute top-1/2 right-2 -translate-y-1/2 rounded-lg p-1.5 text-ink-3 hover:bg-paper-2 hover:text-ink"
              aria-label={show ? "Şifreyi gizle" : "Şifreyi göster"}
            >
              {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
            </button>
          </div>
        </div>
        <button type="submit" className="btn btn-primary w-full" disabled={loading}>
          {loading && <Spinner />}
          Giriş yap
        </button>
      </form>

      <p className="mt-8 text-center text-[15px] text-ink-2">
        Hesabın yok mu?{" "}
        <Link href="/kayit" className="font-bold text-brand hover:underline">
          Ücretsiz kayıt ol
        </Link>
      </p>
    </>
  );
}
