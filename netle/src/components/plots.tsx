// ```grafik ve ```sayidogrusu bloklarını SVG olarak çizer.
// Hook kullanmaz: hem istemcide hem sunucuda (SEO sayfaları) çalışır.

import { parseGraph, parseNumberLine, type GraphSpec } from "~/lib/plot";

const W = 420;
const H = 300;
const PAD = 30;

const COLORS = ["var(--color-brand)", "var(--color-bad)", "var(--color-ok)", "#c48a0c"];

/** Eksen aralığı: yaklaşık 8 çizgi; 4–20 birimlik aralıklarda tamsayı adım (ders kitabındaki gibi) */
function niceStep(span: number) {
  const raw = span / 8;
  const pow = Math.pow(10, Math.floor(Math.log10(raw)));
  const n = raw / pow;
  const step = (n < 1.5 ? 1 : n < 3.5 ? 2 : n < 7.5 ? 5 : 10) * pow;
  return span >= 4 && step < 1 ? 1 : step;
}

const fmt = (v: number) => (Math.abs(v) < 1e-9 ? "0" : String(Math.round(v * 100) / 100).replace(".", ","));

function hashId(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return `g${(h >>> 0).toString(36)}`;
}

function PlotError({ title, message }: { title: string; message: string }) {
  return (
    <div className="plot-error my-3 rounded-xl border border-bad/40 bg-bad-soft px-4 py-3 text-sm text-bad-dark">
      <b>{title}:</b> {message}
    </div>
  );
}

