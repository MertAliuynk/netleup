"use client";

import Link from "next/link";
import { useState } from "react";
import { Archive, ArrowRight, CalendarClock, ChevronLeft, Plus, RefreshCw, UserMinus } from "lucide-react";

import { api } from "~/trpc/react";
import { accuracyTone, EmptyState, ProgressBar, Skeleton } from "~/components/ui";
import { cn, formatDateTime, formatNet, percent } from "~/lib/utils";
import { AssignmentDialog } from "../assignment-dialog";
import { CopyCode } from "../teacher-view";
import { DUE_TONE, dueText } from "../due";

const WEEKDAY = new Intl.DateTimeFormat("tr-TR", { weekday: "narrow" });

function lastActiveText(d: Date | null) {
  if (!d) return "Hiç çözmedi";
  const days = Math.floor((Date.now() - new Date(d).getTime()) / 86400000);
  if (days === 0) return "Bugün";
  if (days === 1) return "Dün";
  return `${days} gün önce`;
}

export function ClassDetailView({ id }: { id: string }) {
  const utils = api.useUtils();
  const { data, error } = api.classroom.get.useQuery({ id });
  const insights = api.classroom.insights.useQuery({ id });
  const activity = api.classroom.activity.useQuery({ id });
  const [tab, setTab] = useState<"overview" | "students" | "assignments">("overview");
  const [dialog, setDialog] = useState<null | { topic?: { id: string; name: string; subjectSlug: string } }>(null);

  const regen = api.classroom.regenerateCode.useMutation({ onSuccess: () => void utils.classroom.get.invalidate({ id }) });
  const archive = api.classroom.setArchived.useMutation({ onSuccess: () => void utils.classroom.invalidate() });
  const removeStudent = api.classroom.removeStudent.useMutation({ onSuccess: () => void utils.classroom.invalidate() });

  if (error) {
    return (
      <EmptyState
        title="Sınıf bulunamadı"
        action={
          <Link href="/siniflar" className="btn btn-secondary btn-sm">
            Sınıflarıma dön
          </Link>
        }
      />
    );
  }
  if (!data) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-16 w-80" />
        <Skeleton className="h-64" />
      </div>
    );
  }

  const weekSolved = data.students.reduce((a, s) => a + s.weekSolved, 0);
  const activeWeek = data.students.filter((s) => s.weekSolved > 0).length;
  const completion = data.assignments.length
    ? percent(
        data.assignments.reduce((a, x) => a + x.completed, 0),
        data.assignments.length * Math.max(1, data.students.length),
      )
    : null;
  const maxDay = Math.max(1, ...(activity.data ?? []).map((a) => a.solved));

  return (
    <>
      <Link href="/siniflar" className="mb-4 inline-flex items-center gap-1 text-sm font-semibold text-ink-3 hover:text-ink">
        <ChevronLeft className="size-4" />
        Sınıflarım
      </Link>

      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-[28px] leading-tight font-extrabold tracking-tight sm:text-[32px]">{data.name}</h1>
          <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-ink-3">
            <span>Katılma kodu:</span>
            <CopyCode code={data.code} className="text-base" />
            <button
              onClick={() => {
                if (confirm("Yeni kod oluşturulursa eski kod çalışmaz. Devam edilsin mi?")) regen.mutate({ id });
              }}
              className="inline-flex items-center gap-1 rounded-lg px-2 py-1 font-semibold hover:bg-paper-2 hover:text-ink"
              title="Yeni kod oluştur"
            >
              <RefreshCw className="size-3.5" />
              Yeni kod
            </button>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => archive.mutate({ id, archived: !data.archived })}
            className="btn btn-ghost btn-sm"
            title={data.archived ? "Arşivden çıkar" : "Arşivle (öğrenciler artık göremez)"}
          >
            <Archive className="size-4" />
            {data.archived ? "Arşivden çıkar" : "Arşivle"}
          </button>
          <button onClick={() => setDialog({})} className="btn btn-primary">
            <Plus className="size-4" strokeWidth={3} />
            Ödev ver
          </button>
        </div>
      </div>

      <div className="mb-6 inline-flex rounded-xl border border-line bg-surface p-1">
        {(
          [
            ["overview", "Genel bakış"],
            ["students", `Öğrenciler · ${data.students.length}`],
            ["assignments", `Ödevler · ${data.assignments.length}`],
          ] as const
        ).map(([k, label]) => (
          <button
            key={k}
            onClick={() => setTab(k)}
            className={cn(
              "h-9 rounded-lg px-3.5 text-sm font-bold transition",
              tab === k ? "bg-ink text-paper" : "text-ink-2 hover:text-ink",
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "overview" && (
        <>
          {data.students.length === 0 ? (
            <div className="card p-8 text-center">
              <p className="text-lg font-extrabold">Sınıfında henüz öğrenci yok</p>
              <p className="mx-auto mt-2 max-w-md text-ink-2">
                Öğrencilerine bu kodu ver. NetleUp'ta <b>Sınıflarım</b> sayfasından kodu girerek katılabilirler.
              </p>
              <div className="mt-5 inline-block rounded-2xl border-2 border-dashed border-line-2 px-8 py-4 font-mono text-4xl font-extrabold tracking-[0.3em]">
                {data.code}
              </div>
            </div>
          ) : (
            <>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  ["Öğrenci", String(data.students.length)],
                  ["Bu hafta aktif", `${activeWeek} / ${data.students.length}`],
                  ["Bu hafta çözülen", weekSolved.toLocaleString("tr-TR")],
                  ["Ödev tamamlama", completion === null ? "–" : `%${completion}`],
                ].map(([l, v]) => (
                  <div key={l} className="card p-5">
                    <div className="text-sm font-semibold text-ink-2">{l}</div>
                    <div className="mt-2 text-[26px] font-extrabold tracking-tight">{v}</div>
                  </div>
                ))}
              </div>

              <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
                <section className="card p-6">
                  <h2 className="text-lg font-extrabold">Sınıfın zorlandığı konular</h2>
                  <p className="text-sm text-ink-3">Son 60 gün, tüm öğrencilerin cevapları</p>
                  {!insights.data ? (
                    <Skeleton className="mt-4 h-40" />
                  ) : insights.data.length === 0 ? (
                    <p className="mt-6 text-sm text-ink-3">Öğrenciler soru çözdükçe burada görünecek.</p>
                  ) : (
                    <div className="mt-4 divide-y divide-line">
                      {insights.data.slice(0, 8).map((t) => {
                        const tone = accuracyTone(t.accuracy);
                        return (
                          <div key={t.topicId} className="flex items-center gap-4 py-3">
                            <div className="min-w-0 flex-1">
                              <div className="truncate font-semibold">{t.name}</div>
                              <div className="text-xs text-ink-3">
                                {t.subjectName} · {t.students} öğrenci · {t.total} cevap
                                {t.struggling > 0 && (
                                  <span className="font-bold text-bad"> · {t.struggling} kişi zorlanıyor</span>
                                )}
                              </div>
                              <ProgressBar value={t.accuracy} className="mt-2 h-1.5" barClassName={tone.bar} />
                            </div>
                            <div className={cn("w-11 text-right text-sm font-bold", tone.text)}>%{t.accuracy}</div>
                            <button
                              onClick={() =>
                                setDialog({ topic: { id: t.topicId, name: t.name, subjectSlug: t.subjectSlug } })
                              }
                              className="btn btn-secondary btn-sm"
                            >
                              Ödev ver
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </section>

                <section className="card p-6">
                  <h2 className="text-lg font-extrabold">Son 14 gün</h2>
                  <p className="text-sm text-ink-3">Sınıfın günlük çözdüğü soru</p>
                  <div className="mt-6 flex h-36 items-end gap-1">
                    {(activity.data ?? []).map((a) => (
                      <div key={a.day} className="group relative flex h-full flex-1 flex-col items-center justify-end gap-1.5">
                        <div
                          className={cn("w-full rounded-sm", a.solved ? "bg-brand" : "bg-paper-2")}
                          style={{ height: a.solved ? `${Math.max(6, (a.solved / maxDay) * 100)}%` : 4 }}
                        />
                        <span className="text-[10px] text-ink-3">
                          {WEEKDAY.format(new Date(`${a.day}T12:00:00+03:00`))}
                        </span>
                        <div className="pointer-events-none absolute bottom-full z-10 mb-1 hidden rounded-lg bg-ink px-2 py-1 text-xs whitespace-nowrap text-paper group-hover:block">
                          {a.solved} soru · {a.students} öğrenci
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            </>
          )}
        </>
      )}

      {tab === "students" && (
        data.students.length === 0 ? (
          <EmptyState title="Henüz öğrenci yok">Katılma kodunu paylaş: {data.code}</EmptyState>
        ) : (
          <div className="card overflow-hidden">
            <div className="hidden grid-cols-[1fr_110px_90px_90px_90px_40px] gap-3 border-b border-line bg-paper px-5 py-2.5 text-xs font-bold tracking-wide text-ink-3 uppercase md:grid">
              <span>Öğrenci</span>
              <span>Son aktif</span>
              <span className="text-right">Bu hafta</span>
              <span className="text-right">Başarı</span>
              <span className="text-right">Eksik</span>
              <span />
            </div>
            <div className="divide-y divide-line">
              {data.students.map((s) => {
                const tone = accuracyTone(s.accuracy);
                const inactive = !s.lastActive || Date.now() - new Date(s.lastActive).getTime() > 7 * 86400000;
                return (
                  <div
                    key={s.id}
                    className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1 px-5 py-3 hover:bg-paper md:grid-cols-[1fr_110px_90px_90px_90px_40px]"
                  >
                    <Link href={`/siniflar/${id}/ogrenci/${s.id}`} className="flex min-w-0 items-center gap-3">
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-paper-2 text-sm font-extrabold">
                        {s.name.slice(0, 1).toLocaleUpperCase("tr")}
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate font-semibold hover:underline">{s.name}</span>
                        <span className="block truncate text-xs text-ink-3 md:hidden">
                          {lastActiveText(s.lastActive)} · {s.weekSolved} soru bu hafta
                        </span>
                      </span>
                    </Link>
                    <span className={cn("hidden text-sm md:block", inactive ? "font-semibold text-warn" : "text-ink-2")}>
                      {lastActiveText(s.lastActive)}
                    </span>
                    <span className="hidden text-right text-sm font-semibold md:block">{s.weekSolved}</span>
                    <span className={cn("text-right text-sm font-bold", tone.text)}>
                      {s.accuracy === null ? "–" : `%${s.accuracy}`}
                    </span>
                    <span className={cn("hidden text-right text-sm md:block", s.weakCount ? "font-bold text-bad" : "text-ink-3")}>
                      {s.weakCount || "–"}
                    </span>
                    <button
                      onClick={() => {
                        if (confirm(`${s.name} sınıftan çıkarılsın mı?`)) removeStudent.mutate({ id, userId: s.id });
                      }}
                      className="hidden justify-self-end rounded-lg p-1.5 text-ink-3 hover:bg-bad-soft hover:text-bad md:block"
                      title="Sınıftan çıkar"
                      aria-label="Sınıftan çıkar"
                    >
                      <UserMinus className="size-4" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )
      )}

      {tab === "assignments" && (
        data.assignments.length === 0 ? (
          <EmptyState
            title="Henüz ödev vermedin"
            action={
              <button onClick={() => setDialog({})} className="btn btn-primary btn-sm">
                İlk ödevi ver
              </button>
            }
          />
        ) : (
          <div className="space-y-3">
            {data.assignments.map((a) => {
              const due = dueText(a.dueAt);
              const pct = percent(a.completed, Math.max(1, data.students.length));
              return (
                <Link
                  key={a.id}
                  href={`/siniflar/${id}/odev/${a.id}`}
                  className="card flex flex-col gap-3 p-5 transition hover:border-line-2 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0 flex-1">
                    <div className="font-bold">{a.title}</div>
                    <div className="mt-1 flex flex-wrap gap-x-3 text-sm text-ink-3">
                      <span>{a.count} soru</span>
                      <span>Verildi: {formatDateTime(a.createdAt)}</span>
                      <span className={cn("inline-flex items-center gap-1", DUE_TONE[due.tone])}>
                        <CalendarClock className="size-3.5" />
                        {due.text}
                      </span>
                    </div>
                  </div>
                  <div className="sm:w-48">
                    <div className="mb-1 flex justify-between text-xs font-semibold text-ink-3">
                      <span>Tamamlayan</span>
                      <span>
                        {a.completed}/{data.students.length}
                      </span>
                    </div>
                    <ProgressBar value={pct} className="h-1.5" barClassName="bg-ok" />
                  </div>
                  <div className="text-right sm:w-20">
                    <div className="text-lg font-extrabold">{a.avgNet === null ? "–" : formatNet(a.avgNet)}</div>
                    <div className="text-[11px] text-ink-3">ort. net</div>
                  </div>
                  <ArrowRight className="hidden size-4 text-ink-3 sm:block" />
                </Link>
              );
            })}
          </div>
        )
      )}

      {dialog && (
        <AssignmentDialog classroomId={id} initialTopic={dialog.topic} onClose={() => setDialog(null)} />
      )}
    </>
  );
}
