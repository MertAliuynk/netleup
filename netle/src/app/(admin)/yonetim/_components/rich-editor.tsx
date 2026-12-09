"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import {
  Bold,
  CircleHelp,
  FlaskConical,
  ImagePlus,
  Italic,
  LineChart,
  List,
  ListOrdered,
  Minus,
  MoveHorizontal,
  Sigma,
  SquareStack,
  Table,
  Underline,
} from "lucide-react";

import { cn } from "~/lib/utils";
import { Spinner } from "~/components/ui";
import { FormulaDialog } from "./formula-dialog";

// ---------------------------------------------------------------------------
// Araç çubuğu en son odaklanan alana uygulanır.
// ---------------------------------------------------------------------------

type Active = {
  el: HTMLTextAreaElement | HTMLInputElement;
  set: (v: string) => void;
  label: string;
};

const Ctx = createContext<{
  active: Active | null;
  setActive: (a: Active) => void;
} | null>(null);

export function RichEditorProvider({ children }: { children: React.ReactNode }) {
  const [active, setActive] = useState<Active | null>(null);
  return <Ctx.Provider value={{ active, setActive }}>{children}</Ctx.Provider>;
}

function useRich() {
  const c = useContext(Ctx);
  if (!c) throw new Error("RichEditorProvider eksik");
  return c;
}

/** Seçili metni sarmalar ya da imlecin olduğu yere ekler. */
function apply(a: Active, before: string, after = "", placeholder = "") {
  const el = a.el;
  const start = el.selectionStart ?? el.value.length;
  const end = el.selectionEnd ?? el.value.length;
  const selected = el.value.slice(start, end) || placeholder;
  const next = el.value.slice(0, start) + before + selected + after + el.value.slice(end);
  a.set(next);
  requestAnimationFrame(() => {
    el.focus();
    const s = start + before.length;
    el.setSelectionRange(s, s + selected.length);
  });
}

/** Satır başına ekleme (liste, öncül) */
function insertBlock(a: Active, text: string) {
  const el = a.el;
  const start = el.selectionStart ?? el.value.length;
  const needsNl = start > 0 && el.value[start - 1] !== "\n";
  const ins = (needsNl ? "\n" : "") + text;
  const next = el.value.slice(0, start) + ins + el.value.slice(start);
  a.set(next);
  requestAnimationFrame(() => {
    el.focus();
    el.setSelectionRange(start + ins.length, start + ins.length);
  });
}

// ---------------------------------------------------------------------------

