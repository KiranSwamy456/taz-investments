"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Banknote, Globe2, LayoutGrid, ListChecks, Sprout, Target, type LucideIcon } from "lucide-react";
import type { CriteriaIconKey } from "@/components/sections/home-1/CriteriaIcons";
import { CRITERIA } from "@/components/sections/home-1/criteria";

const COUNT = CRITERIA.length;
const STEP = 360 / COUNT;
const CYCLE_MS = 5000;
const ORBIT_RADIUS = 40;
const TICKS = Array.from({ length: 72 }, (_, i) => i);

const ICON_MAP: Record<CriteriaIconKey, LucideIcon> = {
  market: Globe2,
  sector: LayoutGrid,
  stage: Sprout,
  ticket: Banknote,
  criteria: Target,
  ask: ListChecks,
};

const pad = (n: number) => String(n).padStart(2, "0");
// Rounded so server and client render identical attribute strings.
const round = (n: number) => Math.round(n * 100) / 100;

export function CriteriaOrbit() {
  // Unbounded so the ring always turns the short way instead of unwinding on wrap-around.
  const [position, setPosition] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const active = ((position % COUNT) + COUNT) % COUNT;
  const current = CRITERIA[active];
  const ActiveIcon = ICON_MAP[current.icon];
  const autoplay = !paused && !reduceMotion;

  useEffect(() => {
    if (!autoplay) return;
    const id = window.setTimeout(() => setPosition((p) => p + 1), CYCLE_MS);
    return () => window.clearTimeout(id);
  }, [position, autoplay]);

  const goTo = (index: number) => {
    let delta = (index - active + COUNT) % COUNT;
    if (delta > COUNT / 2) delta -= COUNT;
    setPosition((p) => p + delta);
  };

  const spring = reduceMotion
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 60, damping: 16 };

  return (
    <section
      data-scroll-tone
      className="relative overflow-hidden border-t border-border px-6 py-20 md:px-12 md:py-28"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-1/2 h-[44rem] w-[44rem] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,hsl(43_60%_58%/0.10),transparent_65%)]"
      />

      <div className="relative mx-auto max-w-7xl">
        <span className="mb-4 block text-xs font-bold uppercase tracking-widest text-accent">
          Investment Criteria
        </span>
        <h2 className="max-w-2xl font-display text-3xl font-medium text-white md:text-4xl">
          How we choose where to put capital.
        </h2>
        <p className="mt-4 max-w-xl text-base text-muted-foreground md:text-lg">
          Six lenses every opportunity passes through. Click any numbered circle on the dial to explore.
        </p>

        <div
          className="mt-12 grid items-center gap-12 md:mt-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-20"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div className="mx-auto w-full max-w-[34rem]">
          <div className="relative aspect-square w-full">
            <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" fill="none" aria-hidden>
              <circle cx="200" cy="200" r="198" stroke="hsl(0 0% 100% / 0.08)" />
              {TICKS.map((i) => {
                const a = (i * 5 * Math.PI) / 180;
                const major = i % 6 === 0;
                const r1 = major ? 182 : 188;
                return (
                  <line
                    key={i}
                    x1={round(200 + r1 * Math.sin(a))}
                    y1={round(200 - r1 * Math.cos(a))}
                    x2={round(200 + 194 * Math.sin(a))}
                    y2={round(200 - 194 * Math.cos(a))}
                    stroke={major ? "hsl(43 60% 58% / 0.55)" : "hsl(0 0% 100% / 0.14)"}
                    strokeWidth={major ? 1.4 : 1}
                  />
                );
              })}
              <circle cx="200" cy="200" r="160" stroke="hsl(43 60% 58% / 0.35)" />
              <motion.circle
                cx="200"
                cy="200"
                r="128"
                stroke="hsl(0 0% 100% / 0.12)"
                strokeDasharray="3 9"
                animate={reduceMotion ? undefined : { rotate: 360 }}
                transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                style={{ transformOrigin: "200px 200px" }}
              />
            </svg>

            <div
              aria-hidden
              className="absolute inset-[6%] rounded-full bg-[conic-gradient(from_-30deg,transparent_0deg,hsl(43_60%_58%/0.16)_30deg,transparent_60deg)]"
            />
            <div
              aria-hidden
              className="absolute left-1/2 top-[1.5%] h-0 w-0 -translate-x-1/2 border-x-[6px] border-t-[9px] border-x-transparent border-t-accent"
            />

            <motion.div className="absolute inset-0" animate={{ rotate: -position * STEP }} transition={spring}>
              {CRITERIA.map((item, i) => {
                const angle = ((i * STEP - 90) * Math.PI) / 180;
                const isActive = i === active;
                return (
                  <div
                    key={item.label}
                    className="absolute"
                    style={{
                      left: `${round(50 + ORBIT_RADIUS * Math.cos(angle))}%`,
                      top: `${round(50 + ORBIT_RADIUS * Math.sin(angle))}%`,
                      transform: "translate(-50%, -50%)",
                    }}
                  >
                    <motion.div animate={{ rotate: position * STEP }} transition={spring}>
                      <button
                        type="button"
                        onClick={() => goTo(i)}
                        aria-pressed={isActive}
                        aria-label={item.label}
                        className="group relative flex cursor-pointer focus-visible:outline-none"
                      >
                        {!isActive && !reduceMotion && (
                          <motion.span
                            aria-hidden
                            className="pointer-events-none absolute inset-0 rounded-full border border-accent"
                            animate={{ scale: [1, 1.55], opacity: [0.55, 0] }}
                            transition={{ duration: 2.2, delay: i * 0.35, repeat: Infinity, ease: "easeOut" }}
                          />
                        )}
                        <span
                          className={`relative flex h-11 w-11 items-center justify-center rounded-full border text-xs font-bold tabular-nums transition-all duration-500 md:h-14 md:w-14 md:text-sm ${
                            isActive
                              ? "scale-110 border-accent bg-accent text-accent-foreground shadow-[0_0_40px_hsl(43_60%_58%/0.45)]"
                              : "border-accent/40 bg-background text-white group-hover:scale-110 group-hover:border-accent group-hover:text-accent"
                          } group-focus-visible:ring-2 group-focus-visible:ring-accent group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-background`}
                        >
                          {pad(i + 1)}
                        </span>
                        <span
                          className={`absolute left-1/2 top-full mt-2 hidden -translate-x-1/2 whitespace-nowrap text-[10px] font-bold uppercase tracking-widest transition-colors sm:block ${
                            isActive ? "text-accent" : "text-muted-foreground group-hover:text-white"
                          }`}
                        >
                          {item.label}
                        </span>
                      </button>
                    </motion.div>
                  </div>
                );
              })}
            </motion.div>

            <div className="absolute inset-[27%] flex flex-col items-center justify-center rounded-full border border-accent/30 bg-card/90 text-center shadow-[inset_0_0_60px_hsl(43_60%_58%/0.08)]">
              <span className="font-display text-2xl font-semibold tracking-[0.35em] pl-[0.35em] text-white md:text-4xl">
                TIDC
              </span>
            </div>
          </div>

          <p className="mt-6 flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
            <span aria-hidden className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            Click any circle to explore
          </p>
          </div>

          <div aria-live="polite">
            <div className="flex items-center justify-between gap-6">
              <span className="font-display text-sm tabular-nums text-muted-foreground">
                <span className="text-accent">{pad(active + 1)}</span> / {pad(COUNT)}
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setPosition((p) => p - 1)}
                  aria-label="Previous criterion"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-white transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <span aria-hidden>←</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPosition((p) => p + 1)}
                  aria-label="Next criterion"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-white transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <span aria-hidden>→</span>
                </button>
              </div>
            </div>

            <div className="mt-5 h-px w-full overflow-hidden bg-border">
              {autoplay ? (
                <motion.div
                  key={position}
                  className="h-full origin-left bg-accent"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: CYCLE_MS / 1000, ease: "linear" }}
                />
              ) : (
                <div className="h-full w-full bg-accent/40" />
              )}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                className="mt-8 min-h-[16rem] md:min-h-[18rem]"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex items-start justify-between gap-4 md:gap-8">
                  <div className="min-w-0">
                    <span className="text-xs font-bold uppercase tracking-widest text-accent">{current.label}</span>
                    <h3 className="mt-3 font-display text-3xl font-medium leading-tight text-white md:text-5xl">
                      {current.headline}
                    </h3>
                  </div>
                  <span
                    aria-hidden
                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-accent/30 bg-accent/[0.06] text-accent md:h-16 md:w-16"
                  >
                    <ActiveIcon className="h-6 w-6 md:h-7 md:w-7" strokeWidth={1.4} />
                  </span>
                </div>
                <ul className="mt-8 flex flex-wrap gap-2.5">
                  {current.items.map((item, j) => (
                    <motion.li
                      key={item}
                      className="rounded-full border border-accent/30 bg-accent/[0.06] px-4 py-2 text-sm text-white/90"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.12 + j * 0.05 }}
                    >
                      {item}
                    </motion.li>
                  ))}
                </ul>
                {current.note && (
                  <p className="mt-6 border-l-2 border-accent pl-4 text-base italic text-muted-foreground">
                    {current.note}
                  </p>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
