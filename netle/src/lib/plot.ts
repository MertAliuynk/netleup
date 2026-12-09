// Soru ve konu anlatımlarındaki ```grafik ve ```sayidogrusu bloklarının okunması.
// İfadeler eval ile DEĞİL, küçük bir ayrıştırıcıyla hesaplanır (güvenli).

// ---------------------------------------------------------------------------
// İfade ayrıştırıcı: + - * / ^, parantez, x, sayılar, sin cos tan cot ln log sqrt abs exp, pi, e
// Örtük çarpma desteklenir: 2x, 3(x+1), x(x-1), 2sin(x)
// ---------------------------------------------------------------------------

type Fn = (x: number) => number;

const FUNCS: Record<string, (v: number) => number> = {
  sin: Math.sin,
  cos: Math.cos,
  tan: Math.tan,
  cot: (v) => 1 / Math.tan(v),
  ln: Math.log,
  log: Math.log10,
  sqrt: Math.sqrt,
  kok: Math.sqrt,
  abs: Math.abs,
  exp: Math.exp,
  floor: Math.floor,
  taban: Math.floor,
};

type Tok = { t: "num"; v: number } | { t: "id"; v: string } | { t: "op"; v: string };

function tokenize(src: string): Tok[] {
  const s = src.replace(/·|×/g, "*").replace(/−/g, "-").replace(/,/g, ".").replace(/π/g, "pi").replace(/√/g, "sqrt");
  const out: Tok[] = [];
  let i = 0;
  while (i < s.length) {
    const c = s[i]!;
    if (/\s/.test(c)) {
      i++;
    } else if (/[0-9.]/.test(c)) {
      let j = i;
      while (j < s.length && /[0-9.]/.test(s[j]!)) j++;
      const v = Number(s.slice(i, j));
      if (Number.isNaN(v)) throw new Error(`Sayı okunamadı: ${s.slice(i, j)}`);
      out.push({ t: "num", v });
      i = j;
    } else if (/[a-zA-Z]/.test(c)) {
      let j = i;
      while (j < s.length && /[a-zA-Z]/.test(s[j]!)) j++;
      const word = s.slice(i, j).toLowerCase();
      // "xsin" gibi yapışık yazımları ayır: bilinen bir fonksiyon adıyla bitiyorsa
      if (word === "x" || word === "pi" || word === "e" || FUNCS[word]) out.push({ t: "id", v: word });
      else if (/^x+$/.test(word)) for (const ch of word) out.push({ t: "id", v: ch });
      else throw new Error(`Bilinmeyen ifade: "${word}" (x, sin, cos, tan, ln, log, sqrt, abs, exp, pi, e kullanılabilir)`);
      i = j;
    } else if ("+-*/^()|".includes(c)) {
      out.push({ t: "op", v: c });
      i++;
    } else {
      throw new Error(`Tanınmayan karakter: "${c}"`);
    }
  }
  return out;
}

export function compile(src: string): Fn {
  const toks = tokenize(src);
  let p = 0;
  const peek = () => toks[p];
  const isOp = (v: string) => {
    const t = peek();
    return t?.t === "op" && t.v === v;
  };

  // ifade := terim (('+'|'-') terim)*
  function expr(): Fn {
    let left = term();
    while (isOp("+") || isOp("-")) {
      const op = (toks[p++] as { v: string }).v;
      const a = left;
      const b = term();
      left = op === "+" ? (x) => a(x) + b(x) : (x) => a(x) - b(x);
    }
    return left;
  }
  // terim := üs (('*'|'/'|örtük) üs)*
  function term(): Fn {
    let left = unary();
    for (;;) {
      if (isOp("*") || isOp("/")) {
        const op = (toks[p++] as { v: string }).v;
        const a = left;
        const b = unary();
        left = op === "*" ? (x) => a(x) * b(x) : (x) => a(x) / b(x);
      } else {
        const t = peek();
        // örtük çarpma: 2x, 2(…), x(…), )(
        if (t && (t.t === "num" || t.t === "id" || (t.t === "op" && t.v === "("))) {
          const a = left;
          const b = unary();
          left = (x) => a(x) * b(x);
        } else break;
      }
    }
    return left;
  }
  function unary(): Fn {
    if (isOp("-")) {
      p++;
      const a = unary();
      return (x) => -a(x);
    }
    if (isOp("+")) {
      p++;
      return unary();
    }
    return power();
  }
  // üs := atom ('^' unary)?   (sağdan birleşir: 2^3^2 = 2^9)
  function power(): Fn {
    const base = atom();
    if (isOp("^")) {
      p++;
      const ex = unary();
      return (x) => Math.pow(base(x), ex(x));
    }
    return base;
  }
  function atom(): Fn {
    const t = toks[p++];
    if (!t) throw new Error("İfade eksik bitti.");
    if (t.t === "num") return () => t.v;
    if (t.t === "op" && t.v === "(") {
      const e = expr();
      if (!isOp(")")) throw new Error("Kapanmayan parantez.");
      p++;
      return e;
    }
    if (t.t === "op" && t.v === "|") {
      const e = expr();
      if (!isOp("|")) throw new Error("Kapanmayan mutlak değer |.");
      p++;
      return (x) => Math.abs(e(x));
    }
    if (t.t === "id") {
      if (t.v === "x") return (x) => x;
      if (t.v === "pi") return () => Math.PI;
      if (t.v === "e") return () => Math.E;
      const f = FUNCS[t.v]!;
      // sin x, sin(x), sin 2x
      const arg = isOp("(") ? atom() : power();
      return (x) => f(arg(x));
    }
    throw new Error(`Beklenmeyen "${t.v}".`);
  }

  const fn = expr();
  if (p < toks.length) throw new Error(`Fazladan "${(toks[p] as { v: string | number }).v}".`);
  return fn;
}

