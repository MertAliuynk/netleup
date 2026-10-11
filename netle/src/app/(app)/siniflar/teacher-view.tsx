"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight, Copy, Plus, Users } from "lucide-react";

import { api } from "~/trpc/react";
import { ErrorBox, PageHeader, Skeleton, Spinner } from "~/components/ui";
import { cn } from "~/lib/utils";

export function CopyCode({ code, className }: { code: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        void navigator.clipboard.writeText(code).then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        });
      }}
      className={cn(
        "inline-flex items-center gap-2 rounded-lg border border-dashed border-line-2 bg-paper px-2.5 py-1 font-mono text-sm font-bold tracking-[0.18em] hover:border-ink-3",
        className,
      )}
      title="Kodu kopyala"
    >
      {code}
      <span className="text-xs font-sans font-semibold tracking-normal text-ink-3">
        {copied ? "Kopyalandı" : <Copy className="size-3.5" />}
      </span>
    </button>
  );
}

export function TeacherClassesView() {
  const { data } = api.classroom.mine.useQuery();
  const [creating, setCreating] = useState(false);

  return (
    <>
      <PageHeader
        title="Sınıflarım"
        description="Sınıf oluştur, kodunu öğrencilerinle paylaş, ödev ver ve kimin nerede zorlandığını gör."
        actions={
          <button onClick={() => setCreating(true)} className="btn btn-primary">
            <Plus className="size-4" strokeWidth={3} />
            Yeni sınıf
          </button>
        }
      />

      {!data ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} className="h-44" />
          ))}
        </div>
      ) : data.length === 0 ? (
        <div className="card p-8 sm:p-10">
          <h2 className="text-xl font-extrabold">İlk sınıfını oluştur</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            {[
              ["1", "Sınıf oluştur", "Örneğin \"12-A Sayısal\" ya da \"Cumartesi grubu\"."],
              ["2", "Kodu paylaş", "Her sınıfın 6 haneli bir kodu var. Öğrencilerin Sınıflarım sayfasından bu kodla katılır."],
              ["3", "Ödev ver, takip et", "Konu seç, soru sayısını ve teslim tarihini belirle. Kim çözdü, sınıf hangi şıkka düştü, hepsini gör."],
            ].map(([n, t, d]) => (
              <div key={n}>
                <div className="flex size-9 items-center justify-center rounded-lg bg-marker font-extrabold text-on-marker">
                  {n}
                </div>
                <div className="mt-3 font-bold">{t}</div>
                <p className="mt-1 text-sm text-ink-2">{d}</p>
              </div>
            ))}
          </div>
          <button onClick={() => setCreating(true)} className="btn btn-primary mt-8">
            Sınıf oluştur
          </button>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.map((c) => (
            <Link
              key={c.id}
              href={`/siniflar/${c.id}`}
              className={cn(
                "card group flex flex-col p-5 transition hover:border-line-2 hover:shadow-[0_6px_20px_-12px_rgba(26,30,41,0.25)]",
                c.archived && "opacity-60",
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="truncate text-lg font-bold">{c.name}</div>
                  {c.archived && <span className="chip mt-1">Arşivlendi</span>}
                </div>
                <ArrowRight className="size-4 shrink-0 text-ink-3 transition group-hover:translate-x-0.5 group-hover:text-ink" />
              </div>
              <div className="mt-3">
                <CopyCode code={c.code} />
              </div>
              <div className="mt-auto grid grid-cols-3 gap-2 pt-5 text-center">
                <div className="rounded-lg bg-paper py-2">
                  <div className="font-extrabold">{c.memberCount}</div>
                  <div className="text-[11px] text-ink-3">öğrenci</div>
                </div>
                <div className="rounded-lg bg-paper py-2">
                  <div className="font-extrabold">{c.activeThisWeek}</div>
                  <div className="text-[11px] text-ink-3">bu hafta aktif</div>
                </div>
                <div className="rounded-lg bg-paper py-2">
                  <div className="font-extrabold">{c.openAssignments}</div>
                  <div className="text-[11px] text-ink-3">açık ödev</div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      {creating && <CreateClassDialog onClose={() => setCreating(false)} />}
    </>
  );
}

function CreateClassDialog({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const create = api.classroom.create.useMutation({
    onSuccess: ({ id }) => router.push(`/siniflar/${id}`),
  });
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center px-4 pb-4 sm:items-center sm:pb-0">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <form
        onSubmit={(e) => {
          e.preventDefault();
          create.mutate({ name });
        }}
        className="card animate-rise relative w-full max-w-sm p-6"
      >
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-xl bg-brand-soft text-brand-dark">
            <Users className="size-5" />
          </div>
          <h2 className="text-lg font-extrabold">Yeni sınıf</h2>
        </div>
        <label htmlFor="cname" className="label mt-5">
          Sınıf adı
        </label>
        <input
          id="cname"
          autoFocus
          className="input"
          placeholder="Örn. 12-A Sayısal"
          value={name}
          minLength={2}
          maxLength={60}
          onChange={(e) => setName(e.target.value)}
        />
        {create.error && <div className="mt-3"><ErrorBox message={create.error.message} /></div>}
        <div className="mt-6 flex justify-end gap-2">
          <button type="button" onClick={onClose} className="btn btn-ghost btn-sm">
            Vazgeç
          </button>
          <button className="btn btn-primary btn-sm" disabled={create.isPending || name.trim().length < 2}>
            {create.isPending && <Spinner />}
            Oluştur
          </button>
        </div>
      </form>
    </div>
  );
}
