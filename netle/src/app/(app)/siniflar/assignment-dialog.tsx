"use client";

import { useEffect, useState } from "react";
import { Check, X } from "lucide-react";

import { api } from "~/trpc/react";
import { ErrorBox, Skeleton, Spinner } from "~/components/ui";
import { cn } from "~/lib/utils";

const COUNTS = [5, 10, 20, 30, 40];

function defaultDue() {
  const d = new Date(Date.now() + 7 * 86400000);
  d.setHours(23, 59, 0, 0);
  // datetime-local yerel saat bekliyor
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export function AssignmentDialog({
  classroomId,
  initialTopic,
  onClose,
}: {
  classroomId: string;
  initialTopic?: { id: string; name: string; subjectSlug: string };
  onClose: () => void;
}) {
  const utils = api.useUtils();
  const subjects = api.content.subjects.useQuery();
  const [subjectSlug, setSubjectSlug] = useState(initialTopic?.subjectSlug ?? "");
  const subject = api.content.subject.useQuery({ slug: subjectSlug }, { enabled: !!subjectSlug });

  const [selected, setSelected] = useState<Map<string, string>>(
    new Map(initialTopic ? [[initialTopic.id, initialTopic.name]] : []),
  );
  const [title, setTitle] = useState(initialTopic ? `${initialTopic.name} ödevi` : "");
  const [count, setCount] = useState(10);
  const [due, setDue] = useState(defaultDue());
  const [noDue, setNoDue] = useState(false);
  const [same, setSame] = useState(true);
  const [note, setNote] = useState("");

  useEffect(() => {
    if (!subjectSlug && subjects.data?.[0]) setSubjectSlug(subjects.data[0].slug);
  }, [subjects.data, subjectSlug]);

  // Başlık boşsa seçilen konulardan öner
  useEffect(() => {
    if (title || selected.size === 0) return;
    const names = [...selected.values()];
    setTitle(names.length === 1 ? `${names[0]} ödevi` : `${names.length} konuluk karma ödev`);
  }, [selected, title]);

  const create = api.classroom.createAssignment.useMutation({
    onSuccess: () => {
      void utils.classroom.invalidate();
      onClose();
    },
  });

  function toggle(id: string, name: string) {
    setSelected((prev) => {
      const next = new Map(prev);
      if (next.has(id)) next.delete(id);
      else next.set(id, name);
      return next;
    });
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:px-4">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <form
        onSubmit={(e) => {
          e.preventDefault();
          create.mutate({
            classroomId,
            title,
            note: note || undefined,
            topicIds: [...selected.keys()],
            count,
            dueAt: noDue ? null : new Date(due),
            sameQuestions: same,
          });
        }}
        className="card animate-rise relative flex max-h-[92vh] w-full max-w-2xl flex-col rounded-b-none sm:rounded-b-2xl"
      >
        <div className="flex items-center justify-between border-b border-line px-6 py-4">
          <h2 className="text-lg font-extrabold">Yeni ödev</h2>
          <button type="button" onClick={onClose} className="rounded-lg p-1.5 text-ink-3 hover:bg-paper-2" aria-label="Kapat">
            <X className="size-4" />
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
          <div>
            <span className="label">Konular</span>
            {!subjects.data ? (
              <Skeleton className="h-10" />
            ) : (
              <select className="input" value={subjectSlug} onChange={(e) => setSubjectSlug(e.target.value)}>
                {subjects.data.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.name}
                  </option>
                ))}
              </select>
            )}
            <div className="mt-2 grid max-h-52 gap-1.5 overflow-y-auto sm:grid-cols-2">
              {subject.data?.topics.map((t) => {
                const on = selected.has(t.id);
                return (
                  <button
                    type="button"
                    key={t.id}
                    onClick={() => toggle(t.id, t.name)}
                    className={cn(
                      "flex items-center gap-2.5 rounded-lg border-2 px-2.5 py-2 text-left text-sm font-semibold transition",
                      on ? "border-brand bg-brand-soft" : "border-line hover:border-line-2",
                    )}
                  >
                    <span
                      className={cn(
                        "flex size-4.5 shrink-0 items-center justify-center rounded border-2",
                        on ? "border-brand bg-brand text-white" : "border-line-2",
                      )}
                    >
                      {on && <Check className="size-3" strokeWidth={4} />}
                    </span>
                    <span className="min-w-0 flex-1 truncate">{t.name}</span>
                    <span className="text-xs font-normal text-ink-3">{t.poolSize}</span>
                  </button>
                );
              })}
            </div>
            <p className="mt-1.5 text-xs text-ink-3">
              {selected.size} konu seçili · sağdaki sayılar havuzdaki soru sayısı
            </p>
          </div>

          <div>
            <label htmlFor="atitle" className="label">
              Ödev adı
            </label>
            <input id="atitle" className="input" value={title} onChange={(e) => setTitle(e.target.value)} maxLength={80} />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <span className="label">Soru sayısı</span>
              <div className="flex flex-wrap gap-1.5">
                {COUNTS.map((n) => (
                  <button
                    type="button"
                    key={n}
                    onClick={() => setCount(n)}
                    className={cn(
                      "h-10 min-w-12 rounded-lg border-2 px-3 text-sm font-bold",
                      count === n ? "border-brand bg-brand-soft text-brand-dark" : "border-line text-ink-2",
                    )}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label htmlFor="adue" className="label">
                Teslim tarihi
              </label>
              <input
                id="adue"
                type="datetime-local"
                className="input"
                value={due}
                disabled={noDue}
                onChange={(e) => setDue(e.target.value)}
              />
              <label className="mt-1.5 flex items-center gap-2 text-xs text-ink-2">
                <input type="checkbox" checked={noDue} onChange={(e) => setNoDue(e.target.checked)} className="accent-[#2756c9]" />
                Süresiz
              </label>
            </div>
          </div>

          <div>
            <span className="label">Sorular</span>
            <div className="grid gap-2 sm:grid-cols-2">
              {[
                [true, "Herkese aynı sorular", "Soru bazında analiz görürsün: sınıfın hangi şıkka düştüğü, hangi kavram yanılgısının yaygın olduğu."],
                [false, "Herkese farklı sorular", "Kopya riski azalır, her öğrenci daha önce görmediği soruları çözer. Analiz konu bazında olur."],
              ].map(([v, t, d]) => (
                <button
                  type="button"
                  key={String(v)}
                  onClick={() => setSame(v as boolean)}
                  className={cn(
                    "rounded-xl border-2 p-3 text-left transition",
                    same === v ? "border-brand bg-brand-soft" : "border-line hover:border-line-2",
                  )}
                >
                  <div className="text-sm font-bold">{t as string}</div>
                  <div className="mt-1 text-xs leading-relaxed text-ink-2">{d as string}</div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="anote" className="label">
              Öğrencilere not <span className="font-normal text-ink-3">(isteğe bağlı)</span>
            </label>
            <textarea
              id="anote"
              className="input h-20 resize-none py-2.5"
              maxLength={500}
              placeholder="Örn. Önce konu anlatımını okuyun."
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </div>

          {create.error && <ErrorBox message={create.error.message} />}
        </div>

        <div className="flex justify-end gap-2 border-t border-line px-6 py-4">
          <button type="button" onClick={onClose} className="btn btn-ghost btn-sm">
            Vazgeç
          </button>
          <button
            className="btn btn-primary btn-sm"
            disabled={create.isPending || selected.size === 0 || title.trim().length < 2}
          >
            {create.isPending && <Spinner />}
            Ödevi ver
          </button>
        </div>
      </form>
    </div>
  );
}
