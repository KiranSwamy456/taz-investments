"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "framer-motion";
import { getCompanyImage } from "@/lib/portfolioImages";
import { PORTFOLIO_COMPANIES, type PortfolioCompany } from "@/lib/portfolioData";

const N = PORTFOLIO_COMPANIES.length;
const STEP = 1 / (N - 1);
const PANEL_VW = 70;
const GAP_VW = 4;
const PAD_VW = 15;
const TOTAL_VW = PAD_VW * 2 + N * PANEL_VW + (N - 1) * GAP_VW;
const pad = (n: number) => String(n).padStart(2, "0");

function Panel({
  company,
  index,
  progress,
}: {
  company: PortfolioCompany;
  index: number;
  progress: MotionValue<number>;
}) {
  const c = index * STEP;
  const scale = useTransform(progress, [c - STEP, c, c + STEP], [0.86, 1, 0.86]);
  const opacity = useTransform(progress, [c - STEP, c, c + STEP], [0.3, 1, 0.3]);
  const imageX = useTransform(progress, [c - STEP, c + STEP], ["-9%", "9%"]);

  return (
    <motion.article
      className="relative grid h-[62svh] w-[70vw] shrink-0 grid-cols-[1.1fr_0.9fr] overflow-hidden border border-white/10 bg-card"
      style={{ scale, opacity }}
    >
      <div className="relative flex flex-col justify-between p-8 lg:p-12">
        <span
          aria-hidden
          className="pointer-events-none absolute -left-2 -top-6 select-none font-display text-[11rem] font-semibold leading-none text-white/[0.05] lg:text-[14rem]"
        >
          {pad(index + 1)}
        </span>

        <div className="relative">
          <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-accent lg:text-xs">
            {company.sector} · {company.stage} · {company.geo}
          </p>
          <h3 className="mt-5 font-display text-4xl font-medium leading-[1.02] text-white lg:text-6xl">
            {company.name}
          </h3>
          <p className="mt-5 max-w-lg font-display text-lg italic leading-snug text-white/90 lg:text-xl">
            {company.oneLiner}
          </p>
          <p className="mt-4 line-clamp-3 max-w-lg text-sm leading-relaxed text-muted-foreground lg:text-base">
            {company.descriptor}
          </p>
        </div>

        <div className="relative flex items-end justify-between gap-6">
          {company.meta[0] ? (
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-accent">{company.meta[0].label}</p>
              <p className="mt-1 line-clamp-2 max-w-xs text-sm text-white/80">{company.meta[0].value}</p>
            </div>
          ) : (
            <span />
          )}
          <Link
            href={`/portfolio/${company.id}`}
            className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-accent px-5 py-3 text-[11px] font-bold uppercase tracking-widest text-accent transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            Case study
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>

      <div className="relative overflow-hidden">
        <motion.div className="absolute -inset-x-[12%] inset-y-0" style={{ x: imageX }}>
          <Image src={getCompanyImage(company.sector)} alt="" fill sizes="45vw" className="object-cover" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-card via-card/25 to-transparent" />
        <span
          aria-hidden
          className="absolute bottom-5 right-6 font-display text-8xl font-semibold leading-none text-white/15"
        >
          {company.initials}
        </span>
      </div>
    </motion.article>
  );
}

function MobileCard({ company, index }: { company: PortfolioCompany; index: number }) {
  return (
    <motion.article
      className="overflow-hidden border border-white/10 bg-card"
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="relative h-44">
        <Image src={getCompanyImage(company.sector)} alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
        <span className="absolute left-5 top-4 font-display text-4xl font-semibold text-white/30">
          {pad(index + 1)}
        </span>
      </div>
      <div className="p-6">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent">
          {company.sector} · {company.stage}
        </p>
        <h3 className="mt-3 font-display text-3xl font-medium text-white">{company.name}</h3>
        <p className="mt-3 font-display text-base italic leading-snug text-white/90">{company.oneLiner}</p>
        <Link
          href={`/portfolio/${company.id}`}
          className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-accent"
        >
          Case study <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </motion.article>
  );
}

export function P2Reel() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0vw", `-${TOTAL_VW - 100}vw`]);
  const [active, setActive] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(Math.min(N - 1, Math.max(0, Math.round(v * (N - 1)))));
  });

  const current = PORTFOLIO_COMPANIES[active];

  return (
    <>
      {/* Desktop: vertical scroll drives a horizontal reel */}
      <div ref={ref} className="relative hidden md:block" style={{ height: `${N * 62 + 100}svh` }}>
        <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden">
          <div className="flex items-end justify-between px-[6vw] pb-8 pt-24">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.35em] text-accent">Portfolio reel</p>
              <h2 className="mt-3 font-display text-3xl font-medium text-white lg:text-5xl">
                Every company, one scroll.
              </h2>
            </div>
            <div className="text-right">
              <p className="font-display text-5xl font-medium tabular-nums text-white lg:text-6xl">
                {pad(active + 1)}
                <span className="text-2xl text-muted-foreground lg:text-3xl"> / {pad(N)}</span>
              </p>
              <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.25em] text-accent">{current.sector}</p>
            </div>
          </div>

          <motion.div className="flex w-max items-center" style={{ x, gap: `${GAP_VW}vw`, paddingInline: `${PAD_VW}vw` }}>
            {PORTFOLIO_COMPANIES.map((company, i) => (
              <Panel key={company.id} company={company} index={i} progress={scrollYProgress} />
            ))}
          </motion.div>

          <div className="mx-[6vw] mt-8 h-px bg-white/10">
            <motion.div className="h-full origin-left bg-accent" style={{ scaleX: scrollYProgress }} />
          </div>
        </div>
      </div>

      {/* Mobile: simple vertical stack */}
      <div className="px-6 py-16 md:hidden">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-accent">Portfolio reel</p>
        <h2 className="mt-3 font-display text-3xl font-medium text-white">Every company, one scroll.</h2>
        <div className="mt-10 space-y-6">
          {PORTFOLIO_COMPANIES.map((company, i) => (
            <MobileCard key={company.id} company={company} index={i} />
          ))}
        </div>
      </div>
    </>
  );
}
