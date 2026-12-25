"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FEATURED_SPOTLIGHTS, type FeaturedSpotlight } from "@/lib/portfolioData";

const EASE = [0.22, 1, 0.36, 1] as const;
const pad = (n: number) => String(n).padStart(2, "0");

function Story({ item, index }: { item: FeaturedSpotlight; index: number }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const ghostX = useTransform(scrollYProgress, [0, 1], index % 2 === 0 ? ["-6%", "6%"] : ["6%", "-6%"]);
  const links = item.links.filter((l) => l.href !== "#");
  const alignRight = index % 2 === 1;

  return (
    <article ref={ref} className="relative flex min-h-[100svh] items-center overflow-hidden border-t border-white/10 px-6 py-24 md:px-12">
      <motion.div aria-hidden className="absolute inset-x-0 -inset-y-[14%]" style={{ y: imageY }}>
        <Image src={item.image} alt="" fill sizes="100vw" className="object-cover" />
      </motion.div>
      <div
        aria-hidden
        className={`absolute inset-0 ${
          alignRight
            ? "bg-gradient-to-l from-background via-background/85 to-background/30"
            : "bg-gradient-to-r from-background via-background/85 to-background/30"
        }`}
      />
      <div aria-hidden className="absolute inset-0 bg-background/30" />

      <motion.span
        aria-hidden
        className={`pointer-events-none absolute top-1/2 -translate-y-1/2 select-none font-display text-[22rem] font-semibold leading-none text-white/[0.04] md:text-[34rem] ${
          alignRight ? "left-0" : "right-0"
        }`}
        style={{ x: ghostX }}
      >
        {pad(index + 1)}
      </motion.span>

      <div className={`relative mx-auto w-full max-w-7xl ${alignRight ? "flex justify-end" : ""}`}>
        <div className="max-w-2xl">
          <motion.p
            className="text-[11px] font-bold uppercase tracking-[0.3em] text-accent"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            Chapter {pad(index + 1)} · {item.tags}
          </motion.p>

          <h3 className="mt-5 font-display text-6xl font-semibold leading-[0.95] tracking-tight text-white md:text-8xl">
            <span className="inline-block overflow-hidden pb-[0.12em] align-bottom">
              <motion.span
                className="inline-block"
                initial={{ y: "110%" }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 1, ease: EASE }}
              >
                {item.name}
              </motion.span>
            </span>
          </h3>

          <motion.p
            className="mt-8 font-display text-xl leading-snug text-white md:text-3xl"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, delay: 0.15, ease: EASE }}
          >
            {item.headline}
          </motion.p>
          <motion.p
            className="mt-5 text-base leading-relaxed text-white/70 md:text-lg"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, delay: 0.25, ease: EASE }}
          >
            {item.body}
          </motion.p>

          {item.metrics && item.metrics.length > 0 && (
            <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-white/15 pt-6">
              {item.metrics.map((m, i) => (
                <motion.div
                  key={m.label}
                  initial={{ opacity: 0, scale: 0.7 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6, delay: 0.35 + i * 0.12, ease: EASE }}
                >
                  <dd className="font-display text-4xl font-medium text-accent md:text-5xl">{m.value}</dd>
                  <dt className="mt-2 text-[10px] font-bold uppercase leading-snug tracking-wider text-white/60">
                    {m.label}
                  </dt>
                </motion.div>
              ))}
            </dl>
          )}

          <div className="mt-10 flex flex-wrap gap-4">
            {links.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-bold uppercase tracking-widest text-background transition-colors hover:bg-accent"
              >
                {l.label}
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

export function P2Stories() {
  return (
    <section>
      <div className="px-6 pb-16 pt-24 md:px-12 md:pb-20 md:pt-32">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-bold uppercase tracking-[0.35em] text-accent">Deeper stories</p>
          <h2 className="mt-4 max-w-3xl font-display text-4xl font-medium leading-tight text-white md:text-6xl">
            What comes after the cheque.
          </h2>
        </div>
      </div>
      {FEATURED_SPOTLIGHTS.map((item, i) => (
        <Story key={item.id} item={item} index={i} />
      ))}
    </section>
  );
}
