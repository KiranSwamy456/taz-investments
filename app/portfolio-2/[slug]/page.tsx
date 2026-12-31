import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/layout/SiteShell";
import { P2Story } from "@/components/sections/portfolio-2/P2Story";
import { CASE_STUDIES, getAllCaseStudySlugs, getCaseStudy } from "@/lib/caseStudiesData";
import { PORTFOLIO_COMPANIES } from "@/lib/portfolioData";
import { getCaseInsights } from "@/lib/caseStudyInsights";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllCaseStudySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return { title: "Case study — Taz Investments" };
  return {
    title: `${study.name} — Portfolio | Taz Investments`,
    description: study.sections[0]?.body.slice(0, 160) ?? `Case study: ${study.name}`,
  };
}

export default async function PortfolioStoryPage({ params }: PageProps) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const index = CASE_STUDIES.findIndex((c) => c.slug === slug);
  const nextStudy = CASE_STUDIES[(index + 1) % CASE_STUDIES.length];
  const company = PORTFOLIO_COMPANIES.find((c) => c.id === slug);

  return (
    <SiteShell>
      <P2Story
        study={study}
        insights={getCaseInsights(study)}
        company={company}
        next={{
          slug: nextStudy.slug,
          name: nextStudy.name,
          sector: nextStudy.sector,
          image: nextStudy.image,
        }}
      />
    </SiteShell>
  );
}