// ---------------------------------------------------------------------------
// ```grafik bloğu
// ---------------------------------------------------------------------------

export type GraphCurve = { label: string; fn: Fn; from?: number; to?: number; src: string };
export type GraphPoint = { x: number; y: number; label?: string; open: boolean };
export type GraphSpec = {
  curves: GraphCurve[];
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
  shade?: { from: number; to: number; between?: boolean };
  points: GraphPoint[];
  vlines: number[];
  hlines: number[];
  xLabel: string;
  yLabel: string;
  grid: boolean;
};

const range = (s: string) => {
  const m = /^\s*(-?[\d.,]+)\s*\.\.\s*(-?[\d.,]+)\s*$/.exec(s.replace(/−/g, "-"));
  if (!m) return null;
  const a = Number(m[1]!.replace(",", "."));
  const b = Number(m[2]!.replace(",", "."));
  return a < b ? ([a, b] as const) : null;
};

const num = (s: string) => Number(s.trim().replace(/−/g, "-").replace(",", "."));

/**
 * Örnek:
 *   f(x) = x^2 - 4
 *   g(x) = 2x + 1 [-1..3]     ← sadece bu aralıkta çiz
 *   x: -4..4
 *   y: -5..6
 *   alan: -2..2               ← ilk eğri ile x ekseni arası taralı
 *   alan: 0..2 arasi          ← ilk iki eğri arası taralı
 *   nokta: 2, 0 A             ← dolu nokta, A etiketiyle
 *   bos: 1, 3                 ← içi boş nokta (limit / süreksizlik)
 *   dikey: 2                  ← x = 2 kesikli çizgi (asimptot)
 *   yatay: 1
 *   eksen: t, v               ← eksen adları
 *   izgara: yok
 */
export function parseGraph(src: string): GraphSpec {
  const spec: GraphSpec = {
    curves: [],
    xMin: -5,
    xMax: 5,
    yMin: -5,
    yMax: 5,
    points: [],
    vlines: [],
    hlines: [],
    xLabel: "x",
    yLabel: "y",
    grid: true,
  };
  let yGiven = false;
  const lines = src.split("\n").map((l) => l.trim()).filter((l) => l && !l.startsWith("#"));

  for (const [n, line] of lines.entries()) {
    const where = `${n + 1}. satır`;
    const kv = /^([a-zçğıöşü]+)\s*:\s*(.*)$/i.exec(line);
    // Eğri: "y = ...", "f(x) = ...", "g(x)=..."
    const curve = /^([a-zA-Z]'?(?:\(x\))?|y)\s*=\s*(.+)$/.exec(line);
    if (curve && !kv) {
      let body = curve[2]!;
      let from: number | undefined;
      let to: number | undefined;
      const dom = /\[([^\]]+)\]\s*$/.exec(body);
      if (dom) {
        const r = range(dom[1]!);
        if (!r) throw new Error(`${where}: aralık [a..b] biçiminde olmalı.`);
        [from, to] = r;
        body = body.slice(0, dom.index).trim();
      }
      try {
        spec.curves.push({ label: curve[1] === "y" ? "" : curve[1]!.replace("(x)", ""), fn: compile(body), from, to, src: body });
      } catch (e) {
        throw new Error(`${where}: ${e instanceof Error ? e.message : String(e)}`);
      }
      continue;
    }
    if (!kv) throw new Error(`${where} anlaşılamadı: "${line}"`);
    const key = kv[1]!.toLocaleLowerCase("tr");
    const val = kv[2]!;
    if (key === "x" || key === "y") {
      const r = range(val);
      if (!r) throw new Error(`${where}: "${key}: -5..5" biçiminde olmalı.`);
      if (key === "x") [spec.xMin, spec.xMax] = r;
      else {
        [spec.yMin, spec.yMax] = r;
        yGiven = true;
      }
    } else if (key === "alan") {
      const between = /arası|arasi/i.test(val);
      const r = range(val.replace(/arası|arasi/i, ""));
      if (!r) throw new Error(`${where}: "alan: 0..2" biçiminde olmalı.`);
      spec.shade = { from: r[0], to: r[1], between };
    } else if (key === "nokta" || key === "bos" || key === "boş") {
      const m = /^\(?\s*(-?[\d.,]+)\s*[;,]\s*(-?[\d.,]+)\s*\)?\s*(.*)$/.exec(val.replace(/−/g, "-").replace(/(\d),(\d)/g, "$1.$2"));
      if (!m) throw new Error(`${where}: "nokta: 2, 3 A" biçiminde olmalı.`);
      spec.points.push({ x: num(m[1]!), y: num(m[2]!), label: m[3]?.trim() || undefined, open: key !== "nokta" });
    } else if (key === "dikey") {
      spec.vlines.push(...val.split(/[;,\s]+/).filter(Boolean).map(num));
    } else if (key === "yatay") {
      spec.hlines.push(...val.split(/[;,\s]+/).filter(Boolean).map(num));
    } else if (key === "eksen") {
      const [a, b] = val.split(",").map((s) => s.trim());
      if (a) spec.xLabel = a;
      if (b) spec.yLabel = b;
    } else if (key === "izgara" || key === "ızgara") {
      spec.grid = !/yok|hayır|kapali|kapalı/i.test(val);
    } else {
      throw new Error(`${where}: bilinmeyen ayar "${key}".`);
    }
  }

  if (spec.curves.length === 0 && spec.points.length === 0) throw new Error("Grafikte en az bir eğri (y = ...) ya da nokta olmalı.");

  // y aralığı verilmediyse eğrilere göre otomatik belirle
  if (!yGiven && spec.curves.length) {
    let lo = Infinity;
    let hi = -Infinity;
    for (const c of spec.curves) {
      for (let i = 0; i <= 200; i++) {
        const x = spec.xMin + ((spec.xMax - spec.xMin) * i) / 200;
        if ((c.from !== undefined && x < c.from) || (c.to !== undefined && x > c.to)) continue;
        const y = c.fn(x);
        if (Number.isFinite(y) && Math.abs(y) < 1e6) {
          lo = Math.min(lo, y);
          hi = Math.max(hi, y);
        }
      }
    }
    for (const pt of spec.points) {
      lo = Math.min(lo, pt.y);
      hi = Math.max(hi, pt.y);
    }
    if (Number.isFinite(lo) && Number.isFinite(hi)) {
      const pad = Math.max(1, (hi - lo) * 0.12);
      spec.yMin = Math.floor(Math.min(lo - pad, -1));
      spec.yMax = Math.ceil(Math.max(hi + pad, 1));
    }
  }
  return spec;
}

