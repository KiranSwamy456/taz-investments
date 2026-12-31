"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { FilterChip, SpotlightStory } from "@/components/sections/PortfolioContent";
import { SpotlightStage, type StageItem } from "@/components/sections/home-1/SpotlightStage";
import { investmentImages } from "@/lib/investmentMedia";
import {
  FEATURED_SPOTLIGHTS,
  PORTFOLIO_COMPANIES,
  PORTFOLIO_SECTORS,
  PORTFOLIO_STAGES,
} from "@/lib/portfolioData";

/** Sector → image, so each company gets a fitting visual in the spotlight panel. */
const SECTOR_IMAGES: Record<string, string> = {
  "Construction Tech": investmentImages.focusConstruction,
  EdTech: investmentImages.focusEducation,
  Fintech: investmentImages.focusFintech,
  "Cleantech / EPR": investmentImages.focusSustainability,
  "Creative Economy": investmentImages.focusCreative,
  Crowdfunding: investmentImages.thesisCheque,
  "Startup Ecosystem": investmentImages.thesisFounders,
  "AgriTech / Hydroponics": investmentImages.a,
  "Commerce Tech": investmentImages.blogA,
  "Creative Tech": investmentImages.focusDeepTech,
  "E-Commerce": investmentImages.blogC,
  AgriTech: investmentImages.e,
};

const SPOTLIGHTS = FEATURED_SPOTLIGHTS.map((item) => ({
  ...item,
  links: item.links.map((link) => ({
    ...link,
    href: link.href.replace(/^\/portfolio\//, "/portfolio-1/"),
  })),
}));

export function PortfolioShowcase() {
  const [sector, setSector] = useState<string | "all">("all");
  const [stage, setStage] = useState<string | "all">("Seed");

  const filtered = useMemo(
    () =>
      PORTFOLIO_COMPANIES.filter((c) => {
        if (sector !== "all" && c.sector !== sector) return false;
        if (stage !== "all" && c.stage !== stage) return false;
        return true;
      }),
    [sector, stage],
  );

  const items: StageItem[] = useMemo(
    () =>
      filtered.map((c) => ({
        slug: c.id,
        href: `/portfolio-1/${c.id}`,
        name: c.name,
        tags: [c.sector, c.stage, c.geo],
        headline: c.oneLiner,
        body: c.descriptor,
        image: SECTOR_IMAGES[c.sector] ?? investmentImages.hero,
        facts: c.meta,
      })),
    [filtered],
  );

  const reset = () => {
    setSector("all");
    setStage("all");
  };

  return (
    <>
      <section data-scroll-tone className="border-t border-border px-6 pb-10 pt-16 md:px-12 md:pb-12 md:pt-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="mb-4 block text-xs font-bold uppercase tracking-widest text-accent">Gallery</span>
              <h2 className="font-display text-3xl font-medium text-white md:text-4xl">
                {filtered.length} {filtered.length === 1 ? "company" : "companies"}
              </h2>
              <p className="mt-3 max-w-xl text-muted-foreground">
                Initials, sector / stage / geo, one-liner, descriptor, and meta — every company we stand behind.
              </p>
            </div>
            {(sector !== "all" || stage !== "all") && (
              <button
                type="button"
                onClick={reset}
                className="text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-white"
              >
                Clear filters
              </button>
            )}
          </div>

          <div className="space-y-6 border border-border bg-card/50 p-4 md:p-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:gap-6">
              <span className="w-16 shrink-0 pt-2.5 text-xs font-bold uppercase tracking-widest text-muted-foreground">
                Sector
              </span>
              <div className="flex flex-wrap gap-2.5">
                <FilterChip active={sector === "all"} onClick={() => setSector("all")}>
                  All
                </FilterChip>
                {PORTFOLIO_SECTORS.map((s) => (
                  <FilterChip key={s} active={sector === s} onClick={() => setSector(s)}>
                    {s}
                  </FilterChip>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:gap-6">
              <span className="w-16 shrink-0 pt-2.5 text-xs font-bold uppercase tracking-widest text-muted-foreground">
                Stage
              </span>
              <div className="flex flex-wrap gap-2.5">
                <FilterChip active={stage === "all"} onClick={() => setStage("all")}>
                  All
                </FilterChip>
                {PORTFOLIO_STAGES.map((s) => (
                  <FilterChip key={s} active={stage === s} onClick={() => setStage(s)}>
                    {s}
                  </FilterChip>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {items.length > 0 ? (
        <SpotlightStage
          key={`${sector}|${stage}`}
          items={items}
          autoplay={false}
          initialLimit={6}
          showHeader={false}
          showPortfolioLink={false}
        />
      ) : (
        <section className="px-6 pb-20 md:px-12 md:pb-28">
          <p className="mx-auto max-w-7xl py-12 text-center text-lg text-muted-foreground">
            No companies match these filters.{" "}
            <button type="button" className="text-white underline underline-offset-4" onClick={reset}>
              Reset
            </button>
          </p>
        </section>
      )}

      <section data-scroll-tone className="border-t border-border px-6 pb-8 pt-16 md:px-12 md:pt-24">
        <div className="mx-auto max-w-7xl">
          <span className="mb-4 block text-xs font-bold uppercase tracking-widest text-accent">
            Featured spotlights
          </span>
          <h2 className="max-w-3xl font-display text-3xl font-medium leading-tight text-white md:text-4xl lg:text-5xl">
            Deeper stories from the portfolio.
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            Full-width narratives — not gallery cards. Conviction, traction, and what comes after the cheque.
          </p>
        </div>
      </section>

      {SPOTLIGHTS.map((item, index) => (
        <section key={item.id} data-scroll-tone>
          <SpotlightStory item={item} index={index} />
        </section>
      ))}

      <section data-scroll-tone className="border-t border-border px-6 py-16 md:px-12 md:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xl font-medium leading-relaxed text-muted-foreground md:text-2xl">
            Building something in our sectors?{" "}
            <Link
              href="/contact"
              className="text-white underline decoration-white/30 underline-offset-4 hover:decoration-accent"
            >
              Share your deck
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
