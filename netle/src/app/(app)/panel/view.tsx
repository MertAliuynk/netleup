"use client";

import Link from "next/link";
import {
  ArrowRight,
  BookMarked,
  BookOpen,
  ClipboardList,
  Flame,
  Plus,
  Target,
} from "lucide-react";

import { api } from "~/trpc/react";
import { accuracyTone, EmptyState, PageHeader, ProgressBar, Skeleton } from "~/components/ui";
import { subjectColor } from "~/components/subject-colors";
import { StartTopicTestButton, StartWeakTestButton } from "~/components/start-test";
import { cn, formatDateTime, formatNet, percent } from "~/lib/utils";

function greeting() {
  const h = new Date().getHours();
  if (h < 5) return "İyi geceler";
  if (h < 12) return "Günaydın";
  if (h < 18) return "İyi günler";
  return "İyi akşamlar";
}

const WEEKDAY = new Intl.DateTimeFormat("tr-TR", { weekday: "short" });

/** Bekleyen ödevler ve defterde bakılmayı bekleyen sorular */
function PendingStrip({ notebookOpen }: { notebookOpen: number }) {
  const { data: pending } = api.classroom.pending.useQuery();
  if (!pending?.length && notebookOpen === 0) return null;
  const next = pending?.[0];
  return (
    <div className={cn("mb-6 grid gap-3", next && notebookOpen > 0 && "sm:grid-cols-2")}>
      {next && (
        <Link
          href="/siniflar"
          className="flex items-center gap-4 rounded-2xl border-2 border-marker bg-marker-soft px-5 py-4 hover:brightness-[0.98]"
        >
          <ClipboardList className="size-6 shrink-0" />
          <div className="min-w-0 flex-1">
            <div className="font-extrabold">
              {pending.length === 1 ? "Bekleyen 1 ödevin var" : `Bekleyen ${pending.length} ödevin var`}
            </div>
            <div className="truncate text-sm text-ink-2">
              {next.title} · {next.classroomName}
              {next.overdue && <span className="font-bold text-bad"> · süresi doldu</span>}
            </div>
          </div>
          <ArrowRight className="size-4 shrink-0" />
        </Link>
      )}
      {notebookOpen > 0 && (
        <Link
          href="/defter"
          className="flex items-center gap-4 rounded-2xl border border-line bg-surface px-5 py-4 hover:border-line-2"
        >
          <BookMarked className="size-6 shrink-0 text-brand" />
          <div className="min-w-0 flex-1">
            <div className="font-extrabold">Yanlış defterinde {notebookOpen} soru var</div>
            <div className="font-hand text-xl leading-tight text-pen">Üstünden geçmeyi unutma!</div>
          </div>
          <ArrowRight className="size-4 shrink-0 text-ink-3" />
        </Link>
      )}
    </div>
  );
}

