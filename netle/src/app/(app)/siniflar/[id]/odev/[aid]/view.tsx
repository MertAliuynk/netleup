"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { CalendarClock, ChevronDown, ChevronLeft, Lightbulb, Trash2 } from "lucide-react";

import { api, type RouterOutputs } from "~/trpc/react";
import { InlineMarkdown, Markdown } from "~/components/markdown";
import { accuracyTone, EmptyState, Skeleton } from "~/components/ui";
import { cn, formatDateTime, formatNet, LETTERS } from "~/lib/utils";
import { DUE_TONE, dueText } from "../../../due";

type Q = RouterOutputs["classroom"]["assignment"]["questions"][number];

const STATUS = {
  "not-started": { label: "Başlamadı", cls: "bg-paper-2 text-ink-3" },
  "in-progress": { label: "Devam ediyor", cls: "bg-marker-soft text-ink" },
  finished: { label: "Tamamladı", cls: "bg-ok-soft text-ok-dark" },
} as const;

export function AssignmentDetailView({ id }: { id: string }) {
  const router = useRouter();
  const { data, error } = api.classroom.assignment.useQuery({ id });
  const del = api.classroom.deleteAssignment.useMutation({
    onSuccess: () => data && router.push(`/siniflar/${data.classroomId}`),
  });

  if (error) return <EmptyState title="Ödev bulunamadı" />;
  if (!data) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-16 w-80" />
        <Skeleton className="h-64" />
      </div>
    );
  }

  const due = dueText(data.dueAt);
  const finished = data.students.filter((s) => s.status === "finished").length;
  const answeredQs = data.questions.filter((q) => q.responses > 0);

  return (
    <>
      <Link
        href={`/siniflar/${data.classroomId}`}
        className="mb-4 inline-flex items-center gap-1 text-sm font-semibold text-ink-3 hover:text-ink"
      >
        <ChevronLeft className="size-4" />
        {data.classroomName}
      </Link>

      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-[28px] leading-tight font-extrabold tracking-tight sm:text-[32px]">{data.title}</h1>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink-3">
            <span>{data.subjectNames.join(", ")}</span>
            <span>{data.count} soru</span>
            <span>{data.sameQuestions ? "Herkese aynı sorular" : "Herkese farklı sorular"}</span>
            <span className={cn("inline-flex items-center gap-1", DUE_TONE[due.tone])}>
              <CalendarClock className="size-3.5" />
              {data.dueAt ? `${formatDateTime(data.dueAt)} · ${due.text}` : "Süresiz"}
            </span>
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {data.topics.map((t) => (
              <span key={t} className="chip">
                {t}
              </span>
            ))}
          </div>
        </div>
        <button
          onClick={() => {
            if (confirm("Ödev silinsin mi? Öğrencilerin çözdüğü testler silinmez.")) del.mutate({ id });
          }}
          className="btn btn-ghost btn-sm text-bad"
        >
          <Trash2 className="size-4" />
          Ödevi sil
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="card p-5">
          <div className="text-sm font-semibold text-ink-2">Tamamlayan</div>
          <div className="mt-2 text-[26px] font-extrabold">
            {finished}
            <span className="text-lg text-ink-3"> / {data.students.length}</span>
          </div>
        </div>
        <div className="card p-5">
          <div className="text-sm font-semibold text-ink-2">Ortalama net</div>
          <div className="mt-2 text-[26px] font-extrabold">{data.avgNet === null ? "–" : formatNet(data.avgNet)}</div>
        </div>
        <div className="card p-5">
          <div className="text-sm font-semibold text-ink-2">Geç teslim</div>
          <div className="mt-2 text-[26px] font-extrabold">{data.students.filter((s) => s.late).length}</div>
        </div>
      </div>

      {data.note && (
        <p className="mt-6 rounded-xl bg-marker-soft px-4 py-3 text-[15px]">
          <b>Notun:</b> {data.note}
        </p>
      )}

      {/* ---------- Öğrenciler ---------- */}
      <section className="mt-8">
        <h2 className="mb-3 text-lg font-extrabold">Öğrenciler</h2>
        <div className="card overflow-hidden">
          <div className="hidden grid-cols-[1fr_130px_150px_80px_70px] gap-3 border-b border-line bg-paper px-5 py-2.5 text-xs font-bold tracking-wide text-ink-3 uppercase md:grid">
            <span>Öğrenci</span>
            <span>Durum</span>
            <span>D / Y / B</span>
            <span className="text-right">Net</span>
            <span className="text-right">Süre</span>
          </div>
          <div className="divide-y divide-line">
            {[...data.students]
              .sort((a, b) => (b.status === "finished" ? b.net : -99) - (a.status === "finished" ? a.net : -99))
              .map((s) => (
                <div
                  key={s.id}
                  className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1.5 px-5 py-3 md:grid-cols-[1fr_130px_150px_80px_70px]"
                >
                  <Link href={`/siniflar/${data.classroomId}/ogrenci/${s.id}`} className="truncate font-semibold hover:underline">
                    {s.name}
                  </Link>
                  <span>
                    <span className={cn("rounded-md px-2 py-0.5 text-xs font-bold", STATUS[s.status as keyof typeof STATUS].cls)}>
                      {STATUS[s.status as keyof typeof STATUS].label}
                    </span>
                    {s.late && <span className="ml-1.5 text-xs font-bold text-warn">geç</span>}
                  </span>
                  <span className="text-sm font-semibold">
                    {s.status === "not-started" ? (
                      <span className="text-ink-3">–</span>
                    ) : (
                      <>
                        <span className="text-ok">{s.correct}</span>
                        <span className="text-ink-3"> / </span>
                        <span className="text-bad">{s.wrong}</span>
                        <span className="text-ink-3"> / </span>
                        <span className="text-ink-2">{s.blank}</span>
                      </>
                    )}
                  </span>
                  <span className="text-right font-extrabold">{s.status === "finished" ? formatNet(s.net) : "–"}</span>
                  <span className="text-right text-sm text-ink-3">{s.minutes !== null && s.minutes > 0 ? `${s.minutes} dk` : "–"}</span>
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* ---------- Soru analizi ---------- */}
      {data.sameQuestions && (
        <section className="mt-10">
          <h2 className="text-lg font-extrabold">Soru analizi</h2>
          <p className="mb-4 text-sm text-ink-3">
            En çok yanlış yapılan sorular üstte. Sınıfın hangi şıkka düştüğüne ve bunun muhtemel sebebine bak.
          </p>
          {answeredQs.length === 0 ? (
            <EmptyState title="Henüz cevap yok">Öğrenciler çözmeye başladığında soru bazında dağılım burada görünecek.</EmptyState>
          ) : (
            <div className="space-y-3">
              {data.questions.map((q, i) => (
                <QuestionAnalysis key={q.id} q={q} rank={i + 1} />
              ))}
            </div>
          )}
        </section>
      )}
    </>
  );
}

function QuestionAnalysis({ q, rank }: { q: Q; rank: number }) {
  const [open, setOpen] = useState(false);
  const tone = accuracyTone(q.accuracy);
  const max = Math.max(1, ...q.distribution, q.blank);
  const topWrongPct = q.topWrong && q.responses ? Math.round((q.topWrong.count / q.responses) * 100) : 0;

  return (
    <div className="card overflow-hidden">
      <div className="grid gap-5 p-5 md:grid-cols-[minmax(0,1fr)_280px]">
        <div className="min-w-0">
          <div className="mb-2 flex flex-wrap items-center gap-2 text-sm">
            <span className="font-extrabold">#{rank}</span>
            <span className="chip">{q.topicName}</span>
            <span className={cn("font-bold", tone.text)}>
              {q.accuracy === null ? "Cevap yok" : `%${q.accuracy} doğru`}
            </span>
            <span className="text-ink-3">· {q.responses} cevap</span>
          </div>
          <div className={cn("relative", !open && "max-h-24 overflow-hidden")}>
            <Markdown className="prose-question text-[15px]">{q.stem}</Markdown>
            {!open && <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-surface" />}
          </div>
          <button
            onClick={() => setOpen((o) => !o)}
            className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-brand"
          >
            {open ? "Daralt" : "Soruyu ve çözümü göster"}
            <ChevronDown className={cn("size-3.5 transition", open && "rotate-180")} />
          </button>
          {open && (
            <div className="mt-3 space-y-1.5">
              {q.options.map((o, i) => (
                <div key={i} className={cn("flex gap-2 text-[15px]", i === q.correctIndex && "font-bold text-ok")}>
                  <span className="w-5 font-bold">{LETTERS[i]})</span>
                  <InlineMarkdown>{o}</InlineMarkdown>
                </div>
              ))}
              <div className="mt-3 rounded-xl bg-paper px-4 py-3">
                <div className="eyebrow mb-1">Çözüm</div>
                <Markdown className="text-[15px]">{q.solution}</Markdown>
              </div>
            </div>
          )}
        </div>

        {/* Şık dağılımı */}
        <div>
          <div className="space-y-1.5">
            {q.distribution.map((n, i) => {
              const correct = i === q.correctIndex;
              const top = q.topWrong?.letter === LETTERS[i];
              return (
                <div key={i} className="flex items-center gap-2 text-sm">
                  <span className={cn("w-4 font-bold", correct ? "text-ok" : top ? "text-bad" : "text-ink-2")}>
                    {LETTERS[i]}
                  </span>
                  <div className="h-5 flex-1 overflow-hidden rounded bg-paper-2">
                    <div
                      className={cn("h-full rounded", correct ? "bg-ok" : top ? "bg-bad" : "bg-line-2")}
                      style={{ width: `${(n / max) * 100}%` }}
                    />
                  </div>
                  <span className="w-6 text-right font-semibold tabular-nums">{n}</span>
                </div>
              );
            })}
            <div className="flex items-center gap-2 text-sm text-ink-3">
              <span className="w-4 text-xs">Boş</span>
              <div className="h-5 flex-1 overflow-hidden rounded bg-paper-2">
                <div className="h-full rounded bg-line" style={{ width: `${(q.blank / max) * 100}%` }} />
              </div>
              <span className="w-6 text-right tabular-nums">{q.blank}</span>
            </div>
          </div>
        </div>
      </div>

      {q.topWrong && topWrongPct >= 20 && (
        <div className="flex gap-3 border-t border-line bg-marker-soft px-5 py-3.5 text-[15px]">
          <Lightbulb className="mt-0.5 size-4 shrink-0 text-warn" />
          <p>
            <b>
              Sınıfın %{topWrongPct}'i {q.topWrong.letter} şıkkını seçti.
            </b>{" "}
            {q.topWrong.note ? (
              <>
                Muhtemel sebep: <InlineMarkdown>{q.topWrong.note}</InlineMarkdown>
              </>
            ) : (
              "Bu konuyu derste tekrar ele almak faydalı olabilir."
            )}
          </p>
        </div>
      )}
    </div>
  );
}
