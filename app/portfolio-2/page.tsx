import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { P2Hero } from "@/components/sections/portfolio-2/P2Hero";
import { P2Marquee } from "@/components/sections/portfolio-2/P2Marquee";
import { P2Reel } from "@/components/sections/portfolio-2/P2Reel";
import { P2Stories } from "@/components/sections/portfolio-2/P2Stories";
import { P2Finale } from "@/components/sections/portfolio-2/P2Finale";

export const metadata: Metadata = {
  title: "Portfolio — Taz Investments",
  description:
    "Every company here was backed early, backed with conviction, and backed with more than a cheque. These are founders building industries — not just businesses.",
};

export default function Portfolio2Page() {
  return (
    <SiteShell>
      <P2Hero />
      <P2Marquee />
      <P2Reel />
      <P2Stories />
      <P2Finale />
    </SiteShell>
  );
}
