import type { CriteriaIconKey } from "@/components/sections/home-1/CriteriaIcons";

export type Criterion = {
  label: string;
  headline: string;
  items: string[];
  note?: string;
  icon: CriteriaIconKey;
};

export const CRITERIA: Criterion[] = [
  {
    label: "Market Focus",
    headline: "Emerging markets",
    items: ["Saudi Arabia (primary)", "Broader MENA", "Asia", "Africa"],
    icon: "market",
  },
  {
    label: "Sector Focus",
    headline: "Nine sectors we know deeply",
    items: [
      "IoT & Analytics",
      "E-Commerce",
      "Agriculture Technology",
      "Retail & Fintech",
      "Construction Tech",
      "EdTech",
      "CleanTech",
      "Creative Economy",
      "Deep Tech",
    ],
    icon: "sector",
  },
  {
    label: "Stage of Venture",
    headline: "Very early to seed",
    items: ["Very early stage", "Seed funding"],
    note: "This is where we do our best work.",
    icon: "stage",
  },
  {
    label: "Ticket Size",
    headline: "Up to $1M USD",
    items: ["Mostly angel rounds", "Seed rounds"],
    note: "Sized by venture stage, team composition, and idea novelty.",
    icon: "ticket",
  },
  {
    label: "Investment Criteria",
    headline: "What we look for",
    items: ["Innovative idea", "Scalable and replicable across geographies", "Great team capabilities"],
    icon: "criteria",
  },
  {
    label: "What We Ask For",
    headline: "What we ask in return",
    items: ["Periodic reporting", "Board positions", "IP protection arrangements", "Investor protections"],
    icon: "ask",
  },
];
