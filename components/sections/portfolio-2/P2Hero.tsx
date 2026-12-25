"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  AnimatePresence,
  animate,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { PORTFOLIO_COMPANIES, PORTFOLIO_SECTORS, PORTFOLIO_STAGES } from "@/lib/portfolioData";

const EASE = [0.22, 1, 0.36, 1] as const;
const N = PORTFOLIO_COMPANIES.length;
const ROW = 58;
const pad = (n: number) => String(n).padStart(2, "0");

function Reveal({ children, delay = 0, reduce }: { children: React.ReactNode; delay?: number; reduce: boolean }) {
  return (
    <span className="inline-block overflow-hidden pb-[0.14em] align-bottom">
      <motion.span
        className="inline-block"
        initial={reduce ? false : { y: "112%" }}
        animate={{ y: 0 }}
        transition={{ duration: 1.05, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

function CountUp({ to, delay = 0 }: { to: number; delay?: number }) {
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (reduce) {
      setN(to);
      return;
    }
    const controls = animate(0, to, { duration: 1.8, delay, ease: EASE, onUpdate: (v) => setN(Math.round(v)) });
    return () => controls.stop();
  }, [to, delay, reduce]);
  return <>{pad(n)}</>;
}

/** Shortest signed distance on a ring of N items. */
function ringOffset(i: number, active: number) {
  let d = i - active;
  if (d > N / 2) d -= N;
  if (d < -N / 2) d += N;
  return d;
}

function CompanyWheel({ reduce }: { reduce: boolean }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const company = PORTFOLIO_COMPANIES[active];

  useEffect(() => {
    if (paused || reduce) return;
    const t = setInterval(() => setActive((a) => (a + 1) % N), 2800);
    return () => clearInterval(t);
  }, [paused, reduce]);

  return (
    <motion.div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      initial={reduce ? false : { opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.6, ease: EASE }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-10 rounded-full bg-[radial-gradient(circle,hsl(43_60%_58%/0.14),transparent_65%)] blur-2xl"
      />

      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md">
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <span className="flex items-center gap-2.5 text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            Portfolio index
          </span>
          <span className="font-display text-sm tabular-nums text-white">
            {pad(active + 1)}
            <span className="text-muted-foreground"> / {pad(N)}</span>
          </span>
        </div>

        {/* 3D wheel */}
        <div
          className="relative h-[17rem] [mask-image:linear-gradient(to_bottom,transparent,black_30%,black_70%,transparent)] [perspective:900px]"
          role="listbox"
          aria-label="Portfolio companies"
        >
          <div aria-hidden className="absolute inset-x-6 top-1/2 h-[58px] -translate-y-1/2 rounded-lg border border-accent/25 bg-accent/[0.06]" />
          {PORTFOLIO_COMPANIES.map((c, i) => {
            const d = ringOffset(i, active);
            const abs = Math.abs(d);
            return (
              <motion.button
                key={c.id}
                type="button"
                role="option"
                aria-selected={d === 0}
                tabIndex={abs > 2 ? -1 : 0}
                onClick={() => setActive(i)}
                className="absolute inset-x-0 top-1/2 -mt-[29px] flex h-[58px] cursor-pointer items-center justify-between px-10 text-left [transform-style:preserve-3d]"
                initial={false}
                animate={{
                  y: d * ROW,
                  rotateX: d * -24,
                  scale: 1 - Math.min(abs, 3) * 0.07,
                  opacity: abs > 3 ? 0 : 1 - abs * 0.3,
                }}
                transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 140, damping: 22 }}
                style={{ pointerEvents: abs > 2 ? "none" : "auto" }}
              >
                <span
                  className={`font-display text-2xl font-medium tracking-tight transition-colors duration-300 md:text-3xl ${
                    d === 0 ? "text-white" : "text-white/50 hover:text-white/80"
                  }`}
                >
                  {c.name}
                </span>
                <span
                  className={`text-[10px] font-bold uppercase tracking-[0.2em] transition-colors duration-300 ${
                    d === 0 ? "text-accent" : "text-white/25"
                  }`}
                >
                  {c.initials}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* active detail */}
        <div className="relative min-h-[9.5rem] border-t border-white/10 px-6 py-5">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={company.id}
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: EASE }}
            >
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-accent">
                {company.sector} · {company.stage} · {company.geo}
              </p>
              <p className="mt-3 line-clamp-2 font-display text-base italic leading-snug text-white/90 md:text-lg">
                {company.oneLiner}
              </p>
              <Link
                href={`/portfolio/${company.id}`}
                className="group mt-4 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-white transition-colors hover:text-accent"
              >
                Open case study
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* autoplay progress */}
        <div className="h-px bg-white/10">
          <motion.div
            key={`${active}-${paused}`}
            className="h-full origin-left bg-accent"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: paused || reduce ? 0 : 1 }}
            transition={{ duration: paused || reduce ? 0 : 2.8, ease: "linear" }}
          />
        </div>
      </div>
    </motion.div>
  );
}

export function P2Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  const stats = [
    { value: PORTFOLIO_COMPANIES.length, label: "Companies" },
    { value: PORTFOLIO_SECTORS.length, label: "Sectors" },
    { value: PORTFOLIO_STAGES.length, label: "Stages" },
  ];

  return (
    <section ref={ref} className="relative flex min-h-[100svh] items-center overflow-hidden px-6 pb-20 pt-32 md:px-12">
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -left-48 top-0 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,hsl(43_60%_58%/0.18),transparent_65%)] blur-3xl"
        animate={reduce ? undefined : { x: [0, 80, 0], y: [0, 40, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(hsl(0_0%_100%/0.035)_1px,transparent_1px),linear-gradient(90deg,hsl(0_0%_100%/0.035)_1px,transparent_1px)] bg-[size:80px_80px] [mask-image:radial-gradient(ellipse_at_60%_45%,black_10%,transparent_70%)]"
      />

      <motion.div
        className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16"
        style={reduce ? undefined : { y: contentY, opacity: contentOpacity }}
      >
        <div>
          <motion.p
            className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.35em] text-accent"
            initial={reduce ? false : { opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <span aria-hidden className="h-px w-10 bg-accent" />
            The portfolio
          </motion.p>

          <h1 className="mt-6 font-display text-[clamp(3.4rem,8vw,7.5rem)] font-semibold leading-[0.9] tracking-tight text-white">
            <Reveal reduce={reduce} delay={0.1}>
              Proof of
            </Reveal>
            <br />
            <Reveal reduce={reduce} delay={0.25}>
              <span className="bg-gradient-to-r from-accent via-[hsl(43_70%_82%)] to-accent bg-[length:200%_auto] bg-clip-text text-transparent [animation:p2-shine_6s_linear_infinite]">
                thesis.
              </span>
            </Reveal>
          </h1>

          <motion.p
            className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5, ease: EASE }}
          >
            Every company here was backed early, backed with conviction, and backed with more than a cheque. These
            are founders building industries — not just businesses.
          </motion.p>

          <motion.dl
            className="mt-10 grid max-w-md grid-cols-3 divide-x divide-white/10 border-y border-white/10"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.7, ease: EASE }}
          >
            {stats.map((s, i) => (
              <div key={s.label} className="flex flex-col-reverse px-5 py-5 first:pl-0">
                <dt className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.25em] text-muted-foreground">
                  {s.label}
                </dt>
                <dd className="font-display text-4xl font-medium tabular-nums text-white md:text-5xl">
                  <CountUp to={s.value} delay={0.8 + i * 0.15} />
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <CompanyWheel reduce={reduce} />
      </motion.div>
    </section>
  );
}
