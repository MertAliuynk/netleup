"use client";

import { useState } from "react";
import { X } from "lucide-react";

import { api } from "~/trpc/react";
import { cn } from "~/lib/utils";

const REASONS = [
  { value: "wrong-answer", label: "Cevap anahtarı yanlış" },
  { value: "no-answer", label: "Doğru cevap şıklarda yok" },
  { value: "unclear", label: "Soru anlaşılmıyor / eksik bilgi var" },
  { value: "typo", label: "Yazım veya formül hatası" },
  { value: "other", label: "Başka bir sorun" },
] as const;

type Reason = (typeof REASONS)[number]["value"];

export function ReportDialog({
  questionId,
  onClose,
}: {
  questionId: string;
  onClose: () => void;
}) {
  const [reason, setReason] = useState<Reason>("wrong-answer");
  const [note, setNote] = useState("");
  const report = api.question.report.useMutation();

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center px-4 pb-4 sm:items-center sm:pb-0">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="card animate-rise relative w-full max-w-md p-6">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 rounded-lg p-1.5 text-ink-3 hover:bg-paper-2 hover:text-ink"
          aria-label="Kapat"
        >
          <X className="size-4" />
        </button>

        {report.isSuccess ? (
          <div className="py-4 text-center">
            <p className="text-lg font-extrabold">Teşekkürler!</p>
            <p className="mt-1.5 text-sm text-ink-2">
              Bildirimin kaydedildi. Bu soru incelenecek.
            </p>
            <button onClick={onClose} className="btn btn-secondary btn-sm mt-5">
              Kapat
            </button>
          </div>
        ) : (
          <>
            <h2 className="text-lg font-extrabold">Soruda hata mı var?</h2>
            <p className="mt-1 text-sm text-ink-2">
              Bildirdiğin sorular incelenir; birden fazla kişinin bildirdiği sorular havuzdan
              çıkarılır.
            </p>
            <div className="mt-5 space-y-2">
              {REASONS.map((r) => (
                <label
                  key={r.value}
                  className={cn(
                    "flex cursor-pointer items-center gap-3 rounded-xl border-2 px-3.5 py-2.5 text-[15px] font-semibold transition",
                    reason === r.value ? "border-brand bg-brand-soft" : "border-line hover:border-line-2",
                  )}
                >
                  <input
                    type="radio"
                    name="reason"
                    value={r.value}
                    checked={reason === r.value}
                    onChange={() => setReason(r.value)}
                    className="accent-[#2756c9]"
                  />
                  {r.label}
                </label>
              ))}
            </div>
            <textarea
              className="input mt-3 h-24 resize-none py-2.5"
              placeholder="İstersen kısaca açıkla (isteğe bağlı)"
              maxLength={500}
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
            <div className="mt-5 flex justify-end gap-2">
              <button onClick={onClose} className="btn btn-ghost btn-sm">
                Vazgeç
              </button>
              <button
                className="btn btn-primary btn-sm"
                disabled={report.isPending}
                onClick={() =>
                  report.mutate({ questionId, reason, note: note.trim() || undefined })
                }
              >
                Bildir
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
