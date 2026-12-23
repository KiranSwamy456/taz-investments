"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { SPOTLIGHTS } from "@/components/sections/home-1/spotlights";

const CYCLE_MS = 7000;
const EASE = [0.22, 1, 0.36, 1] as const;
const pad = (n: number) => String(n).padStart(2, "0");

export function SpotlightStage() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const autoplay = !paused && !reduce;
  const current = SPOTLIGHTS[active];

  useEffect(() => {
    if (!autoplay) return;
    const id = window.setTimeout(() => setActive((a) => (a + 1) % SPOTLIGHTS.length), CYCLE_MS);
    return () => window.clearTimeout(id);
  }, [active, autoplay]);

  return (
    <section className="relative border-t border-border px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-accent">Portfolio spotlight</span>
            <h2 className="mt-4 max-w-xl font-display text-3xl font-medium leading-tight text-white md:text-5xl">
              The companies we believed in.
            </h2>
          </div>
          <div className="max-w-sm md:text-right">
            <p className="text-base text-muted-foreground">
              Backed early, backed with conviction, and backed with more than a cheque.
            </p>
            <Link
              href="/portfolio"
              className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-accent transition-opacity hover:opacity-80"
            >
              Full portfolio <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div
          className="mt-12 grid gap-8 md:mt-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <ol className="flex flex-col">
            {SPOTLIGHTS.map((item, i) => {
              const isActive = i === active;
              return (
                <li key={item.slug} className="border-t border-border last:border-b">
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-pressed={isActive}
                    className="group relative block w-full py-6 text-left focus-visible:outline-none md:py-7"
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
                          className={`block font-display text-3xl font-medium transition-colors duration-300 md:text-4xl ${
                            isActive ? "text-white" : "text-white/35 group-hover:text-white/70"
                          } group-focus-visible:underline`}
                        >
                          {item.name}
                        </span>
                        <span className="mt-2 block text-[10px] font-bold uppercase tracking-widest text-muted-foreground md:text-xs">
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
                </li>
              );
            })}
          </ol>

          <div className="relative min-h-[34rem] overflow-hidden border border-border bg-card md:min-h-[36rem]">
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
                <p className="mt-4 hidden max-w-2xl text-base leading-relaxed text-white/70 md:block">
                  {current.body}
                </p>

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

                <Link
                  href={`/portfolio/${current.slug}`}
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
