"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { SPOTLIGHTS, type Spotlight } from "@/components/sections/home-1/spotlights";

const COUNT = SPOTLIGHTS.length;
const pad = (n: number) => String(n).padStart(2, "0");

function StackCard({
  item,
  index,
  progress,
  stacked,
}: {
  item: Spotlight;
  index: number;
  progress: MotionValue<number>;
  stacked: boolean;
}) {
  const targetScale = 1 - (COUNT - 1 - index) * 0.05;
  const scale = useTransform(progress, [index / COUNT, 1], [1, targetScale]);
  const dim = useTransform(progress, [index / COUNT, 1], [0, (COUNT - 1 - index) * 0.25]);
  const imageScale = useTransform(progress, [index / COUNT, (index + 1) / COUNT], [1.15, 1]);

  return (
    <div className="md:sticky" style={{ top: `calc(6rem + ${index * 1.75}rem)` }}>
      <motion.article
        className="relative grid origin-top overflow-hidden border border-border bg-card shadow-[0_-24px_60px_-20px_rgb(0_0_0/0.6)] md:min-h-[30rem] md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]"
        style={{ scale: stacked ? scale : 1 }}
      >
        <div className="relative order-2 flex flex-col p-6 md:order-1 md:p-10 lg:p-12">
          <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.25em] md:text-xs">
            <span className="text-accent">
              {pad(index + 1)} <span className="text-muted-foreground">/ {pad(COUNT)}</span>
            </span>
            <span className="text-muted-foreground">{item.tags[0]}</span>
          </div>

          <h3 className="mt-8 font-display text-4xl font-medium text-white md:text-5xl">{item.name}</h3>
          <p className="mt-2 text-[10px] font-bold uppercase tracking-widest text-muted-foreground md:text-xs">
            {item.tags.slice(1).join(" · ")}
          </p>

          <p className="mt-6 font-display text-lg leading-snug text-white/90 md:text-xl">{item.headline}</p>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">{item.body}</p>

          <div className="mt-auto pt-8">
            <dl className="grid grid-cols-3 gap-3 md:gap-4">
              {item.metrics.map((m) => (
                <div key={m.label} className="border border-border bg-background/40 px-3 py-3 md:px-4 md:py-4">
                  <dt className="sr-only">{m.label}</dt>
                  <dd className="font-display text-xl font-medium text-accent md:text-2xl">{m.value}</dd>
                  <dd className="mt-1 text-[9px] font-bold uppercase leading-snug tracking-wider text-muted-foreground md:text-[10px]">
                    {m.label}
                  </dd>
                </div>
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
  // Cards only stick (and therefore stack) from md up.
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
            <StackCard key={item.slug} item={item} index={i} progress={scrollYProgress} stacked={stacked} />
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
