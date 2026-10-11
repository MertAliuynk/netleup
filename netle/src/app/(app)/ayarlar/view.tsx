"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Check } from "lucide-react";

import { api } from "~/trpc/react";
import { authClient } from "~/server/better-auth/client";
import { ErrorBox, PageHeader, Skeleton, Spinner } from "~/components/ui";
import { cn, FIELD_LABEL, formatDate } from "~/lib/utils";

const FIELDS = ["SAY", "EA", "SOZ", "DIL"] as const;
type Field = (typeof FIELDS)[number];

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section className="grid gap-6 border-b border-line py-8 first:pt-0 last:border-b-0 md:grid-cols-[260px_1fr]">
      <div>
        <h2 className="font-extrabold">{title}</h2>
        <p className="mt-1 text-sm text-ink-3">{description}</p>
      </div>
      <div className="card max-w-xl p-6">{children}</div>
    </section>
  );
}

function Saved({ show }: { show: boolean }) {
  if (!show) return null;
  return (
    <span className="animate-rise inline-flex items-center gap-1 text-sm font-bold text-ok">
      <Check className="size-4" strokeWidth={3} />
      Kaydedildi
    </span>
  );
}

export function SettingsView() {
  const router = useRouter();
  const utils = api.useUtils();
  const { data: me } = api.user.me.useQuery();
  const update = api.user.update.useMutation({
    onSuccess: () => {
      void utils.user.me.invalidate();
      void utils.stats.invalidate();
      router.refresh();
    },
  });

  const [name, setName] = useState("");
  const [field, setField] = useState<Field>("SAY");
  const [examYear, setExamYear] = useState(2027);
  const [dailyGoal, setDailyGoal] = useState(40);
  const [targetNet, setTargetNet] = useState("");
  const [savedSection, setSavedSection] = useState<string | null>(null);

  useEffect(() => {
    if (!me) return;
    setName(me.name);
    setField(me.field as Field);
    setExamYear(me.examYear);
    setDailyGoal(me.dailyGoal);
    setTargetNet(me.targetNet?.toString() ?? "");
  }, [me]);

  async function save(section: string, data: Parameters<typeof update.mutateAsync>[0]) {
    setSavedSection(null);
    await update.mutateAsync(data);
    setSavedSection(section);
    setTimeout(() => setSavedSection((s) => (s === section ? null : s)), 2500);
  }

  if (!me) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-14 w-48" />
        <Skeleton className="h-48" />
        <Skeleton className="h-64" />
      </div>
    );
  }

  const years = [2026, 2027, 2028, 2029];

  return (
    <>
      <PageHeader title="Ayarlar" />

      <Section title="Profil" description={`${formatDate(me.createdAt)} tarihinden beri üyesin.`}>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void save("profile", { name: name.trim() });
          }}
          className="space-y-4"
        >
          <div>
            <label htmlFor="name" className="label">
              Adın
            </label>
            <input
              id="name"
              className="input"
              value={name}
              minLength={2}
              maxLength={60}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div>
            <label className="label">E-posta</label>
            <input className="input bg-paper text-ink-2" value={me.email} disabled />
          </div>
          <div className="flex items-center gap-3">
            <button className="btn btn-primary btn-sm" disabled={update.isPending || name.trim().length < 2}>
              Kaydet
            </button>
            <Saved show={savedSection === "profile"} />
          </div>
        </form>
      </Section>

      <Section
        title="Hedeflerin"
        description="Panelindeki günlük hedef ve öneriler bunlara göre ayarlanır."
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void save("goals", {
              field,
              examYear,
              dailyGoal,
              targetNet: targetNet === "" ? null : Number(targetNet),
            });
          }}
          className="space-y-5"
        >
          <div>
            <span className="label">Alan</span>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {FIELDS.map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setField(f)}
                  className={cn(
                    "h-11 rounded-xl border-2 text-sm font-bold transition",
                    field === f
                      ? "border-brand bg-brand-soft text-brand-dark"
                      : "border-line text-ink-2 hover:border-line-2",
                  )}
                >
                  {FIELD_LABEL[f]}
                </button>
              ))}
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="year" className="label">
                Sınav yılı
              </label>
              <select
                id="year"
                className="input"
                value={examYear}
                onChange={(e) => setExamYear(Number(e.target.value))}
              >
                {years.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="goal" className="label">
                Günlük soru hedefi
              </label>
              <input
                id="goal"
                type="number"
                min={5}
                max={500}
                className="input"
                value={dailyGoal}
                onChange={(e) => setDailyGoal(Number(e.target.value))}
              />
            </div>
            <div>
              <label htmlFor="net" className="label">
                Hedef TYT neti
              </label>
              <input
                id="net"
                type="number"
                min={0}
                max={120}
                placeholder="Örn. 90"
                className="input"
                value={targetNet}
                onChange={(e) => setTargetNet(e.target.value)}
              />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="btn btn-primary btn-sm" disabled={update.isPending}>
              Kaydet
            </button>
            <Saved show={savedSection === "goals"} />
          </div>
          {update.error && <ErrorBox message="Kaydedilemedi. Değerleri kontrol et." />}
        </form>
      </Section>

      <PasswordSection />
    </>
  );
}

function PasswordSection() {
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [ok, setOk] = useState(false);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setOk(false);
    if (next.length < 8) {
      setError("Yeni şifren en az 8 karakter olmalı.");
      return;
    }
    setLoading(true);
    const { error } = await authClient.changePassword({
      currentPassword: current,
      newPassword: next,
      revokeOtherSessions: true,
    });
    setLoading(false);
    if (error) {
      setError(
        error.code === "INVALID_PASSWORD" ? "Mevcut şifren hatalı." : (error.message ?? "Şifre değiştirilemedi."),
      );
      return;
    }
    setCurrent("");
    setNext("");
    setOk(true);
  }

  return (
    <Section title="Şifre" description="Değiştirdiğinde diğer cihazlardaki oturumların kapanır.">
      <form onSubmit={onSubmit} className="space-y-4">
        {error && <ErrorBox message={error} />}
        <div>
          <label htmlFor="cur" className="label">
            Mevcut şifre
          </label>
          <input
            id="cur"
            type="password"
            autoComplete="current-password"
            className="input"
            value={current}
            onChange={(e) => setCurrent(e.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="new" className="label">
            Yeni şifre
          </label>
          <input
            id="new"
            type="password"
            autoComplete="new-password"
            className="input"
            placeholder="En az 8 karakter"
            value={next}
            onChange={(e) => setNext(e.target.value)}
            required
          />
        </div>
        <div className="flex items-center gap-3">
          <button className="btn btn-primary btn-sm" disabled={loading}>
            {loading && <Spinner />}
            Şifreyi değiştir
          </button>
          <Saved show={ok} />
        </div>
      </form>
    </Section>
  );
}