export function DashboardView() {
  const { data, isLoading } = api.stats.dashboard.useQuery();

  if (isLoading || !data) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-16 w-72" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-32" />
          ))}
        </div>
        <Skeleton className="h-72" />
      </div>
    );
  }

  const firstName = data.name.split(" ")[0];
  const goalPct = percent(data.todaySolved, data.dailyGoal);
  const goalDone = data.todaySolved >= data.dailyGoal;
  const maxDay = Math.max(1, ...data.activity.map((a) => a.solved));
  const isNew = data.totalSolved === 0;

  return (
    <>
      <PageHeader
        title={`${greeting()}, ${firstName}`}
        description={
          isNew
            ? "Hoş geldin! İlk testini çözerek başlayalım."
            : goalDone
              ? "Bugünkü hedefini tamamladın. Devam edersen bonus."
              : `Bugünkü hedefine ${data.dailyGoal - data.todaySolved} soru kaldı.`
        }
        actions={
          <Link href="/test/olustur" className="btn btn-primary">
            <Plus className="size-4" strokeWidth={3} />
            Test oluştur
          </Link>
        }
      />

      <PendingStrip notebookOpen={data.notebookOpen} />

      {/* ---------- İstatistik kartları ---------- */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="card p-5">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-ink-2">Bugün</span>
            <Target className="size-4 text-ink-3" />
          </div>
          <div className="mt-2 text-[28px] font-extrabold tracking-tight">
            {data.todaySolved}
            <span className="text-lg font-bold text-ink-3"> / {data.dailyGoal}</span>
          </div>
          <ProgressBar
            value={goalPct}
            className="mt-3"
            barClassName={goalDone ? "bg-ok" : undefined}
          />
        </div>

        <div className="card p-5">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-ink-2">Seri</span>
            <Flame className={cn("size-4", data.streak > 0 ? "text-[#e0731f]" : "text-ink-3")} />
          </div>
          <div className="mt-2 text-[28px] font-extrabold tracking-tight">
            {data.streak} <span className="text-lg font-bold text-ink-3">gün</span>
          </div>
          <p className="mt-2 text-xs text-ink-3">
            {data.streak === 0
              ? "Bugün bir soru çöz, seri başlasın."
              : "Her gün en az bir soru çözerek seriyi koru."}
          </p>
        </div>

        <div className="card p-5">
          <span className="text-sm font-semibold text-ink-2">Toplam çözülen</span>
          <div className="mt-2 text-[28px] font-extrabold tracking-tight">
            {data.totalSolved.toLocaleString("tr-TR")}
          </div>
          <p className="mt-2 text-xs text-ink-3">soru</p>
        </div>

        <div className="card p-5">
          <span className="text-sm font-semibold text-ink-2">Başarı oranı</span>
          <div
            className={cn(
              "mt-2 text-[28px] font-extrabold tracking-tight",
              isNew ? "text-ink-3" : accuracyTone(data.accuracy).text,
            )}
          >
            {isNew ? "–" : `%${data.accuracy}`}
          </div>
          <p className="mt-2 text-xs text-ink-3">tüm zamanlar</p>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        {/* ---------- Eksik konular ---------- */}
        <section className="card p-6 lg:col-span-2">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-extrabold">Eksik konuların</h2>
              <p className="text-sm text-ink-3">Son cevaplarına göre başarı oranı düşük konular</p>
            </div>
            {data.weak.length > 0 && (
              <StartWeakTestButton count={20} className="btn-primary btn-sm">
                Hepsinden 20 soru
              </StartWeakTestButton>
            )}
          </div>

          {data.weak.length === 0 ? (
            <EmptyState title={isNew ? "Henüz veri yok" : "Şu an eksik konun görünmüyor"}>
              {isNew
                ? "Birkaç test çözdükten sonra zorlandığın konular burada listelenecek."
                : "Bir konuda en az 4 soru çözüp %60'ın altında kalırsan burada göreceksin."}
            </EmptyState>
          ) : (
            <div className="divide-y divide-line">
              {data.weak.map((w) => {
                const tone = accuracyTone(w.accuracy);
                const c = subjectColor(w.color);
                return (
                  <div key={w.topicId} className="flex items-center gap-4 py-3.5 first:pt-0 last:pb-0">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className={cn("size-2 shrink-0 rounded-full", c.dot)} />
                        <Link
                          href={`/dersler/${w.subjectSlug}/${w.slug}`}
                          className="truncate font-semibold hover:underline"
                        >
                          {w.name}
                        </Link>
                      </div>
                      <div className="mt-0.5 text-xs text-ink-3">
                        {w.subjectName} · {w.total} soru çözüldü
                      </div>
                      <ProgressBar value={w.accuracy} className="mt-2 h-1.5" barClassName={tone.bar} />
                    </div>
                    <div className={cn("w-12 text-right text-sm font-bold", tone.text)}>
                      %{w.accuracy}
                    </div>
                    <StartTopicTestButton topicId={w.topicId} count={10} className="btn-secondary btn-sm">
                      Çalış
                    </StartTopicTestButton>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* ---------- Son 7 gün ---------- */}
        <section className="card p-6">
          <h2 className="text-lg font-extrabold">Son 7 gün</h2>
          <p className="text-sm text-ink-3">Günlük çözülen soru</p>
          <div className="mt-6 flex h-40 items-end gap-2">
            {data.activity.map((a, idx) => {
              const h = (a.solved / maxDay) * 100;
              const today = idx === data.activity.length - 1;
              return (
                <div key={a.day} className="flex flex-1 flex-col items-center gap-2">
                  <div className="text-[11px] font-bold text-ink-3">{a.solved || ""}</div>
                  <div className="flex h-28 w-full items-end">
                    <div
                      className={cn(
                        "w-full rounded-md",
                        a.solved === 0 ? "bg-paper-2" : today ? "bg-brand" : "bg-brand/35",
                      )}
                      style={{ height: a.solved === 0 ? 6 : `${Math.max(8, h)}%` }}
                      title={`${a.solved} soru, ${a.correct} doğru`}
                    />
                  </div>
                  <div className={cn("text-xs", today ? "font-bold text-ink" : "text-ink-3")}>
                    {WEEKDAY.format(new Date(`${a.day}T12:00:00+03:00`))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        {/* ---------- Son testler ---------- */}
        <section className="card p-6 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-extrabold">Son testlerin</h2>
            {data.recentTests.length > 0 && (
              <Link href="/testlerim" className="text-sm font-bold text-brand hover:underline">
                Tümü
              </Link>
            )}
          </div>
          {data.recentTests.length === 0 ? (
            <EmptyState
              title="Henüz test çözmedin"
              action={
                <Link href="/test/olustur" className="btn btn-primary btn-sm">
                  İlk testini oluştur
                </Link>
              }
            />
          ) : (
            <div className="divide-y divide-line">
              {data.recentTests.map((t) => {
                const active = t.status === "active";
                return (
                  <Link
                    key={t.id}
                    href={active ? `/test/${t.id}` : `/test/${t.id}/sonuc`}
                    className="-mx-2 flex items-center gap-4 rounded-lg px-2 py-3 hover:bg-paper"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="truncate font-semibold">{t.title}</div>
                      <div className="text-xs text-ink-3">
                        {formatDateTime(t.createdAt)} · {t.total} soru
                      </div>
                    </div>
                    {active ? (
                      <span className="chip border-marker bg-marker-soft text-ink">
                        Devam et · {t.answered}/{t.total}
                      </span>
                    ) : (
                      <span className="text-sm font-bold">{formatNet(t.net)} net</span>
                    )}
                    <ArrowRight className="size-4 text-ink-3" />
                  </Link>
                );
              })}
            </div>
          )}
        </section>

        {/* ---------- Hızlı başla ---------- */}
        <section className="card flex flex-col p-6">
          <h2 className="text-lg font-extrabold">Hızlı başla</h2>
          <div className="mt-4 flex flex-1 flex-col gap-2.5">
            <Link
              href="/test/olustur?ders=tyt-matematik"
              className="flex items-center justify-between rounded-xl border border-line px-4 py-3 font-semibold hover:border-line-2 hover:bg-paper"
            >
              TYT Matematik testi
              <ArrowRight className="size-4 text-ink-3" />
            </Link>
            <Link
              href="/test/olustur?ders=tyt-turkce"
              className="flex items-center justify-between rounded-xl border border-line px-4 py-3 font-semibold hover:border-line-2 hover:bg-paper"
            >
              TYT Türkçe testi
              <ArrowRight className="size-4 text-ink-3" />
            </Link>
            <Link
              href="/dersler/tyt-matematik"
              className="flex items-center justify-between rounded-xl border border-line px-4 py-3 font-semibold hover:border-line-2 hover:bg-paper"
            >
              <span className="flex items-center gap-2">
                <BookOpen className="size-4 text-ink-3" />
                Konu anlatımları
              </span>
              <ArrowRight className="size-4 text-ink-3" />
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
