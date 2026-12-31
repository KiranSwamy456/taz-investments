import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/layout/SiteShell";
import { P2Story } from "@/components/sections/portfolio-2/P2Story";
import { CASE_STUDIES, getAllCaseStudySlugs, getCaseStudy, type CaseStudy } from "@/lib/caseStudiesData";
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

/** Follow the same order as the /portfolio-1 listing. */
const LISTED = PORTFOLIO_COMPANIES.map((c) => getCaseStudy(c.id)).filter((c): c is CaseStudy => !!c);

export default async function Portfolio1StoryPage({ params }: PageProps) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const listed = LISTED.some((c) => c.slug === slug) ? LISTED : CASE_STUDIES;
  const index = listed.findIndex((c) => c.slug === slug);
  const nextStudy = listed[(index + 1) % listed.length];
  const company = PORTFOLIO_COMPANIES.find((c) => c.id === slug);

  return (
    <SiteShell>
      <P2Story
        basePath="/portfolio-1"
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
