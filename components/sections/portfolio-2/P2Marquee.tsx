"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { investmentImages } from "@/lib/investmentMedia";
import { PORTFOLIO_COMPANIES, type PortfolioCompany } from "@/lib/portfolioData";

const EASE = [0.22, 1, 0.36, 1] as const;
const TOTAL = PORTFOLIO_COMPANIES.length;
const pad = (n: number) => String(n).padStart(2, "0");

type StageChapter = {
  stage: string;
  tag: string;
  thesis: string;
  image: string;
  companies: PortfolioCompany[];
};

const STAGE_SPECS: Omit<StageChapter, "companies">[] = [
  {
    stage: "Seed",
    tag: "First Cheque",
    thesis: "Backing technical and commercial founders before the market reaches consensus.",
    image: investmentImages.heroHandshake,
  },
  {
    stage: "Early Stage",
    tag: "Market Pull",
    thesis: "Turning early regional traction into repeatable distribution across MENA and beyond.",
    image: investmentImages.thesisPhilosophy,
  },
  {
    stage: "Growth",
    tag: "Category Scale",
    thesis: "Compounding institutional advantage as category leaders expand across borders.",
    image: investmentImages.hero,
  },
  {
    stage: "Established",
    tag: "Enduring Platforms",
    thesis: "Long-horizon platforms shaping ecosystems, culture, and founder infrastructure.",
    image: investmentImages.thesisGeography,
  },
];

const CHAPTERS: StageChapter[] = STAGE_SPECS.map((spec) => ({
  ...spec,
  companies: PORTFOLIO_COMPANIES.filter((c) => c.stage === spec.stage),
}));