// ---------------------------------------------------------------------------
// ```sayidogrusu bloğu
// ---------------------------------------------------------------------------

export type Interval = { a: number; b: number; aClosed: boolean; bClosed: boolean };
export type NumberLineSpec = { intervals: Interval[]; points: Array<{ v: number; open: boolean; label?: string }>; ticks: number[] };

/**
 * Örnek:
 *   [-2, 3)
 *   (5, ∞)
 *   nokta: 7
 *   bos: 0
 */
export function parseNumberLine(src: string): NumberLineSpec {
  const spec: NumberLineSpec = { intervals: [], points: [], ticks: [] };
  const lines = src.split("\n").map((l) => l.trim()).filter(Boolean);
  const val = (s: string) => {
    const t = s.trim().replace(/−/g, "-").replace(",", ".");
    if (/^\+?(∞|inf|sonsuz)$/i.test(t)) return Infinity;
    if (/^-(∞|inf|sonsuz)$/i.test(t)) return -Infinity;
    const v = Number(t);
    if (Number.isNaN(v)) throw new Error(`Sayı okunamadı: "${s}"`);
    return v;
  };
  for (const [n, raw] of lines.entries()) {
    const line = raw.replace(/(\d),(\d)/g, "$1.$2");
    const iv = /^([[(])\s*([^,;]+)\s*[,;]\s*([^\])]+)\s*([\])])$/.exec(line);
    if (iv) {
      const a = val(iv[2]!);
      const b = val(iv[3]!);
      if (!(a < b)) throw new Error(`${n + 1}. satır: aralığın başı sonundan küçük olmalı.`);
      spec.intervals.push({ a, b, aClosed: iv[1] === "[", bClosed: iv[4] === "]" });
      continue;
    }
    const pt = /^(nokta|bos|boş)\s*:\s*(-?[\d.]+)\s*(.*)$/i.exec(line);
    if (pt) {
      spec.points.push({ v: Number(pt[2]), open: pt[1]!.toLowerCase() !== "nokta", label: pt[3]?.trim() || undefined });
      continue;
    }
    throw new Error(`${n + 1}. satır anlaşılamadı: "${raw}" ([a, b) aralığı ya da "nokta: 3")`);
  }
  const finite = [
    ...spec.intervals.flatMap((i) => [i.a, i.b]),
    ...spec.points.map((p) => p.v),
  ].filter(Number.isFinite);
  if (finite.length === 0) throw new Error("Sayı doğrusunda en az bir sayı olmalı.");
  spec.ticks = [...new Set(finite)].sort((a, b) => a - b);
  return spec;
}
