"use client";

import "katex/contrib/mhchem";

import katex from "katex";
import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

import { cn } from "~/lib/utils";
import { PALETTE } from "~/lib/formula-palette";

function render(tex: string, display = false) {
  try {
    return { html: katex.renderToString(tex, { throwOnError: true, displayMode: display, strict: false }), error: null };
  } catch (e) {
    return { html: "", error: e instanceof Error ? e.message.replace(/^KaTeX parse error: /, "") : String(e) };
  }
}

/**
 * Formül editörü: hazır şablonlardan seç ya da LaTeX yaz, önizlemeyi gör, metne ekle.
 * Seçili metin LaTeX ise ($...$ içindeyse) düzenlemek için kutuya gelir.
 */
export function FormulaDialog({
  initial,
  defaultGroup,
  onInsert,
  onClose,
}: {
  initial: string;
  defaultGroup: string;
  onInsert: (tex: string, display: boolean) => void;
  onClose: () => void;
}) {
  const [tex, setTex] = useState(initial);
  const [group, setGroup] = useState(defaultGroup);
  const [display, setDisplay] = useState(false);
  const ref = useRef<HTMLTextAreaElement>(null);
  const preview = useMemo(() => (tex.trim() ? render(tex, true) : null), [tex]);
  const items = PALETTE.find((g) => g.id === group)?.items ?? [];

  useEffect(() => {
    ref.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  // Şablonu imlecin olduğu yere ekle
  function add(snippet: string) {
    const el = ref.current;
    const start = el?.selectionStart ?? tex.length;
    const end = el?.selectionEnd ?? tex.length;
    const next = tex.slice(0, start) + snippet + tex.slice(end);
    setTex(next);
    requestAnimationFrame(() => {
      el?.focus();
      el?.setSelectionRange(start + snippet.length, start + snippet.length);
    });
  }

  // Yapışkan araç çubuğunun katmanından çıkıp sayfanın en üstünde açılsın
  return createPortal(
    <div className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center sm:px-4">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="card animate-rise relative flex max-h-[92vh] w-full max-w-3xl flex-col rounded-b-none sm:rounded-b-2xl">
        <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
          <h2 className="font-extrabold">Formül editörü</h2>
          <button onClick={onClose} className="rounded-lg p-1.5 text-ink-3 hover:bg-paper-2" aria-label="Kapat">
            <X className="size-4" />
          </button>
        </div>

        <div className="flex gap-1 overflow-x-auto border-b border-line px-3 py-2">
          {PALETTE.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setGroup(g.id)}
              className={cn(
                "shrink-0 rounded-lg px-2.5 py-1 text-sm font-bold whitespace-nowrap",
                group === g.id ? "bg-ink text-paper" : "text-ink-2 hover:bg-paper-2",
              )}
            >
              {g.label}
            </button>
          ))}
        </div>

        <div className="grid flex-1 grid-cols-2 gap-1.5 overflow-y-auto p-3 sm:grid-cols-4">
          {items.map((it) => {
            const r = render(it.tex);
            return (
              <button
                key={it.label + it.tex}
                type="button"
                onClick={() => add(it.tex)}
                title={it.tex}
                className="flex min-h-16 flex-col items-center justify-center gap-1 rounded-xl border border-line px-2 py-2 text-center hover:border-brand hover:bg-brand-soft"
              >
                <span className="max-w-full overflow-hidden text-[13px]" dangerouslySetInnerHTML={{ __html: r.html || it.tex }} />
                <span className="text-[10.5px] font-semibold text-ink-3">{it.label}</span>
              </button>
            );
          })}
        </div>

        <div className="space-y-3 border-t border-line p-4">
          <div>
            <label htmlFor="tex" className="label">
              LaTeX <span className="font-normal text-ink-3">(şablona tıkla ya da doğrudan yaz)</span>
            </label>
            <textarea
              id="tex"
              ref={ref}
              value={tex}
              onChange={(e) => setTex(e.target.value)}
              rows={3}
              spellCheck={false}
              className="input h-auto resize-y py-2 font-mono text-sm"
              placeholder="\lim_{x \to 2} \dfrac{x^2 - 4}{x - 2}"
            />
          </div>
          <div className="min-h-16 rounded-xl bg-paper px-4 py-3">
            {!preview ? (
              <p className="text-sm text-ink-3">Önizleme burada görünecek.</p>
            ) : preview.error ? (
              <p className="text-sm font-semibold text-bad">Formül hatası: {preview.error}</p>
            ) : (
              <div className="overflow-x-auto" dangerouslySetInnerHTML={{ __html: preview.html }} />
            )}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={display} onChange={(e) => setDisplay(e.target.checked)} className="accent-[#2756c9]" />
              Ayrı satırda, ortalanmış
            </label>
            <span className="flex-1" />
            <button type="button" onClick={onClose} className="btn btn-ghost btn-sm">
              Vazgeç
            </button>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              disabled={!tex.trim() || !!preview?.error}
              onClick={() => onInsert(tex.trim(), display)}
            >
              Metne ekle
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
