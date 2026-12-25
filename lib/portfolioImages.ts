import { investmentImages } from "@/lib/investmentMedia";

/** Sector → image, so each company gets a fitting visual wherever it is showcased. */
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

export function getCompanyImage(sector: string): string {
  return SECTOR_IMAGES[sector] ?? investmentImages.hero;
}
