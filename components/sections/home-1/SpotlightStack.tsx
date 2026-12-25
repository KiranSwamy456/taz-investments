"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { SPOTLIGHTS, type Spotlight } from "@/components/sections/home-1/spotlights";

const COUNT = SPOTLIGHTS.length;
const pad = (n: number) => String(n).padStart(2, "0");
const round = (n: number) => Math.round(n * 100) / 100;

const GAUGE_SWEEPS = [0.78, 0.64, 0.88] as const;
const START_DEG = -210;
const TOTAL_DEG = 240;
const R = 42;
const CX = 52;
const CY = 52;

function polar(deg: number, radius = R) {
  const rad = (deg * Math.PI) / 180;
  return { x: round(CX + radius * Math.cos(rad)), y: round(CY + radius * Math.sin(rad)) };
}

function arcPath(fraction: number) {
  const endDeg = START_DEG + TOTAL_DEG * fraction;
  const start = polar(START_DEG);
  const end = polar(endDeg);
  const largeArc = TOTAL_DEG * fraction > 180 ? 1 : 0;
  return `M ${start.x} ${start.y} A ${R} ${R} 0 ${largeArc} 1 ${end.x} ${end.y}`;
}

const TRACK_D = arcPath(1);
const GAUGE_TICKS = Array.from({ length: 13 }, (_, i) => {
  const deg = START_DEG + (TOTAL_DEG / 12) * i;
  const inner = polar(deg, R + 4);
  const outer = polar(deg, i % 3 === 0 ? R + 8 : R + 6);
  return { inner, outer, major: i % 3 === 0 };
});

function MetricGauge({
  value,
  label,
  slot,
  reduce,
}: {
  value: string;
  label: string;
  slot: number;
  reduce: boolean;
}) {
  const sweep = GAUGE_SWEEPS[slot % GAUGE_SWEEPS.length];
  const activeD = arcPath(sweep);
  const tip = polar(START_DEG + TOTAL_DEG * sweep);

  return (
    <motion.div
      className="group/gauge flex flex-col items-center text-center"
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, delay: slot * 0.14, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="relative h-24 w-24 sm:h-28 sm:w-28">
        <svg viewBox="0 0 104 96" className="h-full w-full overflow-visible" fill="none" aria-hidden>
          {GAUGE_TICKS.map((t, i) => (
            <line
              key={i}
              x1={t.inner.x}
              y1={t.inner.y}
              x2={t.outer.x}
              y2={t.outer.y}
              stroke={t.major ? "hsl(43 60% 58% / 0.5)" : "hsl(0 0% 100% / 0.16)"}
              strokeWidth={t.major ? 1.2 : 0.9}
              strokeLinecap="round"
            />
          ))}

          <path
            d={TRACK_D}
            stroke="hsl(0 0% 100% / 0.12)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          <motion.path
            d={activeD}
            stroke="hsl(43 60% 58%)"
            strokeWidth="2.75"
            strokeLinecap="round"
            initial={{ pathLength: reduce ? 1 : 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 1.15, delay: 0.18 + slot * 0.16, ease: [0.22, 1, 0.36, 1] }}
          />

          <motion.circle
            cx={tip.x}
            cy={tip.y}
            r="3.2"
            fill="hsl(43 60% 58%)"
            initial={{ opacity: reduce ? 1 : 0, scale: reduce ? 1 : 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: 1.05 + slot * 0.16, duration: 0.35 }}
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
          />
          {!reduce && (
            <motion.circle
              cx={tip.x}
              cy={tip.y}
              r="3.2"
              stroke="hsl(43 60% 58%)"
              strokeWidth="1"
              animate={{ r: [3.2, 8], opacity: [0.65, 0] }}
              transition={{ duration: 2.2, delay: 1.3 + slot * 0.3, repeat: Infinity, ease: "easeOut" }}
            />
          )}
        </svg>

        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center pt-2">
          <dd className="font-display text-xl font-semibold leading-none tracking-tight text-white transition-colors group-hover/gauge:text-accent sm:text-2xl">
            {value}
          </dd>
        </div>
      </div>

      <dt className="-mt-1 max-w-[9rem] text-[9px] font-bold uppercase leading-snug tracking-[0.18em] text-muted-foreground sm:text-[10px]">
        {label}
      </dt>
    </motion.div>
  );
}

