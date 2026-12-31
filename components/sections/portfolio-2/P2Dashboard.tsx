"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Check, Compass, Globe2, Handshake, Network, Target, Workflow, X } from "lucide-react";
import { animate, motion, useInView } from "framer-motion";
import type { CaseStudy } from "@/lib/caseStudiesData";
import type { CaseInsights, Kpi, Region } from "@/lib/caseStudyInsights";

const EASE = [0.22, 1, 0.36, 1] as const;
const GOLD = "hsl(43 60% 58%)";
const pad = (n: number) => String(n).padStart(2, "0");
const round = (n: number) => Math.round(n * 10) / 10;

/* ---------------------------------------------------------------- shell */

function Panel({
  icon: Icon,
  label,
  title,
  className = "",
  children,
  reduce,
  delay = 0,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  title: string;
  className?: string;
  children: React.ReactNode;
  reduce: boolean;
  delay?: number;
}) {
  return (
    <motion.div
      className={`relative flex min-w-0 flex-col overflow-hidden rounded-2xl border border-white/10 bg-card/70 p-6 md:p-8 ${className}`}
      initial={reduce ? false : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      <div aria-hidden className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" />
      <div className="flex items-center gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 text-accent">
          <Icon className="h-4 w-4" />
        </span>
        <div className="min-w-0">
          <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-accent">{label}</p>
          <h3 className="mt-0.5 font-display text-lg font-medium leading-tight text-white md:text-xl">{title}</h3>
        </div>
      </div>
      <div className="mt-7 flex flex-1 flex-col">{children}</div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ KPI */

function Counter({ value, reduce }: { value: string; reduce: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const match = value.match(/^([^\d]*)(\d[\d,]*(?:\.\d+)?)(.*)$/);
  const raw = match?.[2];
  const target = raw ? Number(raw.replace(/,/g, "")) : 0;
  const isYear = !!raw && /^(19|20)\d\d$/.test(raw);
  const animatable = !!raw && !isYear && target > 0 && !/\d/.test(match?.[3] ?? "");
  const [shown, setShown] = useState(animatable && !reduce ? 0 : target);

  useEffect(() => {
    if (!animatable || reduce) {
      setShown(target);
      return;
    }
    if (!inView) return;
    const c = animate(0, target, { duration: 1.6, ease: EASE, onUpdate: setShown });
    return () => c.stop();
  }, [inView, animatable, reduce, target]);

  if (!animatable || !match || !raw) return <span ref={ref}>{value}</span>;
  const decimals = raw.includes(".") ? raw.split(".")[1].length : 0;
  const text = shown.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
    useGrouping: raw.includes(","),
  });
  return (
    <span ref={ref} aria-label={value}>
      {match[1]}
      {text}
      {match[3]}
    </span>
  );
}

type GraphKind = "gauge" | "units" | "steps" | "zero" | "radar" | "funnel" | "shield" | "hub" | "timeline" | "clock" | "matrix" | "columns";

/** Picks a graphic that matches what the card describes. */
function graphFor(kpi: Kpi): { kind: GraphKind; n: number } {
  if (kpi.share !== undefined) return { kind: "gauge", n: kpi.share };
  const v = kpi.value.trim();
  const text = `${v} ${kpi.label}`.toLowerCase();
  const count = v.match(/^(\d+)\+?(?: yrs)?$/);
  const n = count ? Number(count[1]) : -1;

  if (n === 0) return { kind: "zero", n };
  if (v.includes(" / ")) return { kind: "units", n: v.split(" / ").length };
  const range = v.match(/^(\d+)–(\d+)$/);
  if (range) return { kind: "steps", n: Number(range[2]) };
  if (/^(19|20)\d\d$/.test(v)) return { kind: "timeline", n };
  if (/(hrs|min|sec)$/.test(v)) return { kind: "clock", n };
  if (/iso|certified/.test(text)) return { kind: "shield", n };
  if (/curated|pre-launch/.test(text)) return { kind: "funnel", n };
  if (/^(mena|gcc|global|jordan|uae)$/i.test(v)) return { kind: "radar", n };
  if (n > 0 && n <= 12) return { kind: /stage|track|horizon/.test(text) ? "steps" : "units", n };
  if (/country|countries|network|platforms/.test(text)) return { kind: "hub", n };
  if (/^[^a-z]*$/i.test(v) || /^\$?\d/.test(v)) return { kind: /sqm|data|variables|metrics/.test(text) ? "matrix" : "columns", n };
  return { kind: "hub", n };
}

const DIM = "hsl(0 0% 100% / 0.12)";
const SOFT = "hsl(43 60% 58% / 0.22)";

function KpiGraph({ kpi, index, reduce }: { kpi: Kpi; index: number; reduce: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, margin: "-30px" });
  const on = reduce || seen;
  const { kind, n } = graphFor(kpi);
  const d = 0.2 + index * 0.1;
  const t = (extra = 0, duration = 0.8) => ({ duration: reduce ? 0 : duration, delay: reduce ? 0 : d + extra, ease: EASE });
  const loop = (duration: number, delay = 0) => ({ duration, delay, repeat: Infinity, ease: "easeInOut" as const });

  let body: React.ReactNode = null;

  if (kind === "gauge") {
    const segs = 20;
    const lit = Math.round((n / 100) * segs);
    body = (
      <div className="flex h-full flex-col justify-end gap-2">
        <div className="flex h-10 items-end gap-[3px]">
          {Array.from({ length: segs }).map((_, i) => (
            <motion.span
              key={i}
              className={`flex-1 origin-bottom rounded-[2px] ${i < lit ? "bg-accent" : "bg-white/10"}`}
              style={{ height: `${40 + (i / (segs - 1)) * 60}%` }}
              initial={false}
              animate={{ scaleY: on ? 1 : 0 }}
              transition={t(i * 0.04, 0.5)}
            />
          ))}
        </div>
        <div className="flex justify-between text-[9px] font-bold tracking-wider text-white/35">
          <span>0</span>
          <span>{kpi.value.includes("★") ? "5★" : "100%"}</span>
        </div>
      </div>
    );
  } else if (kind === "units") {
    body = (
      <div className="flex h-full items-stretch gap-1.5">
        {Array.from({ length: n }).map((_, i) => (
          <motion.div
            key={i}
            className="relative flex flex-1 origin-bottom flex-col justify-between overflow-hidden rounded-md border border-accent/50 bg-gradient-to-b from-accent/35 to-accent/5 p-1.5"
            initial={false}
            animate={{ scaleY: on ? 1 : 0, opacity: on ? 1 : 0 }}
            transition={t(i * 0.1, 0.7)}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {n <= 5 && <span className="h-1 w-2/3 rounded-full bg-accent/60" />}
            {!reduce && (
              <motion.span
                className="absolute inset-0 bg-accent"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.45, 0] }}
                transition={{ duration: 0.9, delay: 1.4 + i * 0.3, repeat: Infinity, repeatDelay: n * 0.3 + 0.6 }}
              />
            )}
          </motion.div>
        ))}
      </div>
    );
  } else if (kind === "steps") {
    const gap = 6;
    const w = (240 - gap * (n - 1)) / n;
    body = (
      <svg viewBox="0 0 240 64" preserveAspectRatio="none" className="h-full w-full">
        {Array.from({ length: n }).map((_, i) => {
          const h = round(22 + (i / Math.max(1, n - 1)) * 40);
          const x = round(i * (w + gap));
          return (
            <g key={i}>
              <rect x={x} y={64 - h} width={round(w)} height={h} rx="3" fill={DIM} />
              <motion.rect
                x={x}
                width={round(w)}
                rx="3"
                fill={GOLD}
                initial={false}
                animate={{ y: on ? 64 - h : 64, height: on ? h : 0 }}
                transition={t(i * 0.18, 0.7)}
              />
              {!reduce && (
                <motion.rect
                  x={x}
                  y={64 - h}
                  width={round(w)}
                  height={h}
                  rx="3"
                  fill="white"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 0.4, 0] }}
                  transition={{ duration: 0.7, delay: 1.6 + i * 0.4, repeat: Infinity, repeatDelay: n * 0.4 + 0.6 }}
                />
              )}
            </g>
          );
        })}
      </svg>
    );
  } else if (kind === "zero") {
    body = (
      <svg viewBox="0 0 240 64" className="h-full w-full">
        {[16, 32, 48].map((y) => (
          <line key={y} x1="0" x2="240" y1={y} y2={y} stroke={DIM} strokeDasharray="3 5" />
        ))}
        <motion.path d="M4 20 C40 20 50 56 90 56 L236 56" fill="none" stroke={GOLD} strokeWidth="2.5" strokeLinecap="round" initial={false} animate={{ pathLength: on ? 1 : 0 }} transition={t(0, 1.4)} />
        <motion.circle cx="232" cy="56" r="4" fill={GOLD} animate={reduce ? undefined : { r: [4, 6, 4] }} transition={loop(2)} />
      </svg>
    );
  } else if (kind === "radar") {
    const pts = [[150, 22], [168, 40], [132, 42], [158, 30]];
    body = (
      <svg viewBox="0 0 240 64" className="h-full w-full">
        {Array.from({ length: 60 }).map((_, i) => (
          <circle key={i} cx={8 + (i % 15) * 16} cy={8 + Math.floor(i / 15) * 16} r="1.4" fill="hsl(0 0% 100% / 0.16)" />
        ))}
        {[10, 20, 30].map((r, i) => (
          <motion.circle key={r} cx="152" cy="32" r={r} fill={i === 2 ? "hsl(43 60% 58% / 0.08)" : "none"} stroke={GOLD} strokeOpacity={0.6 - i * 0.15} initial={false} animate={{ scale: on ? 1 : 0, opacity: on ? 1 : 0 }} transition={t(i * 0.15)} />
        ))}
        {!reduce && (
          <g>
            <animateTransform attributeName="transform" type="rotate" from="0 152 32" to="360 152 32" dur="4s" repeatCount="indefinite" />
            <path d="M152 32 L182 32 A30 30 0 0 0 173.2 10.8 Z" fill={SOFT} />
            <line x1="152" y1="32" x2="182" y2="32" stroke={GOLD} strokeWidth="1.5" />
          </g>
        )}
        {pts.map(([x, y], i) => (
          <motion.circle key={i} cx={x} cy={y} r="2.6" fill={GOLD} animate={reduce ? undefined : { opacity: [0.3, 1, 0.3] }} transition={loop(2, i * 0.4)} />
        ))}
        <motion.path d="M8 32 H118" stroke={GOLD} strokeOpacity="0.5" strokeDasharray="4 5" initial={false} animate={{ pathLength: on ? 1 : 0 }} transition={t(0, 1.2)} />
        <circle cx="8" cy="32" r="3" fill={GOLD} />
      </svg>
    );
  } else if (kind === "funnel") {
    const layers = [60, 46, 32, 18];
    body = (
      <svg viewBox="0 0 240 64" preserveAspectRatio="none" className="h-full w-full">
        {layers.map((h, i) => {
          const x = i * 60;
          const nh = layers[i + 1] ?? 10;
          return (
            <motion.path
              key={i}
              d={`M${x} ${32 - h / 2} L${x + 54} ${32 - nh / 2} L${x + 54} ${32 + nh / 2} L${x} ${32 + h / 2} Z`}
              fill={GOLD}
              initial={false}
              animate={{ opacity: on ? (reduce ? 0.3 + i * 0.22 : [0.25 + i * 0.2, 0.4 + i * 0.2, 0.25 + i * 0.2]) : 0 }}
              transition={reduce ? t() : { duration: 2.4, delay: d + i * 0.3, repeat: Infinity, ease: "easeInOut" }}
            />
          );
        })}
      </svg>
    );
  } else if (kind === "shield") {
    body = (
      <svg viewBox="0 0 240 64" className="h-full w-full">
        <motion.path d="M30 6 L52 14 V32 C52 46 42 54 30 59 C18 54 8 46 8 32 V14 Z" fill={SOFT} stroke={GOLD} strokeWidth="2" initial={false} animate={{ pathLength: on ? 1 : 0, opacity: on ? 1 : 0 }} transition={t(0, 1.2)} />
        <motion.path d="M20 32 L27 39 L41 25" fill="none" stroke={GOLD} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" initial={false} animate={{ pathLength: on ? 1 : 0 }} transition={t(0.8, 0.6)} />
        {[16, 32, 48].map((y, i) => (
          <g key={y}>
            <rect x="72" y={y - 3} width="164" height="6" rx="3" fill={DIM} />
            <motion.rect x="72" y={y - 3} height="6" rx="3" fill={GOLD} fillOpacity={1 - i * 0.25} initial={false} animate={{ width: on ? 164 : 0 }} transition={t(0.3 + i * 0.2, 1)} />
            {!reduce && <motion.rect y={y - 3} width="24" height="6" rx="3" fill="white" fillOpacity="0.45" animate={{ x: [72, 212] }} transition={{ duration: 2.2, delay: 1.5 + i * 0.3, repeat: Infinity, repeatDelay: 1 }} />}
          </g>
        ))}
      </svg>
    );
  } else if (kind === "hub") {
    const nodes = [[24, 16], [40, 50], [80, 10], [200, 14], [218, 46], [170, 54]];
    body = (
      <svg viewBox="0 0 240 64" className="h-full w-full">
        {nodes.map(([x, y], i) => (
          <g key={i}>
            <motion.path d={`M120 32 L${x} ${y}`} stroke={GOLD} strokeOpacity="0.45" strokeWidth="1.2" initial={false} animate={{ pathLength: on ? 1 : 0 }} transition={t(i * 0.08)} />
            <motion.circle cx={x} cy={y} r="4" fill="hsl(0 0% 16%)" stroke={GOLD} strokeWidth="1.5" initial={false} animate={{ opacity: on ? 1 : 0 }} transition={t(0.5 + i * 0.08)} />
            {!reduce && <motion.circle r="2.2" fill={GOLD} initial={{ cx: 120, cy: 32 }} animate={{ cx: [120, x], cy: [32, y] }} transition={{ duration: 1.8, delay: i * 0.3, repeat: Infinity, ease: "easeInOut" }} />}
          </g>
        ))}
        {!reduce && <motion.circle cx="120" cy="32" r="8" fill="none" stroke={GOLD} animate={{ r: [8, 18], opacity: [0.8, 0] }} transition={{ duration: 2, repeat: Infinity }} />}
        <circle cx="120" cy="32" r="7" fill={GOLD} />
      </svg>
    );
  } else if (kind === "timeline" || kind === "clock") {
    const ticks = 24;
    body = (
      <svg viewBox="0 0 240 64" preserveAspectRatio="none" className="h-full w-full">
        {Array.from({ length: ticks }).map((_, i) => {
          const major = i % 6 === 0;
          return (
            <motion.rect key={i} x={i * 10 + 2} y={major ? 14 : 24} width="3" height={major ? 30 : 20} rx="1.5" fill={GOLD} initial={false} animate={{ opacity: on ? (kind === "clock" ? 0.25 + (i / ticks) * 0.75 : major ? 1 : 0.45) : 0 }} transition={t(i * 0.03, 0.4)} />
          );
        })}
        <rect x="0" y="52" width="240" height="3" rx="1.5" fill={DIM} />
        <motion.rect x="0" y="52" height="3" rx="1.5" fill={GOLD} initial={false} animate={{ width: on ? 240 : 0 }} transition={t(0, 1.4)} />
        {!reduce && <motion.rect y="8" width="3" height="50" fill="white" fillOpacity="0.8" animate={{ x: [0, 237] }} transition={{ duration: 3.5, repeat: Infinity, ease: "linear" }} />}
      </svg>
    );
  } else if (kind === "matrix") {
    body = (
      <div className="grid h-full grid-cols-12 grid-rows-4 gap-[3px]">
        {Array.from({ length: 48 }).map((_, i) => {
          const level = 0.2 + (((i * 7 + index * 5) % 5) / 4) * 0.8;
          return (
            <motion.span
              key={i}
              className="rounded-[2px] bg-accent"
              initial={false}
              animate={on ? (reduce ? { opacity: level } : { opacity: [level, 0.15, level] }) : { opacity: 0 }}
              transition={reduce ? t() : { duration: 3, delay: d + (i % 12) * 0.08 + Math.floor(i / 12) * 0.1, repeat: Infinity, ease: "easeInOut" }}
            />
          );
        })}
      </div>
    );
  } else {
    const bars = [0.3, 0.42, 0.38, 0.55, 0.5, 0.66, 0.6, 0.78, 0.72, 0.9, 1];
    body = (
      <div className="flex h-full items-end gap-[4px]">
        {bars.map((b, i) => (
          <motion.span
            key={i}
            className="flex-1 origin-bottom rounded-t-[3px] bg-gradient-to-t from-accent/30 to-accent"
            style={{ height: `${b * 100}%` }}
            initial={false}
            animate={on ? (reduce ? { scaleY: 1 } : { scaleY: [1, 0.82, 1] }) : { scaleY: 0 }}
            transition={reduce ? t() : { duration: 2.6, delay: d + i * 0.1, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="relative mt-auto pt-6" aria-hidden>
      <div ref={ref} className="h-14 md:h-16">
        {body}
      </div>
    </div>
  );
}

function KpiCard({ kpi, index, reduce }: { kpi: Kpi; index: number; reduce: boolean }) {
  const long = kpi.value.length > 7;
  return (
    <motion.div
      className="group relative flex min-w-0 flex-col overflow-hidden rounded-2xl border border-white/10 bg-card/70 p-5 transition-colors duration-500 hover:border-accent/40 md:p-6"
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: EASE }}
    >
      <div aria-hidden className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[radial-gradient(circle,hsl(43_60%_58%/0.16),transparent_70%)]" />
      <div className="relative flex h-5 items-start justify-between gap-3">
        <span className="text-[10px] font-bold tabular-nums tracking-[0.25em] text-white/35">{pad(index + 1)}</span>
      </div>
      <p
        className={`relative mt-3 flex min-h-10 items-end font-display font-medium leading-none tracking-tight text-white tabular-nums md:min-h-12 ${
          long ? "text-xl sm:text-2xl xl:text-3xl" : "text-3xl sm:text-4xl xl:text-5xl"
        }`}
      >
        <Counter value={kpi.value} reduce={reduce} />
      </p>
      <p className="relative mt-3 text-xs leading-snug text-white/60 md:text-sm">{kpi.label}</p>
      <KpiGraph kpi={kpi} index={index} reduce={reduce} />
      <motion.span
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-accent to-accent/0"
        initial={reduce ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, delay: 0.3 + index * 0.08, ease: EASE }}
      />
    </motion.div>
  );
}

/* ---------------------------------------------------------- stage track */

const STAGES = [
  { key: "R&D Stage", label: "R&D", note: "Exploring and validating the technology." },
  { key: "Seed", label: "Seed", note: "First capital to prove the model." },
  { key: "Early Stage", label: "Early Stage", note: "Turning early traction into repeatable growth." },
  { key: "Growth", label: "Growth", note: "Scaling into new customers and markets." },
  { key: "Established", label: "Established", note: "A proven platform with lasting reach." },
];

function arc(cx: number, cy: number, r: number, a0: number, a1: number) {
  const pt = (a: number) => {
    const rad = (a * Math.PI) / 180;
    return `${round(cx + r * Math.cos(rad))} ${round(cy + r * Math.sin(rad))}`;
  };
  return `M${pt(a0)} A${r} ${r} 0 0 1 ${pt(a1)}`;
}

function StageTrack({ stage, reduce }: { stage: string; reduce: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, margin: "-60px" });
  const on = reduce || seen;
  const idx = Math.max(0, STAGES.findIndex((s) => s.key === stage));
  const current = STAGES[idx];
  const t = (delay: number, duration = 0.8) => ({ duration: reduce ? 0 : duration, delay: reduce ? 0 : delay, ease: EASE });

  // Maturity curve across five columns.
  const W = 800;
  const H = 200;
  const pts = STAGES.map((_, i) => {
    const x = (W / STAGES.length) * (i + 0.5);
    const y = 170 - Math.pow(i / (STAGES.length - 1), 1.35) * 130;
    return [round(x), round(y)];
  });
  const curve = (list: number[][]) =>
    list
      .map(([x, y], i) => {
        if (i === 0) return `M${x} ${y}`;
        const slope = (j: number) => {
          const a = pts[Math.max(0, j - 1)];
          const b = pts[Math.min(pts.length - 1, j + 1)];
          return (b[1] - a[1]) / (b[0] - a[0]);
        };
        const [px, py] = list[i - 1];
        const dx = (x - px) / 3;
        return `C${round(px + dx)} ${round(py + slope(i - 1) * dx)} ${round(x - dx)} ${round(y - slope(i) * dx)} ${x} ${y}`;
      })
      .join(" ");
  const full = curve(pts);
  const done = curve(pts.slice(0, idx + 1));
  const [ax, ay] = pts[idx];

  const span = 240 / STAGES.length;

  return (
    <div ref={ref} className="relative grid overflow-hidden rounded-2xl border border-white/10 bg-card/70 lg:grid-cols-[20rem_1fr]">
      <div aria-hidden className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-[radial-gradient(circle,hsl(43_60%_58%/0.14),transparent_70%)]" />

      {/* Gauge */}
      <div className="relative flex flex-col items-center justify-center border-b border-white/10 p-6 text-center lg:border-b-0 lg:border-r md:p-8">
        <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-accent">Investment stage</p>
        <div className="relative mt-5 w-52">
          <svg viewBox="0 0 200 170" className="w-full" aria-hidden>
            {STAGES.map((s, i) => {
              const a0 = 150 + i * span + 7;
              const d = arc(100, 100, 82, a0, a0 + span - 14);
              return (
                <g key={s.key}>
                  <path d={d} fill="none" stroke="hsl(0 0% 100% / 0.1)" strokeWidth="12" strokeLinecap="round" />
                  {i <= idx && (
                    <motion.path
                      d={d}
                      fill="none"
                      stroke={GOLD}
                      strokeOpacity={i === idx ? 1 : 0.5}
                      strokeWidth="12"
                      strokeLinecap="round"
                      initial={false}
                      animate={{ pathLength: on ? 1 : 0, opacity: on ? 1 : 0 }}
                      transition={t(0.15 + i * 0.22, 0.6)}
                    />
                  )}
                </g>
              );
            })}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center pt-6">
            <p className="font-display text-5xl font-medium leading-none tabular-nums text-white">
              {pad(idx + 1)}
              <span className="text-lg text-white/35">/{pad(STAGES.length)}</span>
            </p>
            <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.25em] text-white/45">Stage</p>
          </div>
        </div>
        <p className="mt-1 font-display text-2xl font-medium text-white">{current.label}</p>
        <p className="mt-2 max-w-[15rem] text-sm leading-snug text-white/60">{current.note}</p>
      </div>

      {/* Curve */}
      <div className="relative flex min-w-0 flex-col justify-center p-6 md:p-8">
        <div className="flex items-center justify-between gap-4">
          <p className="font-display text-lg font-medium text-white md:text-xl">Company maturity</p>
          <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-accent">
            <span className="relative flex h-1.5 w-1.5">
              {!reduce && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent" />}
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            {current.label}
          </span>
        </div>

        <div className="relative mt-6 hidden sm:block">
          <div className="relative aspect-[4/1]">
            <div aria-hidden className="absolute inset-0 grid grid-cols-5 gap-2">
              {STAGES.map((s, i) => (
                <motion.div
                  key={s.key}
                  className={`rounded-xl ${i === idx ? "border border-accent/30 bg-gradient-to-b from-accent/[0.14] to-transparent" : "bg-white/[0.02]"}`}
                  initial={false}
                  animate={{ opacity: on ? 1 : 0 }}
                  transition={t(i * 0.1)}
                />
              ))}
            </div>
            <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
              <defs>
                <linearGradient id="stage-fill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={GOLD} stopOpacity="0.35" />
                  <stop offset="100%" stopColor={GOLD} stopOpacity="0" />
                </linearGradient>
              </defs>
              {[50, 100, 150].map((y) => (
                <line key={y} x1="0" x2={W} y1={y} y2={y} stroke="hsl(0 0% 100% / 0.05)" />
              ))}
              <path d={full} fill="none" stroke="hsl(0 0% 100% / 0.22)" strokeWidth="2" strokeDasharray="6 7" />
              {idx > 0 && (
                <>
                  <motion.path d={`${done} L${ax} ${H} L${pts[0][0]} ${H} Z`} fill="url(#stage-fill)" initial={false} animate={{ opacity: on ? 1 : 0 }} transition={t(0.8, 1)} />
                  <motion.path d={done} fill="none" stroke={GOLD} strokeWidth="3" strokeLinecap="round" initial={false} animate={{ pathLength: on ? 1 : 0 }} transition={t(0.2, 1.5)} />
                  {!reduce && (
                    <circle r="4" fill="white">
                      <animateMotion dur="3.2s" repeatCount="indefinite" path={done} />
                    </circle>
                  )}
                </>
              )}
              {pts.map(([x, y], i) => (
                <g key={i}>
                  {i === idx && (
                    <>
                      <line x1={x} x2={x} y1={y} y2={H} stroke={GOLD} strokeOpacity="0.4" strokeDasharray="3 4" />
                      {!reduce && (
                        <motion.circle cx={x} cy={y} r="10" fill="none" stroke={GOLD} strokeWidth="2" animate={{ r: [10, 24], opacity: [0.8, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }} />
                      )}
                    </>
                  )}
                  <motion.circle
                    cx={x}
                    cy={y}
                    r={i === idx ? 10 : 6}
                    fill={i <= idx ? GOLD : "hsl(0 0% 16%)"}
                    stroke={i <= idx ? GOLD : "hsl(0 0% 100% / 0.35)"}
                    strokeWidth="2"
                    initial={false}
                    animate={{ opacity: on ? 1 : 0 }}
                    transition={t(0.3 + i * 0.2, 0.4)}
                  />
                  {i === idx && <circle cx={x} cy={y} r="3.5" fill="hsl(0 0% 12%)" />}
                </g>
              ))}
            </svg>
          </div>
          <ol className="mt-3 grid grid-cols-5 gap-2 text-center">
            {STAGES.map((s, i) => (
              <li key={s.key} aria-current={i === idx ? "step" : undefined}>
                <span className={`block text-[10px] font-bold tracking-[0.2em] ${i === idx ? "text-accent" : "text-white/30"}`}>{pad(i + 1)}</span>
                <span className={`mt-1 block text-xs font-semibold md:text-sm ${i === idx ? "text-white" : i < idx ? "text-white/65" : "text-white/35"}`}>{s.label}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Mobile list */}
        <ol className="mt-5 space-y-2 sm:hidden">
          {STAGES.map((s, i) => (
            <motion.li
              key={s.key}
              aria-current={i === idx ? "step" : undefined}
              className={`flex items-center gap-3 rounded-xl border px-3 py-2.5 ${i === idx ? "border-accent/50 bg-accent/10" : "border-white/10"}`}
              initial={false}
              animate={{ opacity: on ? 1 : 0, x: on ? 0 : -12 }}
              transition={t(i * 0.08, 0.5)}
            >
              <span className={`flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold ${i <= idx ? "bg-accent text-accent-foreground" : "border border-white/25 text-white/40"}`}>
                {i < idx ? <Check className="h-3 w-3" /> : i + 1}
              </span>
              <span className={`text-sm ${i === idx ? "font-semibold text-white" : "text-white/55"}`}>{s.label}</span>
              {i === idx && <span className="ml-auto text-[10px] font-bold uppercase tracking-wider text-accent">Now</span>}
            </motion.li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------- flow */

function Flow({ steps, reduce }: { steps: CaseInsights["flow"]; reduce: boolean }) {
  const right = `calc(${100 / steps.length}% - 1.25rem)`;
  return (
    <ol className="relative grid gap-6 md:auto-cols-fr md:grid-flow-col md:gap-5">
      <span aria-hidden className="absolute left-5 top-5 hidden h-px bg-white/10 md:block" style={{ right }} />
      <motion.span
        aria-hidden
        className="absolute left-5 top-5 hidden h-px origin-left bg-accent/70 md:block"
        style={{ right }}
        initial={reduce ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.6, ease: EASE }}
      />
      {steps.map((s, i) => (
        <motion.li
          key={s.title}
          className="relative flex gap-4 md:block"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 + i * 0.18, ease: EASE }}
        >
          <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-accent bg-card font-display text-sm text-accent">
            {pad(i + 1)}
          </span>
          <div className="md:mt-5">
            <p className="font-display text-lg font-medium text-white">{s.title}</p>
            <p className="mt-1.5 text-sm leading-relaxed text-white/60">{s.detail}</p>
          </div>
        </motion.li>
      ))}
    </ol>
  );
}

/* ------------------------------------------------------------------ map */

const COORDS: Record<Region, [number, number]> = {
  ksa: [45, 24],
  uae: [54, 24],
  gcc: [50, 26],
  mena: [38, 30],
  jordan: [36, 31],
  egypt: [30, 27],
  nafrica: [10, 30],
  india: [79, 22],
  kenya: [38, 0],
  zambia: [28, -14],
  nigeria: [8, 9],
  africa: [20, 5],
  sea: [106, 8],
  japan: [138, 36],
  europe: [12, 49],
  us: [-100, 39],
};

// Simplified continent outlines as [lon, lat] polygons.
const LAND: [number, number][][] = [
  [[-165, 65], [-140, 70], [-95, 72], [-65, 60], [-55, 50], [-75, 35], [-81, 25], [-97, 26], [-97, 18], [-83, 9], [-80, 8], [-92, 15], [-105, 20], [-117, 32], [-124, 40], [-125, 50], [-150, 60]],
  [[-80, 10], [-60, 8], [-35, -6], [-40, -22], [-58, -38], [-68, -55], [-74, -45], [-71, -18], [-81, -5]],
  [[-10, 36], [-9, 43], [-4, 48], [5, 53], [8, 58], [20, 70], [40, 68], [60, 70], [100, 77], [140, 72], [180, 66], [160, 58], [140, 54], [130, 42], [122, 30], [110, 20], [105, 10], [100, 14], [98, 8], [92, 22], [80, 8], [72, 20], [66, 25], [57, 25], [52, 16], [43, 13], [35, 28], [35, 36], [26, 40], [20, 38], [12, 44], [3, 42]],
  [[-17, 15], [-10, 32], [10, 37], [32, 31], [43, 12], [51, 12], [40, -5], [40, -15], [32, -28], [20, -35], [14, -22], [12, -5], [9, 4], [-8, 5]],
  [[114, -22], [130, -12], [142, -11], [153, -27], [146, -39], [135, -35], [115, -34]],
  [[95, 5], [105, -5], [120, -9], [140, -8], [130, 0], [118, 6]],
  [[130, 31], [141, 36], [145, 44], [140, 41]],
  [[-5, 50], [1, 51], [-3, 58], [-6, 55]],
];

function inside(x: number, y: number, poly: [number, number][]) {
  let hit = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) hit = !hit;
  }
  return hit;
}

function Footprint({ markets, reduce }: { markets: CaseInsights["markets"]; reduce: boolean }) {
  const [hover, setHover] = useState<number | null>(null);
  const W = 600;
  const H = 320;

  const view = useMemo(() => {
    const pts = markets.map((mk) => COORDS[mk.region]);
    const lons = pts.map((q) => q[0]);
    const lats = pts.map((q) => q[1]);
    const cx = (Math.min(...lons) + Math.max(...lons)) / 2;
    const cy = (Math.min(...lats) + Math.max(...lats)) / 2;
    let spanX = Math.max(170, Math.max(...lons) - Math.min(...lons) + 70);
    spanX = Math.max(spanX, ((Math.max(...lats) - Math.min(...lats) + 40) * W) / H);
    spanX = Math.min(spanX, 360);
    const spanY = (spanX * H) / W;
    const x0 = cx - spanX / 2;
    const y0 = cy + spanY / 2;
    const project = (lon: number, lat: number) => [round(((lon - x0) / spanX) * W), round(((y0 - lat) / spanY) * H)];
    const dots: [number, number][] = [];
    const step = 12;
    for (let px = step / 2; px < W; px += step) {
      for (let py = step / 2; py < H; py += step) {
        let lon = x0 + (px / W) * spanX;
        const lat = y0 - (py / H) * spanY;
        if (lon > 180) lon -= 360;
        if (lon < -180) lon += 360;
        if (LAND.some((poly) => inside(lon, lat, poly))) dots.push([px, py]);
      }
    }
    const placed = pts.map(([lon, lat]) => project(lon, lat));
    for (let pass = 0; pass < 12; pass++) {
      placed.forEach((a, i) => {
        for (let j = 0; j < i; j++) {
          const b = placed[j];
          const dx = a[0] - b[0];
          const dy = a[1] - b[1];
          const d = Math.hypot(dx, dy) || 0.1;
          if (d < 20) {
            const push = (20 - d) / 2;
            const ux = dx / d;
            const uy = dy / d;
            a[0] = round(a[0] + ux * push);
            a[1] = round(a[1] + uy * push + (d < 1 ? 14 : 0));
            b[0] = round(b[0] - ux * push);
            b[1] = round(b[1] - uy * push - (d < 1 ? 14 : 0));
          }
        }
      });
    }
    return { dots, placed };
  }, [markets]);

  const hub = view.placed[0];

  return (
    <div className="flex flex-1 flex-col">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={`Markets: ${markets.map((mk) => mk.name).join(", ")}`}>
        {view.dots.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="2.2" fill="hsl(0 0% 100% / 0.13)" />
        ))}
        {view.placed.slice(1).map(([x, y], i) => {
          const mx = (hub[0] + x) / 2;
          const my = Math.min(hub[1], y) - 30 - Math.abs(x - hub[0]) * 0.15;
          return (
            <motion.path
              key={i}
              d={`M${hub[0]} ${hub[1]} Q${round(mx)} ${round(my)} ${x} ${y}`}
              fill="none"
              stroke={GOLD}
              strokeOpacity={markets[i + 1].status === "next" ? 0.45 : 0.8}
              strokeWidth="1.5"
              initial={reduce ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.3, delay: 0.3 + i * 0.15, ease: EASE }}
            />
          );
        })}
        {view.placed.map(([x, y], i) => {
          const next = markets[i].status === "next";
          return (
            <g key={markets[i].name} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}>
              {!reduce && (
                <motion.circle
                  cx={x}
                  cy={y}
                  r="6"
                  fill="none"
                  stroke={GOLD}
                  animate={{ r: [6, 16], opacity: [0.7, 0] }}
                  transition={{ duration: 2.4, delay: i * 0.3, repeat: Infinity, ease: "easeOut" }}
                />
              )}
              <circle cx={x} cy={y} r={hover === i ? 8 : 6} fill={next ? "hsl(0 0% 16%)" : GOLD} stroke={GOLD} strokeWidth="2" />
              {hover === i && (
                <text x={Math.min(W - 70, Math.max(70, x))} y={y - 16} textAnchor="middle" className="fill-white text-[14px] font-semibold">
                  {markets[i].name}
                </text>
              )}
            </g>
          );
        })}
      </svg>
      <ul className="mt-5 flex flex-wrap gap-2">
        {markets.map((mk, i) => (
          <li key={mk.name}>
            <button
              type="button"
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
              onFocus={() => setHover(i)}
              onBlur={() => setHover(null)}
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs transition-colors ${
                hover === i ? "border-accent text-white" : "border-white/10 text-white/75"
              }`}
            >
              <span className={`h-2 w-2 rounded-full border border-accent ${mk.status === "active" ? "bg-accent" : ""}`} />
              {mk.name}
            </button>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex gap-5 text-[10px] font-bold uppercase tracking-[0.2em] text-white/45">
        <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-accent" />Current focus</span>
        {markets.some((mk) => mk.status === "next") && (
          <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full border border-accent" />Next</span>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------- network */

function NetworkGraph({ study, nodes, reduce }: { study: CaseStudy; nodes: CaseInsights["network"]; reduce: boolean }) {
  const [hover, setHover] = useState<number | null>(null);
  const pos = nodes.map((_, i) => {
    const a = -Math.PI / 2 + (i / nodes.length) * Math.PI * 2 + (nodes.length % 2 ? 0 : Math.PI / nodes.length);
    return { x: round(50 + Math.cos(a) * 36), y: round(50 + Math.sin(a) * 40) };
  });

  return (
    <>
      <div className="relative mx-auto my-auto hidden aspect-[1.2] w-full max-w-[34rem] sm:block">
        <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          {pos.map((q, i) => (
            <motion.line
              key={nodes[i].name}
              x1="50"
              y1="50"
              x2={q.x}
              y2={q.y}
              stroke={GOLD}
              strokeWidth={hover === i ? 0.5 : 0.25}
              strokeOpacity={hover === null || hover === i ? 0.6 : 0.15}
              initial={reduce ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.2 + i * 0.08, ease: EASE }}
            />
          ))}
        </svg>
        <div aria-hidden className="absolute left-1/2 top-1/2 aspect-square w-[46%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/10" />
        <div className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-accent bg-accent font-display text-xl font-semibold text-accent-foreground shadow-[0_0_40px_-6px_hsl(43_60%_58%/0.7)]">
          {study.initials}
        </div>
        {nodes.map((nd, i) => (
          <motion.div
            key={nd.name}
            className="absolute w-[8.5rem] -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${pos[i].x}%`, top: `${pos[i].y}%` }}
            onMouseEnter={() => setHover(i)}
            onMouseLeave={() => setHover(null)}
            initial={reduce ? false : { opacity: 0, scale: 0.7 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 + i * 0.08, ease: EASE }}
          >
            <div className={`rounded-xl border bg-background/95 px-2.5 py-2 text-center transition-colors ${hover === i ? "border-accent" : "border-white/15"}`}>
              <p className="text-xs font-semibold leading-tight text-white">{nd.name}</p>
              <p className="mt-0.5 text-[9px] font-bold uppercase tracking-wider text-accent/80">{nd.role}</p>
            </div>
          </motion.div>
        ))}
      </div>
      <ul className="grid grid-cols-2 gap-2 sm:hidden">
        {nodes.map((nd) => (
          <li key={nd.name} className="rounded-xl border border-white/10 bg-background/60 p-3">
            <p className="text-xs font-semibold text-white">{nd.name}</p>
            <p className="mt-1 text-[9px] font-bold uppercase tracking-wider text-accent/80">{nd.role}</p>
          </li>
        ))}
      </ul>
    </>
  );
}

