"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

export function P2Finale() {
  const reduce = useReducedMotion() ?? false;

  return (
    <section className="relative flex min-h-[90svh] items-center justify-center overflow-hidden border-t border-white/10 px-6 py-28 md:px-12">
      {/* pulsing rings */}
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        {[0, 1, 2, 3].map((i) => (
          <motion.span
            key={i}
            className="absolute left-1/2 top-1/2 block h-[22rem] w-[22rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/30 md:h-[34rem] md:w-[34rem]"
            animate={reduce ? { scale: 1 + i * 0.5, opacity: 0.25 } : { scale: [0.5, 2.2], opacity: [0.5, 0] }}
            transition={{ duration: 8, delay: i * 2, repeat: Infinity, ease: "easeOut" }}
          />
        ))}
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[32rem] w-[32rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,hsl(43_60%_58%/0.18),transparent_65%)]"
      />

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <motion.p
          className="text-xs font-bold uppercase tracking-[0.35em] text-accent"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          Your turn
        </motion.p>

        <h2 className="mt-6 font-display text-5xl font-semibold leading-[0.98] tracking-tight text-white md:text-8xl">
          <span className="block overflow-hidden pb-[0.1em]">
            <motion.span
              className="block"
              initial={{ y: "110%" }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: EASE }}
            >
              Building in our
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-[0.1em]">
            <motion.span
              className="block bg-gradient-to-r from-accent via-white to-accent bg-[length:200%_auto] bg-clip-text text-transparent [animation:p2-shine_6s_linear_infinite]"
              initial={{ y: "110%" }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.12, ease: EASE }}
            >
              sectors?
            </motion.span>
          </span>
        </h2>

        <motion.p
          className="mx-auto mt-8 max-w-xl text-lg text-muted-foreground md:text-xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
        >
          Share your deck. If it belongs on this page, we want to hear from you.
        </motion.p>

        <motion.div
          className="mt-12 flex justify-center"
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.45, ease: EASE }}
        >
          <Link
            href="/contact"
            className="group relative inline-flex min-h-14 items-center gap-3 rounded-full bg-accent px-9 py-4 text-sm font-bold uppercase tracking-widest text-accent-foreground transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <span aria-hidden className="absolute inset-0 -z-10 animate-ping rounded-full bg-accent/40 [animation-duration:2.6s]" />
            Share your deck
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1.5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