function StackCard({
  item,
  index,
  progress,
  stacked,
  reduce,
}: {
  item: Spotlight;
  index: number;
  progress: MotionValue<number>;
  stacked: boolean;
  reduce: boolean;
}) {
  const targetScale = 1 - (COUNT - 1 - index) * 0.05;
  const scale = useTransform(progress, [index / COUNT, 1], [1, targetScale]);
  const dim = useTransform(progress, [index / COUNT, 1], [0, (COUNT - 1 - index) * 0.25]);
  const imageScale = useTransform(progress, [index / COUNT, (index + 1) / COUNT], [1.15, 1]);

  return (
    <div className="md:sticky" style={{ top: `calc(6rem + ${index * 1.75}rem)` }}>
      <motion.article
        className="relative grid origin-top overflow-hidden border border-border bg-card shadow-[0_-24px_60px_-20px_rgb(0_0_0/0.6)] md:min-h-[30rem] md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.95fr)]"
        style={{ scale: stacked ? scale : 1 }}
      >
        <div className="relative order-2 flex flex-col p-6 md:order-1 md:p-10 lg:p-12">
          <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.25em] md:text-xs">
            <span className="text-accent">
              {pad(index + 1)} <span className="text-muted-foreground">/ {pad(COUNT)}</span>
            </span>
            <span className="text-muted-foreground">{item.tags[0]}</span>
          </div>

          <h3 className="mt-7 font-display text-4xl font-medium text-white md:text-5xl">{item.name}</h3>
          <p className="mt-2 text-[10px] font-bold uppercase tracking-widest text-muted-foreground md:text-xs">
            {item.tags.slice(1).join(" · ")}
          </p>

          <p className="mt-5 font-display text-lg leading-snug text-white/90 md:text-xl">{item.headline}</p>
          <p className="mt-3.5 text-sm leading-relaxed text-muted-foreground md:text-base">{item.body}</p>

          <div className="mt-auto pt-8">
            <dl className="grid grid-cols-3 gap-2 border-y border-border/80 py-5 sm:gap-4">
              {item.metrics.map((m, j) => (
                <MetricGauge key={m.label} value={m.value} label={m.label} slot={j} reduce={reduce} />
              ))}
            </dl>
            <Link
              href={`/portfolio/${item.slug}`}
              className="group mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white transition-colors hover:text-accent"
            >
              Read case study
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        <div className="relative order-1 h-56 overflow-hidden sm:h-72 md:order-2 md:h-auto">
          <motion.div className="absolute inset-0" style={{ scale: imageScale }}>
            <Image src={item.image} alt="" fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover" />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent md:bg-gradient-to-r md:from-card md:via-card/10" />
          <span
            aria-hidden
            className="absolute bottom-4 right-5 font-display text-7xl font-semibold leading-none text-white/10 md:bottom-6 md:right-8 md:text-9xl"
          >
            {item.initials}
          </span>
        </div>

        <motion.div aria-hidden className="pointer-events-none absolute inset-0 bg-black" style={{ opacity: stacked ? dim : 0 }} />
      </motion.article>
    </div>
  );
}

export function SpotlightStack() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const reduce = useReducedMotion() ?? false;
  const [stacked, setStacked] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setStacked(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <section className="relative border-t border-border px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-accent">Portfolio spotlight</span>
          <h2 className="mt-4 font-display text-3xl font-medium leading-tight text-white md:text-5xl">
            Backed early. Built to last.
          </h2>
          <p className="mt-5 text-base text-muted-foreground md:text-lg">
            Three of our most recent companies — and what they&apos;re building.
          </p>
        </div>

        <div ref={ref} className="mt-12 flex flex-col gap-6 md:mt-16 md:gap-[12vh]">
          {SPOTLIGHTS.map((item, i) => (
            <StackCard
              key={item.slug}
              item={item}
              index={i}
              progress={scrollYProgress}
              stacked={stacked}
              reduce={reduce}
            />
          ))}
        </div>

        <div className="mt-12 flex justify-center md:mt-16">
          <Link
            href="/portfolio"
            className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-accent px-7 py-3 text-xs font-bold uppercase tracking-widest text-accent transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            See the full portfolio
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
