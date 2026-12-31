"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import type { CaseStudy, CaseStudySection } from "@/lib/caseStudiesData";
import type { PortfolioCompany } from "@/lib/portfolioData";
import type { CaseInsights } from "@/lib/caseStudyInsights";
import { P2Dashboard } from "@/components/sections/portfolio-2/P2Dashboard";

const EASE = [0.22, 1, 0.36, 1] as const;
const pad = (n: number) => String(n).padStart(2, "0");

export type NextStory = { slug: string; name: string; sector: string; image: string };

/* ------------------------------------------------------------------ helpers */

function chapterLabel(title: string) {
  if (/^why/i.test(title)) return "Why we backed them";
  return title;
}

function splitCopy(body: string) {
  const sentences = body.split(/(?<=[.!?]["')\]]?)\s+(?=[A-Z0-9"'(])/).map((s) => s.trim()).filter(Boolean);
  const [lead, ...rest] = sentences;
  const paragraphs: string[] = [];
  for (let i = 0; i < rest.length; i += 2) paragraphs.push(rest.slice(i, i + 2).join(" "));
  return { lead: lead ?? body, paragraphs };
}

/* ------------------------------------------------------------ scroll words */

function Word({
  word,
  index,
  count,
  progress,
  reduce,
}: {
  word: string;
  index: number;
  count: number;
  progress: MotionValue<number>;
  reduce: boolean;
}) {
  const start = index / count;
  const end = Math.min(1, start + 1.6 / count);
  const opacity = useTransform(progress, [start, end], [0.16, 1]);
  return (
    <motion.span className="mr-[0.26em] inline-block" style={reduce ? undefined : { opacity }}>
      {word}
    </motion.span>
  );
}

function ScrollWords({ text, reduce, className }: { text: string; reduce: boolean; className: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.55"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className={`relative ${className}`}>
      {words.map((w, i) => (
        <Word key={`${w}-${i}`} word={w} index={i} count={words.length} progress={scrollYProgress} reduce={reduce} />
      ))}
    </p>
  );
}

/* -------------------------------------------------------------------- hero */

function Hero({
  study,
  company,
  reduce,
  basePath,
}: {
  study: CaseStudy;
  company?: PortfolioCompany;
  reduce: boolean;
  basePath: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.28]);
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-8%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const nameWords = study.name.split(" ");
  const facts = (company?.meta ?? []).slice(0, 3);

  return (
    <section ref={ref} className="relative flex min-h-[100svh] items-end overflow-hidden px-6 pb-14 pt-36 md:px-12 md:pb-20">
      <motion.div
        aria-hidden
        className="absolute inset-0"
        initial={reduce ? false : { clipPath: "inset(0 0 100% 0)" }}
        animate={{ clipPath: "inset(0 0 0% 0)" }}
        transition={{ duration: 1.4, ease: EASE }}
      >
        <motion.div className="absolute inset-0" style={reduce ? undefined : { scale: imageScale, y: imageY }}>
          <Image src={study.image} alt="" fill priority sizes="100vw" className="object-cover" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/40 to-transparent" />
      </motion.div>

      <motion.div
        aria-hidden
        className="pointer-events-none absolute -left-32 bottom-0 h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle,hsl(43_60%_58%/0.22),transparent_65%)] blur-3xl"
        animate={reduce ? undefined : { x: [0, 60, 0], y: [0, -40, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        initial={reduce ? false : { opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.5, ease: EASE }}
        className="absolute left-6 top-28 z-20 md:left-12 md:top-32"
      >
        <Link
          href={basePath}
          className="group inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-background/40 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.25em] text-white/80 backdrop-blur-md transition-colors hover:border-accent hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
          All companies
        </Link>
      </motion.div>

      {/* rotating seal */}
      <motion.div
        aria-hidden
        className="absolute right-6 top-28 z-10 hidden md:right-12 md:top-32 md:block"
        initial={reduce ? false : { opacity: 0, scale: 0.6, rotate: -40 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 1.2, delay: 0.7, ease: EASE }}
      >
        <div className="relative h-36 w-36">
          <svg viewBox="0 0 140 140" className="absolute inset-0 animate-spin [animation-duration:26s]">
            <defs>
              <path id="p2s-ring" d="M70,70 m-56,0 a56,56 0 1,1 112,0 a56,56 0 1,1 -112,0" />
            </defs>
            <text className="fill-white/60 text-[10px] font-bold uppercase" letterSpacing="3">
              <textPath href="#p2s-ring" textLength="346" lengthAdjust="spacing">
                Backed early · Backed with conviction ·
              </textPath>
            </text>
          </svg>
          <div className="absolute inset-[22px] flex items-center justify-center rounded-full border border-accent/50 bg-accent/10 font-display text-3xl font-semibold text-accent backdrop-blur-sm">
            {study.initials}
          </div>
        </div>
      </motion.div>

      <motion.div
        className="relative z-10 mx-auto w-full max-w-7xl"
        style={reduce ? undefined : { y: contentY, opacity: contentOpacity }}
      >
        <motion.div
          className="flex flex-wrap items-center gap-2.5"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
        >
          {[study.sector, study.stage, study.geo].map((t) => (
            <span
              key={t}
              className="rounded-full border border-accent/40 bg-accent/10 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-accent backdrop-blur-sm"
            >
              {t}
            </span>
          ))}
        </motion.div>

        <h1 className="mt-6 font-display text-[clamp(3.2rem,11vw,10.5rem)] font-semibold leading-[0.9] tracking-tight text-white">
          {nameWords.map((w, i) => (
            <span key={`${w}-${i}`} className="mr-[0.22em] inline-block overflow-hidden pb-[0.14em] align-bottom">
              <motion.span
                className="inline-block"
                initial={reduce ? false : { y: "115%", rotate: 4 }}
                animate={{ y: 0, rotate: 0 }}
                transition={{ duration: 1.1, delay: 0.35 + i * 0.12, ease: EASE }}
              >
                {w}
              </motion.span>
            </span>
          ))}
        </h1>

        {company?.oneLiner && (
          <motion.p
            className="mt-6 max-w-2xl font-display text-xl italic leading-snug text-white/90 md:text-3xl"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.9, ease: EASE }}
          >
            {company.oneLiner}
          </motion.p>
        )}

        {facts.length > 0 && (
          <motion.dl
            className="mt-10 grid max-w-4xl gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:auto-cols-fr sm:grid-flow-col"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.1, ease: EASE }}
          >
            {facts.map((f) => (
              <div key={f.label} className="bg-background/70 p-4 backdrop-blur-md md:p-5">
                <dt className="text-[10px] font-bold uppercase tracking-[0.22em] text-accent">{f.label}</dt>
                <dd className="mt-1.5 line-clamp-3 text-sm leading-snug text-white/85">{f.value}</dd>
              </div>
            ))}
          </motion.dl>
        )}
      </motion.div>

      <div aria-hidden className="absolute bottom-6 right-6 hidden items-center gap-3 md:flex md:right-12">
        <span className="text-[10px] font-bold uppercase tracking-[0.35em] text-white/50">Read the story</span>
        <span className="relative h-10 w-px overflow-hidden bg-white/20">
          <motion.span
            className="absolute inset-x-0 top-0 h-4 bg-accent"
            animate={reduce ? undefined : { y: [-16, 40] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- chapter */

function Chapter({
  chapter,
  index,
  total,
  onActive,
  reduce,
}: {
  chapter: CaseStudySection;
  index: number;
  total: number;
  onActive: (i: number) => void;
  reduce: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { margin: "-45% 0px -50% 0px" });
  useEffect(() => {
    if (inView) onActive(index);
  }, [inView, index, onActive]);

  const { lead, paragraphs } = splitCopy(chapter.body);
  const highlight = /^why/i.test(chapter.title);
  const leadClass =
    lead.length > 220
      ? "font-display text-2xl font-medium leading-snug text-white md:text-4xl"
      : "font-display text-3xl font-medium leading-tight text-white md:text-5xl";

  return (
    <article ref={ref} id={`chapter-${index}`} className="relative scroll-mt-28">
      <div
        className={
          highlight
            ? "relative overflow-hidden rounded-3xl border border-accent/30 bg-gradient-to-br from-accent/[0.10] via-accent/[0.03] to-transparent p-7 md:p-14"
            : "relative"
        }
      >
        {highlight && (
          <motion.div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,hsl(43_60%_58%/0.28),transparent_65%)] blur-2xl"
            animate={reduce ? undefined : { scale: [1, 1.25, 1], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
        )}

        <span
          aria-hidden
          className="pointer-events-none absolute -top-10 right-0 select-none font-display text-[9rem] font-semibold leading-none text-transparent [-webkit-text-stroke:1px_hsl(0_0%_100%/0.09)] md:-top-16 md:text-[15rem]"
        >
          {pad(index + 1)}
        </span>

        <div className="relative">
          <motion.p
            className="flex flex-wrap items-center gap-x-3 gap-y-2 whitespace-nowrap text-[11px] font-bold uppercase tracking-[0.3em] text-accent"
            initial={reduce ? false : { opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <span className="h-px w-8 bg-accent" />
            Chapter {pad(index + 1)} / {pad(total)}
            {highlight && (
              <span className="rounded-full border border-accent/50 bg-accent/10 px-2.5 py-0.5 text-[9px] tracking-[0.2em]">
                The thesis
              </span>
            )}
          </motion.p>

          <motion.h2
            className="mt-4 overflow-hidden pb-[0.2em]"
            initial={reduce ? false : "hidden"}
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
          >
            <motion.span
              className="inline-block font-display text-xl font-semibold uppercase tracking-[0.12em] text-white/60 md:text-2xl"
              variants={{
                hidden: { y: "120%" },
                show: { y: 0, transition: { duration: 0.9, ease: EASE } },
              }}
            >
              {chapterLabel(chapter.title)}
            </motion.span>
          </motion.h2>

          <ScrollWords text={lead} reduce={reduce} className={`mt-8 max-w-4xl ${leadClass}`} />

          {paragraphs.length > 0 && (
            <div className="relative mt-10 max-w-2xl pl-6 md:mt-14 md:pl-9">
              <motion.span
                aria-hidden
                className="absolute inset-y-0 left-0 w-px origin-top bg-gradient-to-b from-accent via-accent/40 to-transparent"
                initial={reduce ? false : { scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 1.2, ease: EASE }}
              />
              <div className="space-y-5">
                {paragraphs.map((p, i) => (
                  <motion.p
                    key={i}
                    className="text-base leading-[1.8] text-white/70 md:text-lg"
                    initial={reduce ? false : { opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.8, delay: i * 0.08, ease: EASE }}
                  >
                    {p}
                  </motion.p>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

/* --------------------------------------------------------------- main body */

function Body({ study, reduce }: { study: CaseStudy; reduce: boolean }) {
  const railRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const onActive = useCallback((i: number) => setActive(i), []);
  const { scrollYProgress } = useScroll({ target: railRef, offset: ["start 0.55", "end 0.55"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });

  return (
    <section className="relative px-6 py-24 md:px-12 md:py-32">
      <div ref={railRef} className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[15rem_1fr] lg:gap-20">
        {/* sticky chapter rail */}
        <aside className="hidden lg:block">
          <nav aria-label="Story chapters" className="sticky top-36">
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground">The story</p>
            <div className="relative mt-6">
              <span aria-hidden className="absolute bottom-2 left-[7px] top-2 w-px bg-white/10" />
              <motion.span
                aria-hidden
                className="absolute bottom-2 left-[7px] top-2 w-px origin-top bg-accent"
                style={{ scaleY: reduce ? 1 : fill }}
              />
              <ol className="relative space-y-7">
                {study.sections.map((s, i) => {
                  const on = i === active;
                  const done = i < active;
                  return (
                    <li key={s.title}>
                      <a href={`#chapter-${i}`} className="group flex items-start gap-4">
                        <span
                          className={`relative mt-1 flex h-[15px] w-[15px] shrink-0 items-center justify-center rounded-full border transition-colors duration-500 ${
                            on || done ? "border-accent bg-background" : "border-white/25 bg-background"
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full transition-all duration-500 ${
                              on ? "scale-125 bg-accent" : done ? "bg-accent/70" : "bg-transparent"
                            }`}
                          />
                          {on && !reduce && (
                            <span className="absolute inset-[-5px] animate-ping rounded-full border border-accent/50 [animation-duration:2.4s]" />
                          )}
                        </span>
                        <span>
                          <span
                            className={`block text-[10px] font-bold uppercase tracking-[0.25em] transition-colors duration-500 ${
                              on ? "text-accent" : "text-white/30"
                            }`}
                          >
                            {pad(i + 1)}
                          </span>
                          <span
                            className={`mt-0.5 block text-sm leading-snug transition-colors duration-500 group-hover:text-white ${
                              on ? "text-white" : "text-white/45"
                            }`}
                          >
                            {chapterLabel(s.title)}
                          </span>
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ol>
            </div>
          </nav>
        </aside>

        <div className="min-w-0 space-y-28 md:space-y-44">
          {study.sections.map((s, i) => (
            <Chapter
              key={s.title}
              chapter={s}
              index={i}
              total={study.sections.length}
              onActive={onActive}
              reduce={reduce}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------- metrics/quote */

function Highlights({ study, reduce }: { study: CaseStudy; reduce: boolean }) {
  const metrics: NonNullable<CaseStudy["metrics"]> = [];
  if (!study.quote) return null;
  return (
    <section className="relative overflow-hidden border-y border-white/10 px-6 py-24 md:px-12 md:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,hsl(43_60%_58%/0.14),transparent_65%)]"
      />
      <div className="relative mx-auto max-w-6xl">
        {metrics.length > 0 && (
          <dl className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {metrics.map((m, i) => (
              <motion.div
                key={m.label}
                className="border-t border-accent/40 pt-6"
                initial={reduce ? false : { opacity: 0, y: 40, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.8, delay: i * 0.12, ease: EASE }}
              >
                <dd className="font-display text-6xl font-medium text-accent md:text-7xl">{m.value}</dd>
                <dt className="mt-3 text-xs font-bold uppercase tracking-[0.22em] text-white/60">{m.label}</dt>
              </motion.div>
            ))}
          </dl>
        )}
        {study.quote && (
          <motion.blockquote
            className={`${metrics.length > 0 ? "mt-20" : ""} max-w-4xl font-display text-3xl italic leading-snug text-white md:text-5xl`}
            initial={reduce ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1, ease: EASE }}
          >
            <span className="mr-2 text-accent">&ldquo;</span>
            {study.quote}
            <span className="ml-1 text-accent">&rdquo;</span>
          </motion.blockquote>
        )}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- next + cta */

function Outro({
  study,
  next,
  reduce,
  basePath,
}: {
  study: CaseStudy;
  next: NextStory;
  reduce: boolean;
  basePath: string;
}) {
  return (
    <>
      <section className="relative overflow-hidden px-6 py-28 text-center md:px-12 md:py-40">
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="absolute left-1/2 top-1/2 block h-[20rem] w-[20rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/30 md:h-[32rem] md:w-[32rem]"
              animate={reduce ? { scale: 1 + i * 0.5, opacity: 0.2 } : { scale: [0.5, 2.1], opacity: [0.5, 0] }}
              transition={{ duration: 8, delay: i * 2.6, repeat: Infinity, ease: "easeOut" }}
            />
          ))}
        </div>
        <div className="relative mx-auto max-w-3xl">
          <motion.p
            className="text-xs font-bold uppercase tracking-[0.35em] text-accent"
            initial={reduce ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            Your turn
          </motion.p>
          <motion.h2
            className="mt-5 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-white md:text-6xl"
            initial={reduce ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
          >
            {study.cta}
          </motion.h2>
          <motion.div
            className="mt-10 flex justify-center"
            initial={reduce ? false : { opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3, ease: EASE }}
          >
            <Link
              href="/contact"
              className="group inline-flex min-h-14 items-center gap-3 rounded-full bg-accent px-9 py-4 text-sm font-bold uppercase tracking-widest text-accent-foreground transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              Share your deck
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1.5" />
            </Link>
          </motion.div>
        </div>
      </section>

      <Link
        href={`${basePath}/${next.slug}`}
        className="group relative block overflow-hidden border-t border-white/10 px-6 py-24 md:px-12 md:py-36"
      >
        <Image
          src={next.image}
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-30 transition-all duration-[1400ms] ease-out group-hover:scale-110 group-hover:opacity-50"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/40" />
        <div className="relative mx-auto flex max-w-7xl items-end justify-between gap-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.35em] text-accent">Next story · {next.sector}</p>
            <p className="mt-4 font-display text-5xl font-semibold leading-none tracking-tight text-white transition-transform duration-700 group-hover:translate-x-3 md:text-8xl">
              {next.name}
            </p>
          </div>
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/30 text-white transition-all duration-500 group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-foreground md:h-20 md:w-20">
            <ArrowUpRight className="h-6 w-6 md:h-8 md:w-8" />
          </span>
        </div>
      </Link>
    </>
  );
}

/* -------------------------------------------------------------------- root */

export function P2Story({
  study,
  insights,
  company,
  next,
  basePath = "/portfolio-2",
}: {
  study: CaseStudy;
  insights: CaseInsights;
  company?: PortfolioCompany;
  next: NextStory;
  basePath?: string;
}) {
  const reduce = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });

  return (
    <>
      <motion.div
        aria-hidden
        className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-accent via-white to-accent"
        style={{ scaleX: progress }}
      />
      <Hero study={study} company={company} reduce={reduce} basePath={basePath} />
      <P2Dashboard study={study} data={insights} reduce={reduce} />
      <Body study={study} reduce={reduce} />
      <Highlights study={study} reduce={reduce} />
      <Outro study={study} next={next} reduce={reduce} basePath={basePath} />
    </>
  );
}
