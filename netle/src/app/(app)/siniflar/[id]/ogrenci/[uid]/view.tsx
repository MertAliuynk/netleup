"use client";

import Link from "next/link";
import { ChevronLeft } from "lucide-react";

import { api } from "~/trpc/react";
import { accuracyTone, EmptyState, ProgressBar, Skeleton } from "~/components/ui";
import { cn, FIELD_LABEL, formatDate, formatNet } from "~/lib/utils";

const WEEKDAY = new Intl.DateTimeFormat("tr-TR", { weekday: "narrow" });

export function StudentDetailView({ classroomId, userId }: { classroomId: string; userId: string }) {
  const { data, error } = api.classroom.student.useQuery({ id: classroomId, userId });

  if (error) return <EmptyState title="Öğrenci bulunamadı" />;
  if (!data) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-16 w-64" />
        <Skeleton className="h-64" />
      </div>
    );
  }

  const maxDay = Math.max(1, ...data.activity.map((a) => a.solved));
  const tone = accuracyTone(data.accuracy);
  const weak = data.topics.filter((t) => t.weak);

  return (
    <>
      <Link
        href={`/siniflar/${classroomId}`}
        className="mb-4 inline-flex items-center gap-1 text-sm font-semibold text-ink-3 hover:text-ink"
      >
        <ChevronLeft className="size-4" />
        Sınıfa dön
      </Link>

      <div className="mb-8 flex items-center gap-4">
        <div className="flex size-14 items-center justify-center rounded-2xl bg-marker text-2xl font-extrabold text-on-marker">
          {data.user.name.slice(0, 1).toLocaleUpperCase("tr")}
        </div>
        <div>
          <h1 className="text-[28px] leading-tight font-extrabold tracking-tight">{data.user.name}</h1>
          <p className="text-sm text-ink-3">
            {FIELD_LABEL[data.user.field]} · Sınıfa katılım: {formatDate(data.joinedAt)}
          </p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="card p-5">
          <div className="text-sm font-semibold text-ink-2">Toplam çözülen</div>
          <div className="mt-2 text-[26px] font-extrabold">{data.total.toLocaleString("tr-TR")}</div>
        </div>
        <div className="card p-5">
          <div className="text-sm font-semibold text-ink-2">Başarı oranı</div>
          <div className={cn("mt-2 text-[26px] font-extrabold", tone.text)}>
            {data.accuracy === null ? "–" : `%${data.accuracy}`}
          </div>
        </div>
        <div className="card p-5">
          <div className="text-sm font-semibold text-ink-2">Son aktif</div>
          <div className="mt-2 text-[26px] font-extrabold">
            {data.lastActive ? formatDate(data.lastActive) : "–"}
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <section className="card p-6">
          <h2 className="text-lg font-extrabold">Konular</h2>
          <p className="text-sm text-ink-3">
            {weak.length > 0 ? `${weak.length} eksik konu var` : "Eksik konu görünmüyor"}
          </p>
          {data.topics.length === 0 ? (
            <p className="mt-6 text-sm text-ink-3">Henüz soru çözmedi.</p>
          ) : (
            <div className="mt-4 divide-y divide-line">
              {data.topics.map((t) => {
                const tt = accuracyTone(t.accuracy);
                return (
                  <div key={t.id} className="flex items-center gap-4 py-3">
                    <div className="min-w-0 flex-1">
                      <div className="truncate font-semibold">
                        {t.name}
                        {t.weak && <span className="ml-2 rounded bg-bad-soft px-1.5 py-0.5 text-xs font-bold text-bad">eksik</span>}
                      </div>
                      <div className="text-xs text-ink-3">
                        {t.subjectName} · {t.total} soru
                      </div>
                      <ProgressBar value={t.accuracy} className="mt-2 h-1.5" barClassName={tt.bar} />
                    </div>
                    <div className={cn("w-11 text-right text-sm font-bold", tt.text)}>%{t.accuracy}</div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        <div className="space-y-6">
          <section className="card p-6">
            <h2 className="text-lg font-extrabold">Son 14 gün</h2>
            <div className="mt-5 flex h-28 items-end gap-1">
              {data.activity.map((a) => (
                <div key={a.day} className="flex h-full flex-1 flex-col items-center justify-end gap-1" title={`${a.solved} soru`}>
                  <div
                    className={cn("w-full rounded-sm", a.solved ? "bg-brand" : "bg-paper-2")}
                    style={{ height: a.solved ? `${Math.max(6, (a.solved / maxDay) * 100)}%` : 4 }}
                  />
                  <span className="text-[10px] text-ink-3">{WEEKDAY.format(new Date(`${a.day}T12:00:00+03:00`))}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="card p-6">
            <h2 className="text-lg font-extrabold">Ödevleri</h2>
            {data.assignments.length === 0 ? (
              <p className="mt-2 text-sm text-ink-3">Henüz ödev başlatmadı.</p>
            ) : (
              <div className="mt-3 divide-y divide-line">
                {data.assignments.map((a) => (
                  <div key={a.testId} className="flex items-center justify-between gap-3 py-2.5">
                    <div className="min-w-0">
                      <div className="truncate text-sm font-semibold">{a.title}</div>
                      <div className="text-xs text-ink-3">
                        {a.status === "finished" ? `${a.correct} D · ${a.wrong} Y · ${a.blank} B` : `Devam ediyor · ${a.answered}/${a.total}`}
                      </div>
                    </div>
                    <span className="font-extrabold">{a.status === "finished" ? formatNet(a.net) : "–"}</span>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </>
  );
}
