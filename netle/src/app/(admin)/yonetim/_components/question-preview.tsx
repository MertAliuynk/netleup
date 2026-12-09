"use client";

import { useEffect, useRef, useState } from "react";
import { Check, RotateCcw, X } from "lucide-react";

import { InlineMarkdown, Markdown, QuestionBody } from "~/components/markdown";
import { cn, DIFFICULTY_LABEL, LETTERS } from "~/lib/utils";

const ACC: Record<string, string> = { A: "A'yı", B: "B'yi", C: "C'yi", D: "D'yi", E: "E'yi" };

/**
 * Öğrenci ekranının birebir kopyası. Bir şıkka tıklayınca o şıkkı seçen öğrencinin
 * göreceği geri bildirim ve çözüm görünür.
 */
export function QuestionPreview({
  passage,
  stem,
  options,
  correctIndex,
  distractors,
  solution,
  altSolution,
  topicName,
  subjectName,
  difficulty,
  code,
  onFormulaErrors,
}: {
  passage: string | null;
  stem: string;
  options: string[];
  correctIndex: number;
  distractors: string[];
  solution: string;
  altSolution: string;
  topicName?: string;
  subjectName?: string;
  difficulty: number;
  code?: string | null;
  onFormulaErrors?: (n: number) => void;
}) {
  const [picked, setPicked] = useState<number | null>(null);
  const ref = useRef<HTMLDivElement>(null);

  // KaTeX hatalı formülleri kırmızı "katex-error" olarak işaretler; say ve bildir.
  useEffect(() => {
    const t = setTimeout(() => {
      onFormulaErrors?.(ref.current?.querySelectorAll(".katex-error, .plot-error").length ?? 0);
    }, 150);
    return () => clearTimeout(t);
  });

  const answered = picked !== null;
  const isCorrect = picked === correctIndex;
  const note = picked !== null && !isCorrect ? distractors[picked]?.trim() : "";

  return (
    <div ref={ref}>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <span className="text-sm font-extrabold">Soru 1</span>
        {subjectName && topicName && (
          <span className="chip">
            {subjectName} · {topicName}
          </span>
        )}
        <span className="chip">{DIFFICULTY_LABEL[difficulty]}</span>
        {code && <span className="ml-auto font-mono text-xs text-ink-3">{code}</span>}
      </div>

      <div className="card px-5 py-6">
        {stem.trim() || passage ? (
          <QuestionBody passage={passage} stem={stem} />
        ) : (
          <p className="text-ink-3">Soru kökü burada görünecek.</p>
        )}
      </div>

      <div className="mt-3 space-y-2">
        {options.map((opt, i) => {
          const correct = answered && i === correctIndex;
          const wrongPick = answered && i === picked && !isCorrect;
          return (
            <button
              key={i}
              type="button"
              onClick={() => setPicked(i)}
              className={cn(
                "flex w-full items-center gap-3 rounded-2xl border-2 bg-surface px-3.5 py-2.5 text-left transition",
                !answered && "border-line hover:border-line-2",
                correct && "border-ok bg-ok-soft",
                wrongPick && "border-bad bg-bad-soft",
                answered && !correct && !wrongPick && "border-line opacity-55",
              )}
            >
              <span
                className={cn(
                  "flex size-8 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold",
                  correct ? "bg-ok text-white" : wrongPick ? "bg-bad text-white" : "bg-paper-2 text-ink-2",
                )}
              >
                {correct ? <Check className="size-4" strokeWidth={3} /> : wrongPick ? <X className="size-4" strokeWidth={3} /> : LETTERS[i]}
              </span>
              {opt.trim() ? (
                <InlineMarkdown className="text-[15.5px] font-medium">{opt}</InlineMarkdown>
              ) : (
                <span className="text-sm text-ink-3">boş</span>
              )}
            </button>
          );
        })}
      </div>

      {!answered ? (
        <p className="mt-3 text-center text-xs text-ink-3">
          Bir şıkka tıkla: o şıkkı seçen öğrencinin göreceği geri bildirimi gör.
        </p>
      ) : (
        <div className="mt-4 space-y-3">
          <div className={cn("rounded-2xl border-2 px-4 py-3", isCorrect ? "border-ok/40 bg-ok-soft" : "border-bad/30 bg-bad-soft")}>
            <div className={cn("flex items-center gap-2 font-extrabold", isCorrect ? "text-ok-dark" : "text-bad-dark")}>
              {isCorrect ? <Check className="size-4" strokeWidth={3} /> : <X className="size-4" strokeWidth={3} />}
              {isCorrect ? "Doğru!" : `Yanlış. Doğru cevap ${LETTERS[correctIndex]}.`}
            </div>
            {!isCorrect &&
              (note ? (
                <p className="mt-1.5 text-[15px]">
                  <b>{ACC[LETTERS[picked]!]} seçtin.</b> <InlineMarkdown>{note}</InlineMarkdown>
                </p>
              ) : (
                <p className="mt-1.5 text-sm font-semibold text-warn">
                  Bu şık için hata notu yazılmamış; öğrenci açıklama görmeyecek.
                </p>
              ))}
          </div>
          <div className="card px-4 py-4">
            <div className="eyebrow mb-2">Çözüm</div>
            {solution.trim() ? <Markdown>{solution}</Markdown> : <p className="text-sm text-bad">Çözüm yazılmadı.</p>}
            {altSolution.trim() && (
              <>
                <div className="eyebrow mt-4 mb-2">Pratik yol</div>
                <Markdown>{altSolution}</Markdown>
              </>
            )}
          </div>
          <button type="button" onClick={() => setPicked(null)} className="btn btn-ghost btn-sm">
            <RotateCcw className="size-4" />
            Sıfırla
          </button>
        </div>
      )}
    </div>
  );
}