export function RichTextarea({
  label,
  hint,
  value,
  onChange,
  rows = 4,
  placeholder,
  className,
  inputClassName,
  singleLine,
  id,
}: {
  label?: React.ReactNode;
  hint?: React.ReactNode;
  value: string;
  onChange: (v: string) => void;
  rows?: number;
  placeholder?: string;
  className?: string;
  inputClassName?: string;
  singleLine?: boolean;
  id?: string;
}) {
  const { active, setActive } = useRich();
  const ref = useRef<HTMLTextAreaElement>(null);
  const isActive = active?.el === ref.current && !!ref.current;

  // İçerik büyüdükçe kutu da büyüsün
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.max(el.scrollHeight + 2, singleLine ? 44 : rows * 24)}px`;
  }, [value, rows, singleLine]);

  const labelText = typeof label === "string" ? label : "alan";

  return (
    <div className={className}>
      {label && (
        <label htmlFor={id} className="label">
          {label}
        </label>
      )}
      <textarea
        id={id}
        ref={ref}
        value={value}
        rows={singleLine ? 1 : rows}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        onFocus={(e) => setActive({ el: e.currentTarget, set: onChange, label: labelText })}
        onKeyDown={(e) => {
          if (!(e.ctrlKey || e.metaKey) || !ref.current) return;
          const a = { el: ref.current, set: onChange, label: labelText };
          const k = e.key.toLowerCase();
          if (k === "b") {
            e.preventDefault();
            apply(a, "**", "**", "kalın");
          } else if (k === "i") {
            e.preventDefault();
            apply(a, "*", "*", "italik");
          } else if (k === "u") {
            e.preventDefault();
            apply(a, "++", "++", "altı çizili");
          }
        }}
        spellCheck
        lang="tr"
        className={cn(
          "w-full resize-none rounded-xl border bg-surface px-3.5 py-2.5 text-[15px] leading-relaxed text-ink outline-none transition placeholder:text-ink-3",
          isActive ? "border-brand ring-4 ring-brand/15" : "border-line-2",
          inputClassName,
        )}
      />
      {hint && <p className="mt-1 text-xs text-ink-3">{hint}</p>}
    </div>
  );
}

// ---------------------------------------------------------------------------

function ToolButton({
  title,
  onClick,
  children,
  disabled,
}: {
  title: string;
  onClick: () => void;
  children: React.ReactNode;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      title={title}
      aria-label={title}
      disabled={disabled}
      // Odak textarea'dan kaçmasın
      onMouseDown={(e) => e.preventDefault()}
      onClick={onClick}
      className="flex h-8 min-w-8 items-center justify-center rounded-md px-1.5 text-sm font-bold text-ink-2 transition hover:bg-paper-2 hover:text-ink disabled:opacity-35"
    >
      {children}
    </button>
  );
}

function Sep() {
  return <span className="mx-1 h-5 w-px bg-line" />;
}

const GRAPH_TEMPLATE = "```grafik\nf(x) = x^2 - 4\nx: -4..4\n```\n";
const NUMBERLINE_TEMPLATE = "```sayidogrusu\n[-2, 3)\n```\n";
const CALLOUT_MENU: Array<[string, string]> = [
  ["TANIM", "Tanım"],
  ["KURAL", "Kural"],
  ["FORMÜL", "Formül"],
  ["DİKKAT", "Dikkat"],
  ["İPUCU", "İpucu"],
  ["ÖRNEK", "Örnek"],
  ["ÇÖZÜM", "Açılır çözüm"],
  ["ÖZET", "Özet"],
];

export function Toolbar({ className, paletteGroup = "temel" }: { className?: string; paletteGroup?: string }) {
  const { active } = useRich();
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [help, setHelp] = useState(false);
  const [formula, setFormula] = useState<null | { target: Active; start: number; end: number; initial: string }>(null);
  const [calloutMenu, setCalloutMenu] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const off = !active;

  /** Seçili metin $...$ ise içini düzenlemek için aç */
  function openFormula() {
    if (!active) return;
    const el = active.el;
    const start = el.selectionStart ?? el.value.length;
    const end = el.selectionEnd ?? el.value.length;
    const sel = el.value.slice(start, end);
    const m = /^\$\$?([\s\S]*?)\$?\$$/.exec(sel.trim());
    setFormula({ target: active, start, end, initial: m ? m[1]!.trim() : sel });
  }

  function insertFormula(tex: string, display: boolean) {
    if (!formula) return;
    const { target, start, end } = formula;
    const v = target.el.value;
    const ins = display ? `\n$$\n${tex}\n$$\n` : `$${tex}$`;
    target.set(v.slice(0, start) + ins + v.slice(end));
    setFormula(null);
    requestAnimationFrame(() => {
      target.el.focus();
      target.el.setSelectionRange(start + ins.length, start + ins.length);
    });
  }

  const run = useCallback(
    (fn: (a: Active) => void) => {
      if (active) fn(active);
    },
    [active],
  );

  async function upload(file: File) {
    if (!active) return;
    setUploading(true);
    setUploadError(null);
    const target = active;
    try {
      const body = new FormData();
      body.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body });
      const json = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !json.url) throw new Error(json.error ?? "Yüklenemedi");
      insertBlock(target, `![şekil](${json.url})\n`);
    } catch (e) {
      setUploadError(e instanceof Error ? e.message : "Yüklenemedi");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className={cn("rounded-xl border border-line bg-surface", className)}>
      <div className="flex flex-wrap items-center gap-0.5 p-1.5">
        <ToolButton title="Kalın (Ctrl+B)" disabled={off} onClick={() => run((a) => apply(a, "**", "**", "kalın"))}>
          <Bold className="size-4" />
        </ToolButton>
        <ToolButton title="İtalik (Ctrl+I)" disabled={off} onClick={() => run((a) => apply(a, "*", "*", "italik"))}>
          <Italic className="size-4" />
        </ToolButton>
        <ToolButton title="Altı çizili (Ctrl+U)" disabled={off} onClick={() => run((a) => apply(a, "++", "++", "sözcük"))}>
          <Underline className="size-4" />
        </ToolButton>
        <ToolButton
          title="Olumsuz kök vurgusu: kalın + altı çizili"
          disabled={off}
          onClick={() => run((a) => apply(a, "**++", "++**", "değildir"))}
        >
          <span className="text-xs underline underline-offset-2">değil</span>
        </ToolButton>
        <Sep />
        <ToolButton title="Boşluk [[ ]]" disabled={off} onClick={() => run((a) => apply(a, "[[ ", " ]]", ""))}>
          <Minus className="size-4" />
          <span className="text-[10px]">boşluk</span>
        </ToolButton>
        {["I", "II", "III", "IV", "V"].map((n) => (
          <ToolButton key={n} title={`(${n}) işareti`} disabled={off} onClick={() => run((a) => apply(a, `{${n}}`))}>
            ({n})
          </ToolButton>
        ))}
        <ToolButton
          title="Öncül listesi (I. II. III.)"
          disabled={off}
          onClick={() => run((a) => insertBlock(a, "I. \nII. \nIII. \n"))}
        >
          <ListOrdered className="size-4" />
        </ToolButton>
        <ToolButton title="Madde listesi" disabled={off} onClick={() => run((a) => insertBlock(a, "- "))}>
          <List className="size-4" />
        </ToolButton>
        <Sep />
        <ToolButton title="Formül editörü: limit, türev, integral, kimya… (seçili formülü düzenler)" disabled={off} onClick={openFormula}>
          <Sigma className="size-4" />
          <span className="text-[11px]">Formül</span>
        </ToolButton>
        <ToolButton title="Hızlı formül $...$" disabled={off} onClick={() => run((a) => apply(a, "$", "$", "x^2"))}>
          <span className="text-xs">$x$</span>
        </ToolButton>
        <ToolButton title="Ortalanmış formül $$...$$" disabled={off} onClick={() => run((a) => insertBlock(a, "$$\n\n$$\n"))}>
          <span className="text-xs">$$</span>
        </ToolButton>
        <ToolButton title="Kesir" disabled={off} onClick={() => run((a) => apply(a, "$\\dfrac{", "}{b}$", "a"))}>
          <span className="text-xs">a/b</span>
        </ToolButton>
        <ToolButton title="Karekök" disabled={off} onClick={() => run((a) => apply(a, "$\\sqrt{", "}$", "x"))}>
          √
        </ToolButton>
        <ToolButton title="Üs" disabled={off} onClick={() => run((a) => apply(a, "$x^{", "}$", "2"))}>
          <span className="text-xs">x²</span>
        </ToolButton>
        <ToolButton title="Ondalık virgül {,}" disabled={off} onClick={() => run((a) => apply(a, "{,}"))}>
          <span className="text-xs">2,5</span>
        </ToolButton>
        <ToolButton title="Kimya formülü \ce{...}" disabled={off} onClick={() => run((a) => apply(a, "$\\ce{", "}$", "H2O"))}>
          <FlaskConical className="size-4" />
        </ToolButton>
        <Sep />
        <ToolButton title="Fonksiyon grafiği (site çizer)" disabled={off} onClick={() => run((a) => insertBlock(a, GRAPH_TEMPLATE))}>
          <LineChart className="size-4" />
        </ToolButton>
        <ToolButton title="Sayı doğrusu / aralık" disabled={off} onClick={() => run((a) => insertBlock(a, NUMBERLINE_TEMPLATE))}>
          <MoveHorizontal className="size-4" />
        </ToolButton>
        <span className="relative">
          <ToolButton title="Kutucuk: Tanım, Dikkat, İpucu, Örnek…" disabled={off} onClick={() => setCalloutMenu((v) => !v)}>
            <SquareStack className="size-4" />
          </ToolButton>
          {calloutMenu && active && (
            <span className="absolute top-9 left-0 z-30 flex w-44 flex-col rounded-xl border border-line bg-surface p-1 shadow-lg">
              {CALLOUT_MENU.map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => {
                    insertBlock(active, `> [!${key}]\n> \n`);
                    setCalloutMenu(false);
                  }}
                  className="rounded-lg px-3 py-1.5 text-left text-sm font-semibold hover:bg-paper-2"
                >
                  {label}
                </button>
              ))}
            </span>
          )}
        </span>
        <Sep />
        <ToolButton
          title="Tablo"
          disabled={off}
          onClick={() => run((a) => insertBlock(a, "| Başlık 1 | Başlık 2 | Başlık 3 |\n|---|---|---|\n|  |  |  |\n|  |  |  |\n"))}
        >
          <Table className="size-4" />
        </ToolButton>
        <ToolButton title="Görsel yükle (PNG, JPG, WEBP)" disabled={off || uploading} onClick={() => fileRef.current?.click()}>
          {uploading ? <Spinner /> : <ImagePlus className="size-4" />}
        </ToolButton>
        <input
          ref={fileRef}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) void upload(f);
            e.target.value = "";
          }}
        />
        <span className="flex-1" />
        <span className="hidden pr-2 text-xs text-ink-3 md:inline">
          {active ? `Yazılacak alan: ${active.label}` : "Bir alana tıkla"}
        </span>
        <ToolButton title="Yazım rehberi" onClick={() => setHelp((h) => !h)}>
          <CircleHelp className="size-4" />
        </ToolButton>
      </div>
      {uploadError && <p className="px-3 pb-2 text-xs font-semibold text-bad">{uploadError}</p>}
      {help && <SyntaxHelp />}
      {formula && (
        <FormulaDialog
          initial={formula.initial}
          defaultGroup={paletteGroup}
          onInsert={insertFormula}
          onClose={() => setFormula(null)}
        />
      )}
    </div>
  );
}

const SYNTAX: Array<[string, string]> = [
  ["**kalın**", "Kalın yazı"],
  ["*italik*", "İtalik"],
  ["++sözcük++", "Altı çizili (altı çizili sözcük soruları)"],
  ["**++değildir++**", "Olumsuz kök vurgusu (ÖSYM biçimi)"],
  ["[[ ]]", "Boşluk çizgisi (boşluk doldurma)"],
  ["[[I]]", "İçinde numara olan boşluk"],
  ["{I} {II} {3}", "(I) (II) (3) işaretleri: noktalama yerleri, numaralı cümleler"],
  ["I. ... (her biri ayrı satırda)", "Öncüller"],
  ["$x^2 + \\dfrac{1}{2}$", "Satır içi formül"],
  ["$$ ... $$", "Ortalanmış formül"],
  ["$2{,}5$", "Formülde ondalık virgül"],
  ["$\\lim_{x \\to 2} f(x)$", "Limit (Formül editöründe hazır şablonlar var)"],
  ["$f'(x)$, $\\int_0^2 x\\,dx$", "Türev, belirli integral"],
  ["$\\ce{2H2 + O2 -> 2H2O}$", "Kimya tepkimesi"],
  ["```grafik … ```", "Fonksiyon grafiği: f(x) = x^2 - 4, x: -4..4, alan: -2..2, nokta: 2, 0 A, bos: 1, 3, dikey: 2, eksen: t, v"],
  ["```sayidogrusu … ```", "Sayı doğrusu: her satıra [-2, 3) ya da (5, ∞); nokta: 7, bos: 0"],
  ["> [!DİKKAT] Başlık", "Kutucuk: TANIM, KURAL, FORMÜL, DİKKAT, İPUCU, ÖRNEK, ÖZET; ÇÖZÜM açılır kapanır"],
  ["Tek satır atla", "Alt satıra geçer (şiir, dize)"],
  ["Boş satır bırak", "Yeni paragraf"],
  ["| a | b |  (tablo)", "Tablo: ilk satır başlık, ikinci satır |---|"],
  ["![şekil](adres)", "Görsel (Görsel yükle butonu kendisi ekler)"],
];

function SyntaxHelp() {
  return (
    <div className="grid gap-x-6 gap-y-1.5 border-t border-line px-4 py-3 text-xs sm:grid-cols-2">
      {SYNTAX.map(([code, desc]) => (
        <div key={code} className="flex gap-3">
          <code className="w-44 shrink-0 rounded bg-paper-2 px-1.5 py-0.5 font-mono text-[11px] text-ink">{code}</code>
          <span className="text-ink-2">{desc}</span>
        </div>
      ))}
    </div>
  );
}
