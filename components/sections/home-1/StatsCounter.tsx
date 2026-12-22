"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

type Stat = { value: string; label: string };

const GOLD = "hsl(43 60% 58%)";
const EASE = [0.22, 1, 0.36, 1] as const;

/* ---------- mechanical odometer ---------- */

function Odometer({ value, run, reduce }: { value: string; run: boolean; reduce: boolean }) {
  const chars = value.split("");
  return (
    <span
      aria-hidden
      className="inline-flex items-center font-display text-7xl font-semibold leading-none tabular-nums tracking-tight text-white sm:text-8xl"
    >
      {chars.map((ch, i) => {
        const digit = /\d/.test(ch) ? Number(ch) : null;
        if (digit === null) {
          return (
            <motion.span
              key={i}
              className="text-accent"
              initial={{ opacity: reduce ? 1 : 0, scale: reduce ? 1 : 0.4 }}
              animate={run ? { opacity: 1, scale: 1 } : undefined}
              transition={{ delay: 1.3, duration: 0.5, ease: EASE }}
            >
              {ch}
            </motion.span>
          );
        }
        return (
          <span key={i} className="relative inline-block h-[1em] overflow-hidden">
            <motion.span
              className="flex flex-col"
              initial={{ y: reduce ? `-${digit * 10}%` : "0%" }}
              animate={run ? { y: `-${digit * 10}%` } : undefined}
              transition={{ duration: 1.5 + i * 0.35, delay: 0.2, ease: EASE }}
            >
              {Array.from({ length: 10 }, (_, n) => (
                <span key={n} className="block h-[1em] leading-[1em]">
                  {n}
                </span>
              ))}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
}

/* ---------- 01 · 14 squares light up one by one ---------- */

function CompaniesViz({ run, reduce }: { run: boolean; reduce: boolean }) {
  return (
    <svg viewBox="0 0 160 70" className="h-full w-full" fill="none" aria-hidden>
      {Array.from({ length: 14 }, (_, i) => {
        const x = 6 + (i % 7) * 22;
        const y = 12 + Math.floor(i / 7) * 24;
        return (
          <g key={i}>
            <motion.rect
              x={x}
              y={y}
              width="16"
              height="16"
              rx="2.5"
              fill={GOLD}
              initial={{ opacity: reduce ? 1 : 0, scale: reduce ? 1 : 0.3 }}
              animate={run ? { opacity: 1, scale: 1 } : undefined}
              transition={{ delay: 0.3 + i * 0.12, duration: 0.5, ease: EASE }}
              style={{ transformBox: "fill-box", transformOrigin: "center" }}
            />
            {!reduce && (
              <motion.rect
                x={x}
                y={y}
                width="16"
                height="16"
                rx="2.5"
                fill="white"
                initial={{ opacity: 0 }}
                animate={run ? { opacity: [0, 0.85, 0] } : undefined}
                transition={{
                  duration: 0.9,
                  delay: 2.4 + i * 0.09,
                  repeat: Infinity,
                  repeatDelay: 3.6,
                  ease: "easeInOut",
                }}
              />
            )}
          </g>
        );
      })}
    </svg>
  );
}

/* ---------- 02 · 10 breathing sector bars ---------- */

const BAR_HEIGHTS = [30, 46, 38, 58, 34, 52, 42, 62, 36, 50];

function SectorsViz({ run, reduce }: { run: boolean; reduce: boolean }) {
  const origin = { transformBox: "fill-box", transformOrigin: "bottom" } as const;
  return (
    <svg viewBox="0 0 160 70" className="h-full w-full" fill="none" aria-hidden>
      <line x1="0" y1="66" x2="160" y2="66" stroke="hsl(0 0% 100% / 0.18)" />
      {BAR_HEIGHTS.map((h, i) => (
        <motion.g
          key={i}
          initial={{ scaleY: reduce ? 1 : 0 }}
          animate={run ? { scaleY: 1 } : undefined}
          transition={{ delay: 0.3 + i * 0.1, duration: 0.8, ease: EASE }}
          style={origin}
        >
          <motion.rect
            x={3 + i * 16}
            y={66 - h}
            width="10"
            height={h}
            rx="1.5"
            fill={i % 3 === 0 ? GOLD : "hsl(43 60% 58% / 0.45)"}
            animate={reduce ? undefined : { scaleY: [1, 0.74, 1] }}
            transition={{ duration: 2.6, delay: 1.5 + i * 0.22, repeat: Infinity, ease: "easeInOut" }}
            style={origin}
          />
        </motion.g>
      ))}
    </svg>
  );
}

/* ---------- 03 · 20 points pinging, linked to a Saudi hub ---------- */

const HUB: [number, number] = [9, 3];
const COUNTRY_CELLS: [number, number][] = [
  [2, 1], [3, 2], [4, 1], [1, 3], [3, 4], [5, 5], [7, 1], [8, 2], [8, 4], [9, 5],
  [10, 2], [11, 1], [12, 2], [13, 3], [11, 4], [14, 5], [12, 5], [6, 3], [9, 1], [14, 2],
];
const LINK_TARGETS = [0, 5, 9, 13, 15, 18];
const px = (c: number) => 5 + c * 10;
const py = (r: number) => 5 + r * 10;

function CountriesViz({ run, reduce }: { run: boolean; reduce: boolean }) {
  return (
    <svg viewBox="0 0 160 70" className="h-full w-full" fill="none" aria-hidden>
      {Array.from({ length: 16 * 7 }, (_, n) => (
        <circle key={n} cx={px(n % 16)} cy={py(Math.floor(n / 16))} r="1" fill="hsl(0 0% 100% / 0.12)" />
      ))}

      {LINK_TARGETS.map((t, i) => {
        const [c, r] = COUNTRY_CELLS[t];
        return (
          <motion.path
            key={t}
            d={`M ${px(HUB[0])} ${py(HUB[1])} Q ${(px(HUB[0]) + px(c)) / 2} ${Math.min(py(HUB[1]), py(r)) - 16} ${px(c)} ${py(r)}`}
            stroke="hsl(43 60% 58% / 0.5)"
            strokeWidth="0.8"
            strokeDasharray="2 2.5"
            initial={{ pathLength: reduce ? 1 : 0, opacity: reduce ? 1 : 0 }}
            animate={run ? { pathLength: 1, opacity: 1 } : undefined}
            transition={{ delay: 1.2 + i * 0.25, duration: 1, ease: EASE }}
          />
        );
      })}

      {COUNTRY_CELLS.map(([c, r], i) => (
        <g key={i}>
          {!reduce && (
            <motion.circle
              cx={px(c)}
              cy={py(r)}
              r="2.4"
              stroke={GOLD}
              strokeWidth="0.8"
              initial={{ opacity: 0 }}
              animate={run ? { r: [2.4, 9], opacity: [0.7, 0] } : undefined}
              transition={{ duration: 2.2, delay: 0.8 + i * 0.3, repeat: Infinity, ease: "easeOut" }}
            />
          )}
          <motion.circle
            cx={px(c)}
            cy={py(r)}
            r="2.4"
            fill={GOLD}
            initial={{ opacity: reduce ? 1 : 0, scale: reduce ? 1 : 0 }}
            animate={run ? { opacity: 1, scale: 1 } : undefined}
            transition={{ delay: 0.3 + i * 0.07, duration: 0.4, ease: EASE }}
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
          />
        </g>
      ))}

      <circle cx={px(HUB[0])} cy={py(HUB[1])} r="4.2" fill="white" />
      <circle cx={px(HUB[0])} cy={py(HUB[1])} r="1.6" fill={GOLD} />
    </svg>
  );
}

/* ---------- section ---------- */

const VIZ = [CompaniesViz, SectorsViz, CountriesViz] as const;
const CAPTIONS = [
  "Each square, a company we back",
  "Ten sectors, one conviction",
  "Linked to the Saudi hub",
] as const;

export function StatsCounter({ stats }: { stats: readonly Stat[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reduce = useReducedMotion() ?? false;

  return (
    <section className="relative overflow-hidden border-t border-border bg-card px-6 py-20 md:px-12 md:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/70 to-transparent"
      />

      <div ref={ref} className="relative mx-auto max-w-7xl">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-accent">TIDC by the numbers</p>
            <h2 className="mt-3 font-display text-3xl font-medium text-white md:text-4xl">
              Proof, not promises.
            </h2>
          </div>
          <p className="max-w-sm text-sm text-muted-foreground md:text-right md:text-base">
            Three numbers that describe the network we have built across the region.
          </p>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-5 md:mt-16 md:grid-cols-3 md:gap-6">
          {stats.map((stat, i) => {
            const Viz = VIZ[i % VIZ.length];
            return (
              <motion.li
                key={stat.label}
                className="group relative overflow-hidden border border-border bg-background/50 p-6 transition-colors duration-500 hover:border-accent/50 md:p-7"
                initial={{ opacity: 0, y: 32 }}
                animate={inView ? { opacity: 1, y: 0 } : undefined}
                transition={{ duration: 0.7, delay: i * 0.15, ease: EASE }}
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 -top-16 h-16 bg-gradient-to-b from-transparent via-accent/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:animate-[stat-scan_2.4s_linear_infinite] group-hover:opacity-100"
                />

                <div className="flex items-center justify-between gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                  <span className="text-accent">0{i + 1}</span>
                  <span className="text-right">{CAPTIONS[i % CAPTIONS.length]}</span>
                </div>

                <div className="mt-8 aspect-[16/7] w-full">
                  <Viz run={inView} reduce={reduce} />
                </div>

                <div className="mt-8 border-t border-border pt-6">
                  <Odometer value={stat.value} run={inView} reduce={reduce} />
                  <span className="sr-only">{stat.value}</span>
                  <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.2em] text-white md:text-xs">
                    {stat.label}
                  </p>
                </div>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
