"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { AlertCircle, ArrowRight, Clock, ListChecks, Timer } from "lucide-react";

import { api, type RouterOutputs } from "~/trpc/react";
import { EmptyState, ErrorBox, PageHeader, Skeleton, Spinner } from "~/components/ui";
import { cn, formatDate, formatNet } from "~/lib/utils";

type Exam = RouterOutputs["exam"]["catalog"]["exams"][number];

export function ExamCatalogView() {
  const { data } = api.exam.catalog.useQuery();
  const [confirm, setConfirm] = useState<Exam | null>(null);

  if (!data) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-14 w-72" />
        <div className="grid gap-4 md:grid-cols-2">
          {[0, 1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-52" />
          ))}
        </div>
      </div>
    );
  }

  const full = data.exams.filter((e) => e.kind === "full");
  const brans = data.exams.filter((e) => e.kind === "brans");

  return (
    <>
      <PageHeader
        title="Deneme sınavı"
        description="Gerçek YKS formatında, süreli denemeler. Cevaplar sınav bitince açılır; 4 yanlış 1 doğruyu götürür."
      />

      {data.active && !data.active.expired && (
        <div className="mb-8 flex flex-col gap-3 rounded-2xl border-2 border-marker bg-marker-soft px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="font-extrabold">Devam eden bir denemen var</div>
            <div className="text-sm text-ink-2">
              {data.active.title} · süre işlemeye devam ediyor
            </div>
          </div>
          <Link href={`/deneme/${data.active.id}`} className="btn btn-primary">
            Denemeye dön
            <ArrowRight className="size-4" strokeWidth={2.5} />
          </Link>
        </div>
      )}

      <section>
        <h2 className="eyebrow mb-3">Tam denemeler</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {full.map((e) => (
            <ExamCard
              key={e.id}
              exam={e}
              recommended={e.id === "tyt" || e.id === data.recommendedAyt}
              onStart={() => setConfirm(e)}
            />
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="eyebrow mb-3">Branş denemeleri</h2>
        <div className="card divide-y divide-line">
          {brans.map((e) => (
            <div key={e.id} className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center">
              <div className="min-w-0 flex-1">
                <div className="font-bold">{e.short}</div>
                <div className="text-sm text-ink-3">{e.description}</div>
              </div>
              <Readiness exam={e} compact />
              <button
                className="btn btn-secondary btn-sm"
                disabled={!e.ready}
                onClick={() => setConfirm(e)}
              >
                Başla
              </button>
            </div>
          ))}
        </div>
      </section>

      <History />

      {confirm && <StartDialog exam={confirm} onClose={() => setConfirm(null)} />}
    </>
  );
}

function Readiness({ exam, compact }: { exam: Exam; compact?: boolean }) {
  if (exam.ready) {
    return compact ? null : (
      <span className="chip border-ok/30 bg-ok-soft text-ok-dark">Hazır</span>
    );
  }
  const missing = exam.parts.filter((p) => p.available < p.need);
  return (
    <div
      className={cn("text-xs text-ink-3", compact ? "sm:w-56 sm:text-right" : "")}
      title={missing.map((p) => `${p.name}: ${p.available}/${p.need}`).join("\n")}
    >
      <span className="inline-flex items-center gap-1 font-bold text-warn">
        <AlertCircle className="size-3.5" />
        Havuzda yeterli soru yok
      </span>
      {!compact && (
        <ul className="mt-1.5 space-y-0.5">
          {missing.slice(0, 4).map((p) => (
            <li key={p.subject}>
              {p.name}: {p.available}/{p.need}
            </li>
          ))}
          {missing.length > 4 && <li>+{missing.length - 4} ders daha</li>}
        </ul>
      )}
    </div>
  );
}

function ExamCard({
  exam,
  recommended,
  onStart,
}: {
  exam: Exam;
  recommended: boolean;
  onStart: () => void;
}) {
  return (
    <div className="card flex flex-col p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-2xl font-extrabold tracking-tight">{exam.short}</div>
          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink-3">
            <span className="inline-flex items-center gap-1">
              <ListChecks className="size-4" />
              {exam.questionCount} soru
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="size-4" />
              {exam.durationMin} dakika
            </span>
          </div>
        </div>
        {recommended && <span className="chip border-brand/30 bg-brand-soft text-brand-dark">Senin alanın</span>}
      </div>

      <div className="mt-5 space-y-1.5">
        {exam.sections.map((s) => (
          <div key={s.name} className="flex items-center justify-between text-sm">
            <span className="text-ink-2">{s.name}</span>
            <span className="font-bold tabular-nums">{s.count}</span>
          </div>
        ))}
      </div>

      <div className="mt-auto flex items-end justify-between gap-3 pt-6">
        <Readiness exam={exam} />
        <button className="btn btn-primary" disabled={!exam.ready} onClick={onStart}>
          Başla
        </button>
      </div>
    </div>
  );
}

function StartDialog({ exam, onClose }: { exam: Exam; onClose: () => void }) {
  const router = useRouter();
  const utils = api.useUtils();
  const start = api.exam.start.useMutation({
    onSuccess: ({ testId }) => {
      void utils.exam.catalog.invalidate();
      router.push(`/deneme/${testId}`);
    },
  });

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center px-4 pb-4 sm:items-center sm:pb-0">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="card animate-rise relative w-full max-w-md p-6">
        <div className="flex items-center gap-3">
          <div className="flex size-11 items-center justify-center rounded-xl bg-marker text-on-marker">
            <Timer className="size-5" strokeWidth={2.5} />
          </div>
          <div>
            <h2 className="text-lg font-extrabold">{exam.name}</h2>
            <p className="text-sm text-ink-3">
              {exam.questionCount} soru · {exam.durationMin} dakika
            </p>
          </div>
        </div>
        <ul className="mt-5 space-y-2.5 text-[15px] text-ink-2">
          <li>• Süre başladığı anda işlemeye başlar; sayfayı kapatsan da durmaz.</li>
          <li>• Sınav boyunca doğru cevaplar gösterilmez. Cevaplarını istediğin kadar değiştirebilirsin.</li>
          <li>• Süre dolduğunda sınav otomatik olarak biter.</li>
          <li>• Net hesabında 4 yanlış 1 doğruyu götürür. Emin olmadığın soruyu boş bırakmak bir strateji olabilir.</li>
        </ul>
        {start.error && <div className="mt-4"><ErrorBox message={start.error.message} /></div>}
        <div className="mt-6 flex justify-end gap-2">
          <button onClick={onClose} className="btn btn-ghost btn-sm">
            Vazgeç
          </button>
          <button
            className="btn btn-primary btn-sm"
            disabled={start.isPending}
            onClick={() => start.mutate({ examId: exam.id })}
          >
            {start.isPending && <Spinner />}
            Sınavı başlat
          </button>
        </div>
      </div>
    </div>
  );
}

function History() {
  const { data } = api.exam.history.useQuery();
  const types = useMemo(() => [...new Set((data ?? []).map((d) => d.title))], [data]);
  const [type, setType] = useState<string | null>(null);
  const current = type ?? types[types.length - 1] ?? null;

  if (!data) return null;

  return (
    <section className="mt-10">
      <h2 className="eyebrow mb-3">Denemelerin</h2>
      {data.length === 0 ? (
        <EmptyState title="Henüz deneme çözmedin">
          İlk denemeni çözdüğünde netlerin burada grafik olarak görünecek.
        </EmptyState>
      ) : (
        <>
          {types.length > 1 && (
            <div className="mb-3 flex flex-wrap gap-2">
              {types.map((t) => (
                <button
                  key={t}
                  onClick={() => setType(t)}
                  className={cn(
                    "h-8 rounded-lg px-3 text-sm font-bold transition",
                    t === current ? "bg-ink text-paper" : "border border-line bg-surface text-ink-2",
                  )}
                >
                  {t}
                </button>
              ))}
            </div>
          )}
          {current && <NetChart points={data.filter((d) => d.title === current)} />}

          <div className="card mt-4 divide-y divide-line">
            {[...data].reverse().map((d) => (
              <Link
                key={d.id}
                href={`/test/${d.id}/sonuc`}
                className="flex flex-col gap-2 px-5 py-3.5 hover:bg-paper sm:flex-row sm:items-center"
              >
                <div className="min-w-0 flex-1">
                  <div className="font-semibold">{d.title}</div>
                  <div className="text-xs text-ink-3">{formatDate(d.createdAt)}</div>
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink-2">
                  {d.sections.map((s) => (
                    <span key={s.name}>
                      {s.name}: <b className="text-ink">{formatNet(s.net)}</b>
                    </span>
                  ))}
                </div>
                <div className="text-lg font-extrabold sm:w-20 sm:text-right">{formatNet(d.net)}</div>
              </Link>
            ))}
          </div>
        </>
      )}
    </section>
  );
}

function NetChart({ points }: { points: RouterOutputs["exam"]["history"] }) {
  const W = 640;
  const H = 180;
  const P = 28;
  if (points.length === 0) return null;
  const max = Math.max(...points.map((p) => p.total));
  const y = (net: number) => H - P - (Math.max(0, net) / max) * (H - 2 * P);
  const x = (i: number) => (points.length === 1 ? W / 2 : P + (i / (points.length - 1)) * (W - 2 * P));
  const path = points.map((p, i) => `${i ? "L" : "M"}${x(i)},${y(p.net)}`).join(" ");
  const best = Math.max(...points.map((p) => p.net));

  return (
    <div className="card p-5">
      <div className="mb-2 flex items-baseline justify-between text-sm">
        <span className="font-bold">Net gelişimi</span>
        <span className="text-ink-3">
          En iyi: <b className="text-ink">{formatNet(best)}</b> / {max}
        </span>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="h-44 w-full" role="img" aria-label="Deneme netleri grafiği">
        {[0.25, 0.5, 0.75, 1].map((f) => (
          <line
            key={f}
            x1={P}
            x2={W - P}
            y1={y(max * f)}
            y2={y(max * f)}
            className="stroke-line"
            strokeDasharray="3 4"
          />
        ))}
        <path d={path} fill="none" className="stroke-brand" strokeWidth={3} strokeLinejoin="round" strokeLinecap="round" />
        {points.map((p, i) => (
          <g key={p.id}>
            <circle cx={x(i)} cy={y(p.net)} r={5} className="fill-surface stroke-brand" strokeWidth={3} />
            <text x={x(i)} y={y(p.net) - 12} textAnchor="middle" className="fill-ink text-[12px] font-bold">
              {formatNet(p.net)}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
