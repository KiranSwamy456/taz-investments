"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { CRITERIA, type Criterion } from "@/components/sections/home-1/criteria";

const COUNT = CRITERIA.length;

const pad = (n: number) => String(n).padStart(2, "0");

function FunnelLayer({
  item,
  index,
  progress,
}: {
  item: Criterion;
  index: number;
  progress: MotionValue<number>;
}) {
  const lit = useTransform(progress, [index / COUNT, (index + 0.7) / COUNT], [0, 1]);
  const numberColor = useTransform(lit, [0, 1], ["hsl(0 0% 38%)", "hsl(43 60% 58%)"]);
  const contentOpacity = useTransform(lit, [0, 1], [0.45, 1]);

  const top = index;
  const bottom = index + 1;

  return (
    <li
      className="relative bg-card"
      style={{
        clipPath: `polygon(calc(var(--step) * ${top}) 0, calc(100% - var(--step) * ${top}) 0, calc(100% - var(--step) * ${bottom}) 100%, calc(var(--step) * ${bottom}) 100%)`,
        paddingInline: `calc(var(--step) * ${bottom} + 1.25rem)`,
      }}
    >
      <motion.div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(180deg,hsl(43_60%_58%/0.22),hsl(43_60%_58%/0.05))]"
        style={{ opacity: lit }}
      />
      <motion.div aria-hidden className="absolute inset-x-0 top-0 h-px bg-accent" style={{ opacity: lit }} />

      <motion.div
        className="relative grid gap-2 py-6 lg:grid-cols-[3.5rem_minmax(0,15rem)_minmax(0,1fr)] lg:items-center lg:gap-8 lg:py-7"
        style={{ opacity: contentOpacity }}
      >
        <motion.span
          className="font-display text-3xl font-medium tabular-nums md:text-4xl"
          style={{ color: numberColor }}
        >
          {pad(index + 1)}
        </motion.span>
        <div>
          <span className="block text-[10px] font-bold uppercase tracking-widest text-accent md:text-xs">
            {item.label}
          </span>
          <p className="mt-1 font-display text-lg font-medium leading-snug text-white md:text-xl">
            {item.headline}
          </p>
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
          {item.items.join(" · ")}
          {item.note && <span className="italic"> — {item.note}</span>}
        </p>
      </motion.div>
    </li>
  );
}

export function CriteriaFunnel() {
  const listRef = useRef<HTMLOListElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 75%", "end 55%"],
  });

  return (
    <section
      data-scroll-tone
      className="relative overflow-hidden border-t border-border px-6 py-20 md:px-12 md:py-28"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-[36rem] w-[60rem] -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,hsl(43_60%_58%/0.10),transparent_65%)]"
      />

      <div className="relative mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="mb-4 block text-xs font-bold uppercase tracking-widest text-accent">
            Investment Criteria
          </span>
          <h2 className="font-display text-3xl font-medium text-white md:text-4xl">
            Every deal passes six filters.
          </h2>
          <p className="mt-4 text-base text-muted-foreground md:text-lg">
            Scroll to run an opportunity through the funnel — what reaches the bottom is what we back.
          </p>
        </div>

        <ol
          ref={listRef}
          className="mt-12 space-y-1.5 [--step:1.25%] md:mt-16 md:[--step:2.5%] lg:[--step:3.5%]"
        >
          {CRITERIA.map((item, i) => (
            <FunnelLayer key={item.label} item={item} index={i} progress={scrollYProgress} />
          ))}
        </ol>

        <div className="flex flex-col items-center">
          <div className="relative h-20 w-px bg-gradient-to-b from-accent/70 to-accent/0">
            {!reduceMotion && (
              <motion.span
                aria-hidden
                className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-accent shadow-[0_0_12px_hsl(43_60%_58%)]"
                animate={{ y: [0, 72], opacity: [0, 1, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeIn" }}
              />
            )}
          </div>
          <Link
            href="/thesis"
            className="group mt-2 inline-flex min-h-11 items-center gap-3 rounded-full border border-accent bg-accent px-7 py-3 text-xs font-bold uppercase tracking-widest text-accent-foreground transition-colors hover:bg-transparent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background md:text-sm"
          >
            Your company — Raise with us
            <span aria-hidden className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </Link>
          <p className="mt-4 text-center text-sm text-muted-foreground">
            Passed all six? We&apos;d like to hear from you.
          </p>
        </div>
      </div>
    </section>
  );
}