export function P2Marquee() {
  const reduce = useReducedMotion() ?? false;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || reduce) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % CHAPTERS.length);
    }, 5200);
    return () => clearInterval(timer);
  }, [paused, reduce]);

  return (
    <section
      aria-label="Portfolio by stage"
      className="relative border-y border-white/10 px-6 py-20 md:px-12 md:py-28"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-accent/40 to-transparent"
      />

      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.35em] text-accent">
              <span aria-hidden className="h-px w-8 bg-accent" />
              Conviction by stage
            </p>
            <h2 className="mt-4 font-display text-3xl font-medium leading-tight text-white md:text-5xl">
              From first cheque to category leaders.
            </h2>
          </div>

          {/* Stage quick-jump pills */}
          <div className="hidden shrink-0 items-center gap-2 md:flex" role="tablist" aria-label="Investment stages">
            {CHAPTERS.map((ch, i) => {
              const isActive = i === active;
              return (
                <button
                  key={ch.stage}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActive(i)}
                  className={`inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.16em] transition-all duration-300 ${
                    isActive
                      ? "border-accent bg-accent/15 text-white shadow-[0_0_24px_-6px_hsl(43_60%_58%/0.45)]"
                      : "border-white/10 bg-white/[0.02] text-muted-foreground hover:border-white/25 hover:text-white"
                  }`}
                >
                  <span className={isActive ? "text-accent" : "text-white/35"}>{pad(i + 1)}</span>
                  {ch.stage}
                </button>
              );
            })}
          </div>
        </div>

        {/* Desktop: Interactive Expanding Architectural Pillars */}
        <div className="mt-12 hidden h-[32rem] overflow-hidden rounded-2xl border border-white/10 bg-card/40 lg:flex">
          {CHAPTERS.map((ch, i) => {
            const open = i === active;
            return (
              <div
                key={ch.stage}
                onMouseEnter={() => setActive(i)}
                onClick={() => setActive(i)}
                style={{ flex: open ? 3.5 : 0.85 }}
                className={`group relative flex h-full min-w-0 overflow-hidden border-r border-white/10 last:border-r-0 transition-[flex] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  open ? "cursor-default" : "cursor-pointer bg-white/[0.015] hover:bg-white/[0.035]"
                }`}
              >
                {/* Atmospheric backdrop on active pillar */}
                <div
                  aria-hidden
                  className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${
                    open ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <Image
                    src={ch.image}
                    alt=""
                    fill
                    sizes="60vw"
                    className={`object-cover transition-transform duration-[4000ms] ease-out ${
                      open && !reduce ? "scale-105" : "scale-100"
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/90 to-background/65" />
                  <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-background/40" />
                </div>

                {/* Top gold hairline sweep */}
                {open && (
                  <motion.div
                    layoutId="p2-stage-topline"
                    className="absolute inset-x-0 top-0 z-20 h-[2px] bg-gradient-to-r from-accent via-white/80 to-accent/20"
                    transition={{ duration: 0.55, ease: EASE }}
                  />
                )}

                {open ? (
                  <motion.div
                    key={`open-${ch.stage}`}
                    initial={reduce ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.12, ease: EASE }}
                    className="relative z-10 flex h-full w-full flex-col justify-between p-8 xl:p-10"
                  >
                    {/* Top meta bar */}
                    <div className="flex items-start justify-between gap-6">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-accent">
                          Stage {pad(i + 1)} · {ch.tag}
                        </p>
                        <h3 className="mt-3 font-display text-4xl font-semibold tracking-tight text-white xl:text-5xl">
                          {ch.stage}
                        </h3>
                        <p className="mt-3 max-w-md text-sm leading-relaxed text-white/75 xl:text-base">
                          {ch.thesis}
                        </p>
                      </div>

                      <div className="shrink-0 text-right">
                        <p className="font-display text-5xl font-medium tabular-nums leading-none text-white xl:text-6xl">
                          {pad(ch.companies.length)}
                          <span className="text-xl text-white/35">/{pad(TOTAL)}</span>
                        </p>
                        <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.22em] text-accent">
                          {ch.companies.length === 1 ? "Company" : "Companies"}
                        </p>
                        {/* Portfolio share dots */}
                        <div aria-hidden className="mt-3 flex justify-end gap-1">
                          {Array.from({ length: TOTAL }).map((_, idx) => (
                            <span
                              key={idx}
                              className={`h-1.5 w-1.5 rounded-full ${
                                idx < ch.companies.length ? "bg-accent" : "bg-white/15"
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Company roster cards */}
                    <div>
                      <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.28em] text-white/45">
                        Backed at this stage
                      </p>
                      <div
                        className={`grid gap-2.5 ${
                          ch.companies.length <= 2 ? "grid-cols-2" : "grid-cols-2 xl:grid-cols-3"
                        }`}
                      >
                        {ch.companies.map((c, cIdx) => (
                          <motion.div
                            key={c.id}
                            initial={reduce ? false : { opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.16 + cIdx * 0.05, ease: EASE }}
                          >
                            <Link
                              href={`/portfolio/${c.id}`}
                              onClick={(e) => e.stopPropagation()}
                              className="group/card flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-3 backdrop-blur-md transition-all duration-300 hover:border-accent/60 hover:bg-accent/[0.12]"
                            >
                              <div className="flex min-w-0 items-center gap-3">
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 font-display text-[11px] font-semibold text-accent">
                                  {c.initials}
                                </span>
                                <div className="min-w-0">
                                  <p className="truncate font-display text-sm font-medium text-white">
                                    {c.name}
                                  </p>
                                  <p className="truncate text-[10px] uppercase tracking-wider text-white/50">
                                    {c.sector}
                                  </p>
                                </div>
                              </div>
                              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-white/35 transition-transform duration-300 group-hover/card:-translate-y-0.5 group-hover/card:translate-x-0.5 group-hover/card:text-accent" />
                            </Link>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  /* Collapsed architectural spine */
                  <div className="relative z-10 flex h-full w-full flex-col items-center justify-between py-8">
                    <span className="font-display text-sm font-medium tracking-widest text-accent/80">
                      {pad(i + 1)}
                    </span>

                    <div className="flex flex-col items-center gap-3">
                      <span className="whitespace-nowrap font-display text-2xl font-medium tracking-tight text-white/65 transition-colors duration-300 [writing-mode:vertical-rl] rotate-180 group-hover:text-white">
                        {ch.stage}
                      </span>
                    </div>

                    <div className="flex flex-col items-center gap-3">
                      <span className="font-display text-3xl font-medium tabular-nums text-white/25 transition-colors duration-300 group-hover:text-white/70">
                        {pad(ch.companies.length)}
                      </span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-white/50 transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-foreground">
                        <Plus className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Mobile / Tablet: Sleek Accordion Chapters */}
        <div className="mt-10 divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/10 bg-card/40 lg:hidden">
          {CHAPTERS.map((ch, i) => {
            const open = i === active;
            return (
              <div key={ch.stage}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-expanded={open}
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left"
                >
                  <div className="flex items-baseline gap-3.5">
                    <span className="font-display text-sm text-accent">{pad(i + 1)}</span>
                    <span className="font-display text-2xl font-medium text-white">{ch.stage}</span>
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                      {ch.tag}
                    </span>
                  </div>
                  <span
                    className={`font-display text-xl tabular-nums ${
                      open ? "text-accent" : "text-white/35"
                    }`}
                  >
                    {pad(ch.companies.length)}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      initial={reduce ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reduce ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-white/10 bg-white/[0.02] px-5 pb-6 pt-4">
                        <p className="text-sm leading-relaxed text-muted-foreground">{ch.thesis}</p>
                        <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                          {ch.companies.map((c) => (
                            <Link
                              key={c.id}
                              href={`/portfolio/${c.id}`}
                              className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 transition-colors hover:border-accent/50"
                            >
                              <div className="flex min-w-0 items-center gap-2.5">
                                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-accent/30 bg-accent/10 font-display text-[10px] font-semibold text-accent">
                                  {c.initials}
                                </span>
                                <span className="truncate font-display text-sm text-white">{c.name}</span>
                              </div>
                              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-accent" />
                            </Link>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
