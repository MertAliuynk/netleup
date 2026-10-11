"use client";

import { useEffect, useState } from "react";
import { Monitor, Moon, Sun } from "lucide-react";

import { cn } from "~/lib/utils";

export type ThemePref = "light" | "dark" | "system";
const KEY = "netle-theme";

/**
 * Sayfa boyanmadan önce çalışır (layout <head> içinde), böylece karanlık modda beyaz yanıp sönme olmaz.
 */
export const themeInitScript = `(function(){try{var p=localStorage.getItem("${KEY}")||"system";var d=p==="dark"||(p==="system"&&matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.classList.toggle("dark",d)}catch(e){}})()`;

function apply(pref: ThemePref) {
  const dark =
    pref === "dark" ||
    (pref === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.classList.toggle("dark", dark);
}

function readPref(): ThemePref {
  try {
    const v = localStorage.getItem(KEY);
    return v === "light" || v === "dark" ? v : "system";
  } catch {
    return "system";
  }
}

export function useTheme() {
  const [pref, setPref] = useState<ThemePref>("system");

  useEffect(() => {
    setPref(readPref());
  }, []);

  // "Sistem" seçiliyken işletim sistemi teması değişirse takip et.
  useEffect(() => {
    if (pref !== "system") return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => apply("system");
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [pref]);

  function set(p: ThemePref) {
    setPref(p);
    try {
      localStorage.setItem(KEY, p);
    } catch {
      // gizli sekme vb.
    }
    apply(p);
  }

  return { pref, set };
}

const OPTIONS = [
  { value: "light", label: "Açık", icon: Sun },
  { value: "dark", label: "Koyu", icon: Moon },
  { value: "system", label: "Sistem", icon: Monitor },
] as const;

/** Üç seçenekli tema seçici (ayarlar sayfası) */
export function ThemeSelect() {
  const { pref, set } = useTheme();
  return (
    <div className="grid grid-cols-3 gap-2">
      {OPTIONS.map((o) => (
        <button
          key={o.value}
          type="button"
          onClick={() => set(o.value)}
          className={cn(
            "flex h-20 flex-col items-center justify-center gap-1.5 rounded-xl border-2 text-sm font-bold transition",
            pref === o.value
              ? "border-brand bg-brand-soft text-brand-dark"
              : "border-line text-ink-2 hover:border-line-2",
          )}
        >
          <o.icon className="size-5" />
          {o.label}
        </button>
      ))}
    </div>
  );
}

/** Tek tıkla açık/koyu arasında geçiş yapan küçük düğme */
export function ThemeToggle({ className }: { className?: string }) {
  const { set } = useTheme();
  return (
    <button
      type="button"
      onClick={() => set(document.documentElement.classList.contains("dark") ? "light" : "dark")}
      className={cn("rounded-lg p-2 text-ink-3 hover:bg-paper-2 hover:text-ink", className)}
      title="Açık / koyu tema"
      aria-label="Temayı değiştir"
    >
      <Sun className="hidden size-4 dark:block" />
      <Moon className="size-4 dark:hidden" />
    </button>
  );
}
