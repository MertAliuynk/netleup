"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Check, X } from "lucide-react";

import { api } from "~/trpc/react";
import { EmptyState, PageHeader, Skeleton } from "~/components/ui";
import { subjectColor } from "~/components/subject-colors";
import {
  MutationOverlay,
  useCreateTest,
  useCreateWeakTest,
} from "~/components/start-test";
import { cn } from "~/lib/utils";

const COUNTS = [5, 10, 20, 40];
const DIFFICULTIES = [
  { value: undefined, label: "Karışık" },
  { value: 1, label: "Kolay" },
  { value: 2, label: "Orta" },
  { value: 3, label: "Zor" },
] as const;

type Difficulty = (typeof DIFFICULTIES)[number]["value"];

function Segmented<T>({
  options,
  value,
  onChange,
}: {
  options: ReadonlyArray<{ value: T; label: string }>;
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => (
        <button
          key={o.label}
          type="button"
          onClick={() => onChange(o.value)}
          className={cn(
            "h-10 min-w-[72px] rounded-xl border-2 px-4 text-sm font-bold transition",
            value === o.value
              ? "border-brand bg-brand-soft text-brand-dark"
              : "border-line bg-surface text-ink-2 hover:border-line-2",
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <section className="card p-6">
      <div className="mb-4 flex items-center gap-3">
        <span className="flex size-7 items-center justify-center rounded-lg bg-ink text-sm font-extrabold text-paper">
          {n}
        </span>
        <h2 className="text-lg font-extrabold">{title}</h2>
      </div>
      {children}
    </section>
  );
}

export function CreateTestView() {
  const params = useSearchParams();
  const [tab, setTab] = useState<"topics" | "weak">(
    params.get("mod") === "eksik" ? "weak" : "topics",
  );

  return (
    <>
      <PageHeader
        title="Test oluştur"
        description="Konuları sen seç ya da eksik konularına göre hazırlayalım."
      />
      <div className="mb-6 inline-flex rounded-xl border border-line bg-surface p-1">
        {(
          [
            ["topics", "Konu seçerek"],
            ["weak", "Eksiklerime göre"],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={cn(
              "h-9 rounded-lg px-4 text-sm font-bold transition",
              tab === key ? "bg-ink text-paper" : "text-ink-2 hover:text-ink",
            )}
          >
            {label}
          </button>
        ))}
      </div>
      {tab === "topics" ? (
        <TopicPicker initialSubject={params.get("ders")} />
      ) : (
        <WeakPicker />
      )}
    </>
  );
}

function TopicPicker({ initialSubject }: { initialSubject: string | null }) {
  const subjects = api.content.subjects.useQuery();
  const [subjectSlug, setSubjectSlug] = useState<string | null>(initialSubject);
  const subject = api.content.subject.useQuery(
    { slug: subjectSlug ?? "" },
    { enabled: !!subjectSlug },
  );
  const [selected, setSelected] = useState<Map<string, string>>(new Map());
  const [count, setCount] = useState(10);
  const [difficulty, setDifficulty] = useState<Difficulty>(undefined);
  const create = useCreateTest();

  useEffect(() => {
    if (!subjectSlug && subjects.data?.[0]) setSubjectSlug(subjects.data[0].slug);
  }, [subjects.data, subjectSlug]);

  function toggle(id: string, name: string) {
    setSelected((prev) => {
      const next = new Map(prev);
      if (next.has(id)) next.delete(id);
      else next.set(id, name);
      return next;
    });
  }

  const topics = subject.data?.topics ?? [];
  const allSelected = topics.length > 0 && topics.every((t) => selected.has(t.id));

  function toggleAll() {
    setSelected((prev) => {
      const next = new Map(prev);
      if (allSelected) topics.forEach((t) => next.delete(t.id));
      else topics.forEach((t) => next.set(t.id, t.name));
      return next;
    });
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
      <MutationOverlay m={create} />
      <div className="space-y-5">
        <Step n={1} title="Ders">
          {!subjects.data ? (
            <Skeleton className="h-24" />
          ) : (
            <div className="flex flex-wrap gap-2">
              {subjects.data.map((s) => {
                const c = subjectColor(s.color);
                const active = s.slug === subjectSlug;
                return (
                  <button
                    key={s.slug}
                    onClick={() => setSubjectSlug(s.slug)}
                    className={cn(
                      "flex h-10 items-center gap-2 rounded-xl border-2 px-3.5 text-sm font-bold transition",
                      active
                        ? "border-ink bg-ink text-paper"
                        : "border-line bg-surface text-ink-2 hover:border-line-2",
                    )}
                  >
                    <span className={cn("size-2 rounded-full", c.dot)} />
                    {s.name}
                  </button>
                );
              })}
            </div>
          )}
        </Step>

        <Step n={2} title="Konular">
          {!subject.data ? (
            <Skeleton className="h-64" />
          ) : (
            <>
              <div className="mb-3 flex items-center justify-between">
                <span className="text-sm text-ink-3">{subject.data.name}</span>
                <button onClick={toggleAll} className="text-sm font-bold text-brand hover:underline">
                  {allSelected ? "Seçimi kaldır" : "Tümünü seç"}
                </button>
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                {topics.map((t) => {
                  const on = selected.has(t.id);
                  return (
                    <button
                      key={t.id}
                      onClick={() => toggle(t.id, t.name)}
                      className={cn(
                        "flex items-center gap-3 rounded-xl border-2 px-3 py-2.5 text-left transition",
                        on ? "border-brand bg-brand-soft" : "border-line hover:border-line-2",
                      )}
                    >
                      <span
                        className={cn(
                          "flex size-5 shrink-0 items-center justify-center rounded-md border-2",
                          on ? "border-brand bg-brand text-white" : "border-line-2 bg-surface",
                        )}
                      >
                        {on && <Check className="size-3.5" strokeWidth={3.5} />}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[15px] font-semibold">{t.name}</span>
                        {(t.accuracy !== null || t.weak) && (
                          <span className="text-xs text-ink-3">
                            {t.accuracy !== null && `%${t.accuracy} başarı`}
                            {t.weak && <span className="ml-1.5 font-bold text-bad">· eksik</span>}
                          </span>
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </Step>

        <Step n={3} title="Soru sayısı ve zorluk">
          <div className="space-y-5">
            <div>
              <div className="label">Soru sayısı</div>
              <Segmented
                options={COUNTS.map((n) => ({ value: n, label: String(n) }))}
                value={count}
                onChange={setCount}
              />
            </div>
            <div>
              <div className="label">Zorluk</div>
              <Segmented options={DIFFICULTIES} value={difficulty} onChange={setDifficulty} />
            </div>
          </div>
        </Step>
      </div>

      <aside className="lg:sticky lg:top-8 lg:self-start">
        <div className="card p-5">
          <h2 className="font-extrabold">Özet</h2>
          <div className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-ink-2">Soru</span>
              <span className="font-bold">{count}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-ink-2">Zorluk</span>
              <span className="font-bold">
                {DIFFICULTIES.find((d) => d.value === difficulty)?.label}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-ink-2">Konu</span>
              <span className="font-bold">{selected.size}</span>
            </div>
          </div>

          {selected.size > 0 && (
            <div className="mt-4 flex max-h-48 flex-wrap gap-1.5 overflow-y-auto border-t border-line pt-4">
              {[...selected.entries()].map(([id, name]) => (
                <span key={id} className="chip gap-1 py-1 pr-1">
                  {name}
                  <button
                    onClick={() => toggle(id, name)}
                    className="rounded-full p-0.5 hover:bg-paper-2"
                    aria-label={`${name} konusunu çıkar`}
                  >
                    <X className="size-3" />
                  </button>
                </span>
              ))}
            </div>
          )}

          <button
            className="btn btn-primary mt-5 w-full"
            disabled={selected.size === 0 || create.isPending}
            onClick={() =>
              create.mutate({ topicIds: [...selected.keys()], count, difficulty })
            }
          >
            Testi oluştur
          </button>
          {selected.size === 0 && (
            <p className="mt-2 text-center text-xs text-ink-3">En az bir konu seç.</p>
          )}
          {create.error && (
            <p className="mt-2 text-sm font-medium text-bad">{create.error.message}</p>
          )}
        </div>
      </aside>
    </div>
  );
}

function WeakPicker() {
  const { data } = api.stats.dashboard.useQuery();
  const [count, setCount] = useState(20);
  const create = useCreateWeakTest();

  if (!data) return <Skeleton className="h-64" />;

  if (data.weak.length === 0) {
    return (
      <EmptyState title="Henüz eksik konu tespit edilmedi">
        Bir konuda en az 4 soru çözdüğünde ve başarı oranın %60'ın altında kaldığında o konu
        burada listelenir. Önce birkaç konu testi çöz.
      </EmptyState>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
      <MutationOverlay m={create} />
      <section className="card p-6">
        <h2 className="text-lg font-extrabold">Bu konulardan soru gelecek</h2>
        <p className="text-sm text-ink-3">Sorular konular arasında eşit dağıtılır.</p>
        <div className="mt-4 divide-y divide-line">
          {data.weak.map((w) => (
            <div key={w.topicId} className="flex items-center justify-between py-3">
              <div>
                <div className="font-semibold">{w.name}</div>
                <div className="text-xs text-ink-3">{w.subjectName}</div>
              </div>
              <span className="text-sm font-bold text-bad">%{w.accuracy}</span>
            </div>
          ))}
        </div>
      </section>
      <aside className="card p-5 lg:self-start">
        <div className="label">Soru sayısı</div>
        <Segmented
          options={[10, 20, 40].map((n) => ({ value: n, label: String(n) }))}
          value={count}
          onChange={setCount}
        />
        <button
          className="btn btn-primary mt-5 w-full"
          disabled={create.isPending}
          onClick={() => create.mutate({ count })}
        >
          Testi oluştur
        </button>
        {create.error && (
          <p className="mt-2 text-sm font-medium text-bad">{create.error.message}</p>
        )}
      </aside>
    </div>
  );
}
