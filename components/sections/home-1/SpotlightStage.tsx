"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { SPOTLIGHTS } from "@/components/sections/home-1/spotlights";

export type StageItem = {
  slug: string;
  name: string;
  tags: string[];
  headline: string;
  body: string;
  image: string;
  href?: string;
  /** Short, big gold figures (preferred when available). */
  metrics?: { value: string; label: string }[];
  /** Longer label / value facts, shown when there are no short metrics. */
  facts?: { label: string; value: string }[];
};

type SpotlightStageProps = {
  items?: readonly StageItem[];
  autoplay?: boolean;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  showPortfolioLink?: boolean;
  /** Hide the built-in heading when a parent section already provides one. */
  showHeader?: boolean;
  /** Show only this many rows at first, with a toggle to reveal the rest. */
  initialLimit?: number;
};

const CYCLE_MS = 7000;
const EASE = [0.22, 1, 0.36, 1] as const;
const pad = (n: number) => String(n).padStart(2, "0");

export function SpotlightStage({
  items = SPOTLIGHTS,
  autoplay: autoplayProp = true,
  eyebrow = "Portfolio spotlight",
  title = "The companies we believed in.",
  subtitle = "Backed early, backed with conviction, and backed with more than a cheque.",
  showPortfolioLink = true,
  showHeader = true,
  initialLimit,
}: SpotlightStageProps) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const autoplay = autoplayProp && !paused && !reduce;
  const current = items[active];
  const compact = items.length > 5;
  const panelRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const listId = useId();
  const [expanded, setExpanded] = useState(false);
  const limit = initialLimit ?? items.length;
  // Hiding a single row behind a toggle saves no space.
  const collapsible = items.length > limit + 1;
  const visible = collapsible && !expanded ? items.slice(0, limit) : items;
  const extra = collapsible ? items.slice(limit) : [];

  const toggle = () => {
    if (expanded && active >= limit) setActive(0);
    setExpanded(!expanded);
  };

  // Scroll only once the rows have collapsed, so the layout shift can't cancel it.
  const afterCollapse = () => {
    const list = listRef.current;
    if (!list) return;
    const top = list.getBoundingClientRect().top;
    if (top < 0) window.scrollTo({ top: window.scrollY + top - 96, behavior: reduce ? "auto" : "smooth" });
  };

  const select = (i: number) => {
    setActive(i);
    // Long lists stack the panel below them on small screens; bring it into view.
    if (compact && window.matchMedia("(max-width: 1023px)").matches) {
      panelRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    }
  };

  useEffect(() => {
    if (!autoplay) return;
    const id = window.setTimeout(() => setActive((a) => (a + 1) % items.length), CYCLE_MS);
    return () => window.clearTimeout(id);
  }, [active, autoplay, items.length]);

  return (
    <section
      className={`relative px-6 md:px-12 ${
        showHeader ? "border-t border-border py-20 md:py-28" : "pb-20 md:pb-28"
      }`}
    >
      <div className="mx-auto max-w-7xl">
        {showHeader && (
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-accent">{eyebrow}</span>
            <h2 className="mt-4 max-w-xl font-display text-3xl font-medium leading-tight text-white md:text-5xl">
              {title}
            </h2>
          </div>
          <div className="max-w-sm md:text-right">
            <p className="text-base text-muted-foreground">{subtitle}</p>
            {showPortfolioLink && (
              <Link
                href="/portfolio"
                className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-accent transition-opacity hover:opacity-80"
              >
                Full portfolio <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>
        </div>

        )}

        <div
          className={`${showHeader ? "mt-12 md:mt-16" : ""} grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12`}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="flex min-w-0 flex-col">
          <ol ref={listRef} id={listId} className="flex flex-col">
            <AnimatePresence initial={false} onExitComplete={afterCollapse}>
            {visible.map((item, i) => {
              const isActive = i === active;
              return (
                <motion.li
                  key={item.slug}
                  className="overflow-hidden border-t border-border last:border-b"
                  initial={{ height: 0, opacity: 0, x: -24 }}
                  animate={{
                    height: "auto",
                    opacity: 1,
                    x: 0,
                    transition: { duration: reduce ? 0 : 0.55, delay: reduce ? 0 : Math.max(0, i - limit) * 0.06, ease: EASE },
                  }}
                  exit={{ height: 0, opacity: 0, transition: { duration: reduce ? 0 : 0.35, ease: EASE } }}
                >
                  <button
                    type="button"
                    onClick={() => select(i)}
                    aria-pressed={isActive}
                    className={`group relative block w-full text-left focus-visible:outline-none ${compact ? "py-4 md:py-4" : "py-6 md:py-7"}`}
                  >
                    <div className="flex items-baseline gap-5">
                      <span
                        className={`font-display text-sm tabular-nums transition-colors ${
                          isActive ? "text-accent" : "text-muted-foreground"
                        }`}
                      >
                        {pad(i + 1)}
                      </span>
                      <div className="min-w-0 flex-1">
                        <span
                          className={`block font-display font-medium transition-colors duration-300 ${
                            compact ? "text-xl md:text-2xl" : "text-3xl md:text-4xl"
                          } ${
                            isActive ? "text-white" : "text-white/35 group-hover:text-white/70"
                          } group-focus-visible:underline`}
                        >
                          {item.name}
                        </span>
                        <span className="mt-1.5 block text-[10px] font-bold uppercase tracking-widest text-muted-foreground md:text-xs">
                          {item.tags.join(" · ")}
                        </span>
                      </div>
                      <ArrowUpRight
                        className={`h-5 w-5 shrink-0 transition-all duration-300 ${
                          isActive ? "rotate-45 text-accent" : "text-muted-foreground group-hover:text-white"
                        }`}
                        aria-hidden
                      />
                    </div>

                    <span className="absolute inset-x-0 bottom-0 h-px overflow-hidden" aria-hidden>
                      {isActive && (
                        <motion.span
                          key={`${active}-${autoplay}`}
                          className="block h-full origin-left bg-accent"
                          initial={{ scaleX: autoplay ? 0 : 1 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: autoplay ? CYCLE_MS / 1000 : 0, ease: "linear" }}
                        />
                      )}
                    </span>
                  </button>
                </motion.li>
              );
            })}
            </AnimatePresence>
          </ol>

          {collapsible && (
            <button
              type="button"
              onClick={toggle}
              aria-expanded={expanded}
              aria-controls={listId}
              className="group relative isolate mt-5 flex w-full items-center gap-4 overflow-hidden rounded-full border border-white/15 bg-white/[0.04] p-2 pr-2 text-left backdrop-blur-md transition-colors duration-500 hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span
                aria-hidden
                className="absolute inset-0 -z-10 origin-left scale-x-0 rounded-full bg-accent transition-transform duration-500 ease-out group-hover:scale-x-100"
              />

              {expanded ? (
                <span className="flex h-11 shrink-0 items-center rounded-full border border-white/15 px-4 font-display text-sm tabular-nums text-accent transition-colors duration-500 group-hover:border-background/30 group-hover:text-background">
                  {pad(items.length)}/{pad(items.length)}
                </span>
              ) : (
                <span className="flex shrink-0 items-center" aria-hidden>
                  {extra.slice(0, 3).map((item, i) => (
                    <span
                      key={item.slug}
                      className={`relative h-11 w-11 overflow-hidden rounded-full border-2 border-background ${i > 0 ? "-ml-5 transition-[margin] duration-500 group-hover:-ml-3" : ""} ${i === 2 ? "hidden sm:block" : ""}`}
                    >
                      <Image src={item.image} alt="" fill sizes="44px" className="object-cover" />
                    </span>
                  ))}
                  <span className="relative -ml-5 flex h-11 w-11 items-center justify-center rounded-full border-2 border-background bg-accent font-display text-sm font-semibold text-background transition-[margin] duration-500 group-hover:-ml-3">
                    +{extra.length}
                  </span>
                </span>
              )}

              <span className="min-w-0 flex-1">
                <span className="block font-display text-base font-medium text-white transition-colors duration-500 group-hover:text-background md:text-lg">
                  {expanded ? "Show less" : "Show more"}
                </span>
                <span className="block truncate text-[10px] font-bold uppercase tracking-widest text-muted-foreground transition-colors duration-500 group-hover:text-background/70">
                  {expanded ? "All companies shown" : `${extra.length} more companies`}
                </span>
              </span>

              <span
                aria-hidden
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-background transition-colors duration-500 group-hover:bg-background group-hover:text-accent"
              >
                <motion.span
                  className="flex"
                  animate={{ rotate: expanded ? 180 : 0, y: expanded || reduce ? 0 : [0, 3, 0] }}
                  transition={{
                    rotate: { duration: reduce ? 0 : 0.5, ease: EASE },
                    y: expanded || reduce ? { duration: 0.2 } : { duration: 1.6, repeat: Infinity, ease: "easeInOut" },
                  }}
                >
                  <ArrowDown className="h-4 w-4" />
                </motion.span>
              </span>
            </button>
          )}
          </div>

          <div ref={panelRef} className="relative min-h-[34rem] scroll-mt-24 overflow-hidden border border-border bg-card md:min-h-[36rem] lg:sticky lg:top-24 lg:self-start">
            <AnimatePresence initial={false}>
              <motion.div
                key={current.slug}
                className="absolute inset-0"
                initial={{ clipPath: "inset(0 0 0 100%)" }}
                animate={{ clipPath: "inset(0 0 0 0%)" }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduce ? 0 : 0.9, ease: EASE }}
              >
                <motion.div
                  className="absolute inset-0"
                  initial={{ scale: 1.12 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: reduce ? 0 : 1.6, ease: EASE }}
                >
                  <Image
                    src={current.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 58vw, 100vw"
                    className="object-cover"
                  />
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/85 to-background/20" />
              </motion.div>
            </AnimatePresence>

            <AnimatePresence mode="wait">
              <motion.div
                key={current.slug}
                className="relative flex h-full min-h-[34rem] flex-col justify-end p-6 md:min-h-[36rem] md:p-10"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.5, delay: reduce ? 0 : 0.25, ease: EASE }}
              >
                <div className="flex flex-wrap gap-2">
                  {current.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/20 bg-background/40 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white/80 backdrop-blur-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="mt-5 max-w-2xl font-display text-2xl font-medium leading-snug text-white md:text-4xl">
                  {current.headline}
                </h3>
                <p className="mt-4 hidden max-w-2xl text-base leading-relaxed text-white/70 md:line-clamp-4 md:block">
                  {current.body}
                </p>

                {current.metrics && current.metrics.length > 0 ? (
                  <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-white/15 pt-6">
                    {current.metrics.map((m) => (
                      <div key={m.label}>
                        <dt className="sr-only">{m.label}</dt>
                        <dd className="font-display text-2xl font-medium text-accent md:text-3xl">{m.value}</dd>
                        <dd className="mt-1 text-[10px] font-bold uppercase leading-snug tracking-wider text-white/60 md:text-xs">
                          {m.label}
                        </dd>
                      </div>
                    ))}
                  </dl>
                ) : current.facts && current.facts.length > 0 ? (
                  <dl className="mt-8 grid grid-cols-1 gap-4 border-t border-white/15 pt-6 sm:grid-cols-3">
                    {current.facts.slice(0, 3).map((f) => (
                      <div key={f.label}>
                        <dt className="text-[10px] font-bold uppercase tracking-wider text-accent md:text-xs">{f.label}</dt>
                        <dd className="mt-1 line-clamp-3 text-sm leading-snug text-white/85">{f.value}</dd>
                      </div>
                    ))}
                  </dl>
                ) : null}

                <Link
                  href={current.href ?? `/portfolio/${current.slug}`}
                  className="group mt-8 inline-flex min-h-11 w-fit items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-bold uppercase tracking-widest text-background transition-colors hover:bg-accent"
                >
                  Read case study
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
