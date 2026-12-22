"use client";

import { motion } from "framer-motion";
import { CriteriaFunnel } from "@/components/sections/home-1/CriteriaFunnel";
import { StatsCounter } from "@/components/sections/home-1/StatsCounter";
import { CriteriaOrbit } from "@/components/sections/home-1/CriteriaOrbit";
import { softHoverShake } from "@/components/sections/home-1/shake";

const STATS = [
  { value: "14", label: "Portfolio companies" },
  { value: "10+", label: "Sectors backed" },
  { value: "20+", label: "Countries in portfolio network" },
] as const;

export function HomePhilosophy() {
  return (
    <>
      <section data-scroll-tone className="border-t border-border px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-3xl">
          <motion.blockquote
            className="relative origin-left border-l-2 border-accent py-1 pl-6 italic text-accent before:absolute before:-left-[7px] before:top-0 before:h-full before:w-0.5 before:bg-accent md:pl-8 md:text-xl"
            whileHover={softHoverShake}
          >
            We don&apos;t chase what&apos;s trending. We identify what needs to exist — and back the founders
            building it.
          </motion.blockquote>

          <motion.h2
            className="mt-12 origin-left font-display text-3xl font-medium leading-tight text-white md:mt-16 md:text-4xl lg:text-5xl"
            whileHover={softHoverShake}
          >
            Innovative. Scalable. Built for the region.
          </motion.h2>

          <p className="mt-8 text-lg leading-relaxed text-muted-foreground md:text-xl">
            We invest early in founders building category-defining companies across Saudi Arabia and the broader
            MENA region. Our conviction is simple: the most important companies of the next decade will be built
            here — and they deserve partners who understand the market from the ground up, not ones experimenting
            with it for the first time.
          </p>
        </div>
      </section>

      <CriteriaOrbit />

      <CriteriaFunnel />

      <StatsCounter stats={STATS} />
    </>
  );
}
