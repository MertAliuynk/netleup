"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { CalendarClock, LogOut, Users } from "lucide-react";

import { api } from "~/trpc/react";
import { EmptyState, ErrorBox, PageHeader, Skeleton, Spinner } from "~/components/ui";
import { MutationOverlay } from "~/components/start-test";
import { cn, formatNet } from "~/lib/utils";
import { DUE_TONE, dueText } from "./due";

export function StudentClassesView() {
  const { data } = api.classroom.joined.useQuery();
  const utils = api.useUtils();
  const router = useRouter();
  const [code, setCode] = useState("");
  const [joined, setJoined] = useState<string | null>(null);

  const join = api.classroom.join.useMutation({
    onSuccess: (c) => {
      setJoined(c.name);
      setCode("");
      void utils.classroom.invalidate();
    },
  });
  const leave = api.classroom.leave.useMutation({
    onSuccess: () => void utils.classroom.invalidate(),
  });
  const start = api.classroom.startAssignment.useMutation({
    onSuccess: (r) => router.push(r.reused > 0 ? `/test/${r.testId}?tekrar=${r.reused}` : `/test/${r.testId}`),
  });

  const assignments = (data ?? [])
    .flatMap((c) => c.assignments.map((a) => ({ ...a, className: c.name })))
    .sort((a, b) => {
      const order = { "in-progress": 0, "not-started": 1, finished: 2 } as const;
      if (order[a.status as keyof typeof order] !== order[b.status as keyof typeof order])
        return order[a.status as keyof typeof order] - order[b.status as keyof typeof order];
      return (a.dueAt ? new Date(a.dueAt).getTime() : Infinity) - (b.dueAt ? new Date(b.dueAt).getTime() : Infinity);
    });

  return (
    <>
      <MutationOverlay m={start} />
      <PageHeader title="Sınıflarım" description="Öğretmeninin verdiği kodla sınıfa katıl, ödevlerini buradan takip et." />

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        <section>
          <h2 className="mb-3 text-lg font-extrabold">Ödevlerin</h2>
          {!data ? (
            <Skeleton className="h-60" />
          ) : assignments.length === 0 ? (
            <EmptyState title="Ödevin yok">
              {data.length === 0
                ? "Bir sınıfa katıldığında öğretmeninin verdiği ödevler burada görünecek."
                : "Öğretmenin ödev verdiğinde burada göreceksin."}
            </EmptyState>
          ) : (
            <div className="space-y-3">
              {assignments.map((a) => {
                const due = dueText(a.dueAt);
                return (
                  <div key={a.id} className="card flex flex-col gap-3 p-5 sm:flex-row sm:items-center">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold">{a.title}</span>
                        {a.status === "finished" && <span className="chip border-ok/30 bg-ok-soft text-ok-dark">Tamamlandı</span>}
                        {a.status === "in-progress" && <span className="chip border-marker bg-marker-soft text-ink">Devam ediyor</span>}
                      </div>
                      <div className="mt-1 flex flex-wrap gap-x-3 text-sm text-ink-3">
                        <span>{a.className}</span>
                        <span>{a.count} soru</span>
                        {a.status !== "finished" && (
                          <span className={cn("inline-flex items-center gap-1", DUE_TONE[due.tone])}>
                            <CalendarClock className="size-3.5" />
                            {due.text}
                          </span>
                        )}
                      </div>
                      {a.note && <p className="mt-2 text-sm text-ink-2">“{a.note}”</p>}
                    </div>
                    {a.status === "finished" && a.testId ? (
                      <Link href={`/test/${a.testId}/sonuc`} className="btn btn-secondary btn-sm">
                        {formatNet(a.result!.net)} net · Sonuç
                      </Link>
                    ) : (
                      <button
                        className="btn btn-primary btn-sm"
                        disabled={start.isPending}
                        onClick={() => start.mutate({ assignmentId: a.id })}
                      >
                        {a.status === "in-progress" ? "Devam et" : "Başla"}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}
          {start.error && <div className="mt-3"><ErrorBox message={start.error.message} /></div>}
        </section>

        <aside className="space-y-4">
          <form
            className="card p-5"
            onSubmit={(e) => {
              e.preventDefault();
              setJoined(null);
              join.mutate({ code });
            }}
          >
            <h2 className="font-extrabold">Sınıfa katıl</h2>
            <p className="mt-1 text-sm text-ink-3">Öğretmeninden aldığın 6 haneli kodu gir.</p>
            <input
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6))}
              placeholder="ABC123"
              className="input mt-4 h-14 text-center font-mono text-2xl font-bold tracking-[0.35em] uppercase"
              aria-label="Sınıf kodu"
            />
            <button className="btn btn-primary mt-3 w-full" disabled={code.length !== 6 || join.isPending}>
              {join.isPending && <Spinner />}
              Katıl
            </button>
            {join.error && <div className="mt-3"><ErrorBox message={join.error.message} /></div>}
            {joined && (
              <p className="mt-3 rounded-lg bg-ok-soft px-3 py-2 text-sm font-semibold text-ok-dark">
                {joined} sınıfına katıldın.
              </p>
            )}
            <p className="mt-4 text-xs leading-relaxed text-ink-3">
              Katıldığında öğretmenin; bu sınıftaki ödevlerini, çözdüğün soru sayısını, başarı
              oranını ve eksik konularını görebilir.
            </p>
          </form>

          {data && data.length > 0 && (
            <div className="card divide-y divide-line">
              {data.map((c) => (
                <div key={c.id} className="flex items-center gap-3 px-5 py-3.5">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand-dark">
                    <Users className="size-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate font-semibold">{c.name}</div>
                    <div className="text-xs text-ink-3">
                      {c.teacherName} · {c.memberCount} öğrenci
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      if (confirm(`${c.name} sınıfından ayrılmak istiyor musun?`)) leave.mutate({ classroomId: c.id });
                    }}
                    className="rounded-lg p-2 text-ink-3 hover:bg-bad-soft hover:text-bad"
                    title="Sınıftan ayrıl"
                    aria-label="Sınıftan ayrıl"
                  >
                    <LogOut className="size-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </aside>
      </div>
    </>
  );
}