export function FunctionGraph({ source }: { source: string }) {
  let spec: GraphSpec;
  try {
    spec = parseGraph(source);
  } catch (e) {
    return <PlotError title="Grafik çizilemedi" message={e instanceof Error ? e.message : String(e)} />;
  }

  const { xMin, xMax, yMin, yMax } = spec;
  const sx = (x: number) => PAD + ((x - xMin) / (xMax - xMin)) * (W - 2 * PAD);
  const sy = (y: number) => H - PAD - ((y - yMin) / (yMax - yMin)) * (H - 2 * PAD);
  const clip = hashId(source);
  const xStep = niceStep(xMax - xMin);
  const yStep = niceStep(yMax - yMin);
  const ticks = (lo: number, hi: number, step: number) => {
    const out: number[] = [];
    for (let v = Math.ceil(lo / step) * step; v <= hi + 1e-9; v += step) out.push(Math.round(v / step) * step);
    return out;
  };
  const x0 = Math.min(Math.max(0, xMin), xMax); // y ekseninin konumu
  const y0 = Math.min(Math.max(0, yMin), yMax); // x ekseninin konumu

  // Eğri yolu: tanımsız / sıçrayan yerlerde yol kesilir (asimptotlar birleşmesin)
  const paths = spec.curves.map((c) => {
    const from = Math.max(xMin, c.from ?? xMin);
    const to = Math.min(xMax, c.to ?? xMax);
    const N = 600;
    let d = "";
    let prev: number | null = null;
    for (let i = 0; i <= N; i++) {
      const x = from + ((to - from) * i) / N;
      const y = c.fn(x);
      const ok = Number.isFinite(y) && Math.abs(y) < 1e6;
      const jump = prev !== null && ok && Math.abs(y - prev) > (yMax - yMin) * 2;
      if (!ok || jump) {
        prev = null;
        if (!ok) continue;
      }
      d += `${prev === null ? "M" : "L"}${sx(x).toFixed(2)},${sy(Math.max(yMin - (yMax - yMin), Math.min(yMax + (yMax - yMin), y))).toFixed(2)} `;
      prev = y;
    }
    return d;
  });

  // Taralı alan
  let shade = "";
  if (spec.shade && spec.curves[0]) {
    const f = spec.curves[0].fn;
    const g = spec.shade.between && spec.curves[1] ? spec.curves[1].fn : () => 0;
    const a = Math.max(xMin, spec.shade.from);
    const b = Math.min(xMax, spec.shade.to);
    const N = 200;
    const top: string[] = [];
    const bottom: string[] = [];
    for (let i = 0; i <= N; i++) {
      const x = a + ((b - a) * i) / N;
      const clampY = (v: number) => Math.max(yMin, Math.min(yMax, Number.isFinite(v) ? v : 0));
      top.push(`${sx(x).toFixed(2)},${sy(clampY(f(x))).toFixed(2)}`);
      bottom.unshift(`${sx(x).toFixed(2)},${sy(clampY(g(x))).toFixed(2)}`);
    }
    shade = `M${top.join(" L")} L${bottom.join(" L")} Z`;
  }

  const labelFor = (i: number) => {
    const c = spec.curves[i]!;
    // Etiketi eğrinin sağ ucuna yakın, çizim alanı içinde bir noktaya koy
    for (let k = 0; k < 40; k++) {
      const x = (c.to ?? xMax) - ((xMax - xMin) * (0.04 + k * 0.02));
      const y = c.fn(x);
      if (Number.isFinite(y) && y > yMin && y < yMax && x > xMin) return { x: sx(x), y: sy(y) };
    }
    return null;
  };

  return (
    <figure className="my-4 flex justify-center">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full max-w-[460px] overflow-visible text-ink"
        role="img"
        aria-label={`Grafik: ${spec.curves.map((c) => `${c.label || "y"} = ${c.src}`).join(", ")}`}
      >
        <defs>
          <clipPath id={clip}>
            <rect x={PAD} y={PAD} width={W - 2 * PAD} height={H - 2 * PAD} />
          </clipPath>
          <marker id={`${clip}-arr`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" fill="currentColor" />
          </marker>
        </defs>

        {spec.grid && (
          <g stroke="var(--color-line)" strokeWidth={1}>
            {ticks(xMin, xMax, xStep).map((v) => (
              <line key={`gx${v}`} x1={sx(v)} x2={sx(v)} y1={PAD} y2={H - PAD} />
            ))}
            {ticks(yMin, yMax, yStep).map((v) => (
              <line key={`gy${v}`} y1={sy(v)} y2={sy(v)} x1={PAD} x2={W - PAD} />
            ))}
          </g>
        )}

        {shade && <path d={shade} fill="var(--color-brand)" fillOpacity={0.18} clipPath={`url(#${clip})`} />}

        {/* Eksenler */}
        <g stroke="currentColor" strokeWidth={1.4}>
          <line x1={PAD - 8} x2={W - PAD + 12} y1={sy(y0)} y2={sy(y0)} markerEnd={`url(#${clip}-arr)`} />
          <line x1={sx(x0)} x2={sx(x0)} y1={H - PAD + 8} y2={PAD - 12} markerEnd={`url(#${clip}-arr)`} />
        </g>
        <text x={W - PAD + 14} y={sy(y0) + 4} fontSize={13} fontStyle="italic" fill="currentColor">{spec.xLabel}</text>
        <text x={sx(x0) + 6} y={PAD - 14} fontSize={13} fontStyle="italic" fill="currentColor">{spec.yLabel}</text>

        {/* Eksen sayıları */}
        <g fontSize={10.5} fill="var(--color-ink-3)">
          {ticks(xMin, xMax, xStep)
            .filter((v) => Math.abs(v - x0) > 1e-9)
            .map((v) => (
              <text key={`tx${v}`} x={sx(v)} y={sy(y0) + 14} textAnchor="middle">{fmt(v)}</text>
            ))}
          {ticks(yMin, yMax, yStep)
            .filter((v) => Math.abs(v - y0) > 1e-9)
            .map((v) => (
              <text key={`ty${v}`} x={sx(x0) - 5} y={sy(v) + 3.5} textAnchor="end">{fmt(v)}</text>
            ))}
          <text x={sx(x0) - 5} y={sy(y0) + 14} textAnchor="end">0</text>
        </g>

        {/* Kesikli çizgiler (asimptot vb.) */}
        <g stroke="var(--color-ink-2)" strokeWidth={1.2} strokeDasharray="5 4">
          {spec.vlines.map((v) => (
            <line key={`v${v}`} x1={sx(v)} x2={sx(v)} y1={PAD} y2={H - PAD} />
          ))}
          {spec.hlines.map((v) => (
            <line key={`h${v}`} y1={sy(v)} y2={sy(v)} x1={PAD} x2={W - PAD} />
          ))}
        </g>

        <g clipPath={`url(#${clip})`} fill="none" strokeWidth={2.4} strokeLinejoin="round" strokeLinecap="round">
          {paths.map((d, i) => (
            <path key={i} d={d} stroke={COLORS[i % COLORS.length]} />
          ))}
        </g>
        {spec.curves.map((c, i) => {
          if (!c.label) return null;
          const at = labelFor(i);
          return at ? (
            <text key={`l${i}`} x={at.x + 4} y={at.y - 6} fontSize={13} fontStyle="italic" fontWeight={700} fill={COLORS[i % COLORS.length]}>
              {c.label}
            </text>
          ) : null;
        })}

        {spec.points.map((p, i) => (
          <g key={`p${i}`}>
            <circle
              cx={sx(p.x)}
              cy={sy(p.y)}
              r={4.2}
              fill={p.open ? "var(--color-surface)" : "currentColor"}
              stroke="currentColor"
              strokeWidth={1.8}
            />
            {p.label && (
              <text x={sx(p.x) + 7} y={sy(p.y) - 7} fontSize={12.5} fontWeight={700} fill="currentColor">
                {p.label}
              </text>
            )}
          </g>
        ))}
      </svg>
    </figure>
  );
}

export function NumberLine({ source }: { source: string }) {
  let spec;
  try {
    spec = parseNumberLine(source);
  } catch (e) {
    return <PlotError title="Sayı doğrusu çizilemedi" message={e instanceof Error ? e.message : String(e)} />;
  }
  const W2 = 440;
  const H2 = 64;
  const lo = spec.ticks[0]!;
  const hi = spec.ticks[spec.ticks.length - 1]!;
  const span = Math.max(1, hi - lo);
  const left = lo - span * 0.25;
  const right = hi + span * 0.25;
  const sx = (v: number) =>
    v === -Infinity ? 14 : v === Infinity ? W2 - 14 : 24 + ((v - left) / (right - left)) * (W2 - 48);
  const y = 26;

  return (
    <figure className="my-4 flex justify-center">
      <svg viewBox={`0 0 ${W2} ${H2}`} className="w-full max-w-[480px] text-ink" role="img" aria-label="Sayı doğrusu">
        <defs>
          <marker id="nl-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" fill="currentColor" />
          </marker>
        </defs>
        <line x1={6} x2={W2 - 6} y1={y} y2={y} stroke="currentColor" strokeWidth={1.4} markerStart="url(#nl-arr)" markerEnd="url(#nl-arr)" />
        {spec.intervals.map((iv, i) => (
          <g key={i}>
            <line x1={sx(iv.a)} x2={sx(iv.b)} y1={y} y2={y} stroke="var(--color-brand)" strokeWidth={5} strokeLinecap="round" />
            {Number.isFinite(iv.a) && (
              <circle cx={sx(iv.a)} cy={y} r={5.5} fill={iv.aClosed ? "var(--color-brand)" : "var(--color-surface)"} stroke="var(--color-brand)" strokeWidth={2.2} />
            )}
            {Number.isFinite(iv.b) && (
              <circle cx={sx(iv.b)} cy={y} r={5.5} fill={iv.bClosed ? "var(--color-brand)" : "var(--color-surface)"} stroke="var(--color-brand)" strokeWidth={2.2} />
            )}
          </g>
        ))}
        {spec.points.map((p, i) => (
          <circle key={`p${i}`} cx={sx(p.v)} cy={y} r={5.5} fill={p.open ? "var(--color-surface)" : "currentColor"} stroke="currentColor" strokeWidth={2} />
        ))}
        {spec.ticks.map((t) => (
          <g key={t}>
            <line x1={sx(t)} x2={sx(t)} y1={y - 5} y2={y + 5} stroke="currentColor" strokeWidth={1.2} />
            <text x={sx(t)} y={y + 22} textAnchor="middle" fontSize={12} fill="currentColor">{fmt(t)}</text>
          </g>
        ))}
      </svg>
    </figure>
  );
}
