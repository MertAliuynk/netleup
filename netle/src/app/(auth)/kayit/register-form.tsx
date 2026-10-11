"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { authClient } from "~/server/better-auth/client";
import { api } from "~/trpc/react";
import { ErrorBox, Spinner } from "~/components/ui";
import { cn, FIELD_LABEL } from "~/lib/utils";

const FIELDS = ["SAY", "EA", "SOZ", "DIL"] as const;

export function RegisterForm() {
  const router = useRouter();
  const updateProfile = api.user.update.useMutation();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [field, setField] = useState<(typeof FIELDS)[number]>("SAY");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (password.length < 8) {
      setError("Şifren en az 8 karakter olmalı.");
      return;
    }
    setLoading(true);
    const { error } = await authClient.signUp.email({
      name: name.trim(),
      email: email.trim(),
      password,
    });
    if (error) {
      setLoading(false);
      setError(
        error.code === "USER_ALREADY_EXISTS" ||
          error.code === "USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL"
          ? "Bu e-posta ile zaten bir hesap var. Giriş yapmayı dene."
          : (error.message ?? "Kayıt olunamadı. Tekrar dene."),
      );
      return;
    }
    try {
      await updateProfile.mutateAsync({ field });
    } catch {
      // Alan seçimi ayarlardan da değiştirilebilir, kaydı engellemeyelim.
    }
    router.push("/panel");
    router.refresh();
  }

  return (
    <>
      <h1 className="text-[30px] font-extrabold tracking-tight">Hesabını oluştur</h1>
      <p className="mt-2 text-ink-2">Ücretsiz. 30 saniye sürer.</p>

      <form onSubmit={onSubmit} className="mt-8 space-y-4">
        {error && <ErrorBox message={error} />}
        <div>
          <label htmlFor="name" className="label">
            Adın
          </label>
          <input
            id="name"
            autoComplete="given-name"
            required
            minLength={2}
            className="input"
            placeholder="Adın"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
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
          <label htmlFor="password" className="label">
            Şifre
          </label>
          <input
            id="password"
            type="password"
            autoComplete="new-password"
            required
            minLength={8}
            className="input"
            placeholder="En az 8 karakter"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <div>
          <span className="label">Alanın</span>
          <div className="grid grid-cols-4 gap-2">
            {FIELDS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setField(f)}
                className={cn(
                  "h-11 rounded-xl border-2 text-sm font-bold transition",
                  field === f
                    ? "border-brand bg-brand-soft text-brand-dark"
                    : "border-line bg-surface text-ink-2 hover:border-line-2",
                )}
              >
                {f === "SOZ" ? "SÖZ" : f === "DIL" ? "DİL" : f}
              </button>
            ))}
          </div>
          <p className="mt-1.5 text-xs text-ink-3">{FIELD_LABEL[field]}. Sonradan değiştirebilirsin.</p>
        </div>
        <button type="submit" className="btn btn-primary w-full" disabled={loading}>
          {loading && <Spinner />}
          Hesabımı oluştur
        </button>
      </form>

      <p className="mt-8 text-center text-[15px] text-ink-2">
        Zaten hesabın var mı?{" "}
        <Link href="/giris" className="font-bold text-brand hover:underline">
          Giriş yap
        </Link>
      </p>
    </>
  );
}