/* ------------------------------------------------------------- the rest */

function Shift({ data, reduce }: { data: CaseInsights; reduce: boolean }) {
  const compare = data.compare;
  const max = compare ? Math.max(...compare.rows.map((rw) => rw.value)) : 1;
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-[1fr_1.5rem_1fr] gap-2 text-[10px] font-bold uppercase tracking-[0.2em]">
        <span className="text-white/40">Before</span>
        <span />
        <span className="text-accent">After</span>
      </div>
      {data.problem.map((pr, i) => (
        <motion.div
          key={pr}
          className="grid grid-cols-[minmax(0,1fr)_1.5rem_minmax(0,1fr)] items-stretch gap-2"
          initial={reduce ? false : { opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: i * 0.12, ease: EASE }}
        >
          <div className="flex min-w-0 items-start gap-2 rounded-xl border border-white/10 bg-background/50 p-3 text-xs leading-snug text-white/55 md:text-sm">
            <X className="mt-0.5 h-3.5 w-3.5 shrink-0 text-white/35" />
            <span className="min-w-0 break-words">{pr}</span>
          </div>
          <ArrowRight className="h-4 w-4 self-center justify-self-center text-accent" />
          <div className="flex min-w-0 items-start gap-2 rounded-xl border border-accent/30 bg-accent/[0.08] p-3 text-xs leading-snug text-white md:text-sm">
            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
            <span className="min-w-0 break-words">{data.solution[i]}</span>
          </div>
        </motion.div>
      ))}
      {compare && (
        <div className="mt-6 border-t border-white/10 pt-6">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/50">{compare.title}</p>
          <div className="mt-4 space-y-3">
            {compare.rows.map((row, i) => (
              <div key={row.label}>
                <div className="flex justify-between text-xs text-white/70">
                  <span>{row.label}</span>
                  <span className={i ? "text-accent" : ""}>{row.display}</span>
                </div>
                <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    className={`h-full origin-left rounded-full ${i ? "bg-accent" : "bg-white/35"}`}
                    style={{ width: `${(row.value / max) * 100}%` }}
                    initial={reduce ? false : { scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: i * 0.15, ease: EASE }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function Thesis({ items, reduce }: { items: CaseInsights["thesis"]; reduce: boolean }) {
  return (
    <ul className="grid flex-1 gap-3">
      {items.map((t, i) => (
        <motion.li
          key={t.title}
          className="flex items-center gap-4 rounded-xl border border-white/10 bg-background/50 p-4 transition-colors hover:border-accent/40"
          initial={reduce ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: i * 0.12, ease: EASE }}
        >
          <span className="font-display text-3xl font-semibold text-accent/70">{pad(i + 1)}</span>
          <div>
            <p className="font-display text-base font-medium text-white">{t.title}</p>
            <p className="mt-1 text-sm leading-snug text-white/60">{t.detail}</p>
          </div>
        </motion.li>
      ))}
    </ul>
  );
}

function Support({ items, reduce }: { items: CaseInsights["support"]; reduce: boolean }) {
  return (
    <div className="flex flex-1 flex-col justify-center gap-5">
      <div className="flex items-center gap-3">
        <span className="rounded-full bg-accent px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-accent-foreground">TIDC</span>
        <span className="h-px flex-1 bg-gradient-to-r from-accent/60 to-transparent" />
      </div>
      {items.map((s, i) => (
        <motion.div
          key={s.title}
          className="relative ml-4 border-l border-accent/40 pl-5"
          initial={reduce ? false : { opacity: 0, x: 14 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 + i * 0.15, ease: EASE }}
        >
          <span aria-hidden className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent" />
          <p className="font-display text-base font-medium text-white">{s.title}</p>
          <p className="mt-1 text-sm leading-snug text-white/60">{s.detail}</p>
        </motion.div>
      ))}
    </div>
  );
}

function Roadmap({ items, reduce }: { items: CaseInsights["roadmap"]; reduce: boolean }) {
  return (
    <ol className="grid flex-1 items-end gap-3 sm:auto-cols-fr sm:grid-flow-col">
      {items.map((r, i) => (
        <motion.li
          key={r.title}
          className="flex flex-col justify-end rounded-xl border border-accent/25 bg-gradient-to-t from-accent/[0.16] to-accent/[0.02] p-4 sm:min-h-[var(--h)]"
          style={{ "--h": `${8 + i * 2.25}rem` } as React.CSSProperties}
          initial={reduce ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: i * 0.15, ease: EASE }}
        >
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent">Phase {pad(i + 1)}</span>
          <p className="mt-2 font-display text-base font-medium leading-tight text-white">{r.title}</p>
          <p className="mt-1.5 text-xs leading-snug text-white/65">{r.detail}</p>
        </motion.li>
      ))}
    </ol>
  );
}

/* ----------------------------------------------------------------- root */

export function P2Dashboard({ study, data, reduce }: { study: CaseStudy; data: CaseInsights; reduce: boolean }) {
  return (
    <section aria-label={`${study.name} investment overview`} className="relative px-6 pt-20 md:px-12 md:pt-28">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.35em] text-accent">
              <span aria-hidden className="h-px w-8 bg-accent" />
              Investment overview
            </p>
            <h2 className="mt-4 font-display text-3xl font-medium leading-tight text-white md:text-5xl">
              {study.name} at a glance.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            {study.sector} · {study.geo}
          </p>
        </div>

        {data.kpis.length > 0 && (
          <div className="mt-10 grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
            {data.kpis.map((kpi, i) => (
              <KpiCard key={kpi.label} kpi={kpi} index={i} reduce={reduce} />
            ))}
          </div>
        )}

        <div className="mt-4">
          <StageTrack stage={study.stage} reduce={reduce} />
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-12">
          {data.flow.length > 0 && (
            <Panel icon={Workflow} label="Business model" title={data.flowTitle} className="lg:col-span-12" reduce={reduce}>
              <Flow steps={data.flow} reduce={reduce} />
            </Panel>
          )}
          {data.markets.length > 0 && (
            <Panel icon={Globe2} label="Footprint" title="Where it operates" className="lg:col-span-6" reduce={reduce}>
              <Footprint markets={data.markets} reduce={reduce} />
            </Panel>
          )}
          {data.network.length > 0 && (
            <Panel icon={Network} label="Ecosystem" title={data.networkTitle} className="lg:col-span-6" reduce={reduce} delay={0.1}>
              <NetworkGraph study={study} nodes={data.network} reduce={reduce} />
            </Panel>
          )}
          {data.problem.length > 0 && (
            <Panel icon={Compass} label="Market gap" title="The problem it solves" className="lg:col-span-7" reduce={reduce}>
              <Shift data={data} reduce={reduce} />
            </Panel>
          )}
          {data.thesis.length > 0 && (
            <Panel icon={Target} label="Investment thesis" title="Why TIDC backed it" className="lg:col-span-5" reduce={reduce} delay={0.1}>
              <Thesis items={data.thesis} reduce={reduce} />
            </Panel>
          )}
          {data.support.length > 0 && (
            <Panel icon={Handshake} label="Beyond capital" title="What TIDC contributed" className="lg:col-span-4" reduce={reduce}>
              <Support items={data.support} reduce={reduce} />
            </Panel>
          )}
          {data.roadmap.length > 0 && (
            <Panel icon={ArrowRight} label="Growth path" title="Where it's headed" className="lg:col-span-8" reduce={reduce} delay={0.1}>
              <Roadmap items={data.roadmap} reduce={reduce} />
            </Panel>
          )}
        </div>
      </div>
    </section>
  );
}
