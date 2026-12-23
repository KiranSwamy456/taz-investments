import { investmentImages } from "@/lib/investmentMedia";

export type Spotlight = {
  slug: string;
  initials: string;
  name: string;
  tags: string[];
  headline: string;
  body: string;
  image: string;
  metrics: { value: string; label: string }[];
};

export const SPOTLIGHTS: Spotlight[] = [
  {
    slug: "trubuild",
    initials: "TB",
    name: "TruBuild",
    tags: ["Construction Tech", "Saudi Arabia", "Growth Stage"],
    headline: "Bringing institutional intelligence to Saudi Arabia's construction boom.",
    body: "Vision 2030 projects need procurement infrastructure that email and WhatsApp can't deliver. TruBuild brings decision support and cost intelligence into one governed workspace — so every tender is faster, better evidenced, and smarter than the last.",
    image: investmentImages.focusConstruction,
    metrics: [
      { value: "2.2TB", label: "Procurement data validated" },
      { value: "2025", label: "Deloitte Rising Star" },
      { value: "2026", label: "Google for Startups MENA" },
    ],
  },
  {
    slug: "orbii",
    initials: "OR",
    name: "Orbii.AI",
    tags: ["Fintech", "GCC / MENA", "Seed"],
    headline: "The credit infrastructure the GCC's lenders have been waiting for.",
    body: "Fintechs and neobanks want to offer credit products without rebuilding scoring and compliance from scratch. Orbii is the embedded lending layer — AI-driven credit decisions where spreadsheets once ruled, backed alongside Prosus and VentureSouq.",
    image: investmentImages.focusFintech,
    metrics: [
      { value: "$3.6M", label: "Seed raised" },
      { value: "48h", label: "Go-live for lenders" },
      { value: "+30%", label: "Loan approvals for Foodics" },
    ],
  },
  {
    slug: "hashmybag",
    initials: "HB",
    name: "HashMyBag",
    tags: ["Commerce Tech", "India", "GCC Expansion"],
    headline: "600 stores. 15,000 installs. One conversation at a time.",
    body: "In emerging markets, purchase decisions happen through conversation — not checkout funnels. HashMyBag puts a live chat layer between merchants and customers. Enterprise pipeline includes Al Futtaim and Al Shaya.",
    image: investmentImages.blogA,
    metrics: [
      { value: "600+", label: "Stores" },
      { value: "15K+", label: "Installs" },
      { value: "4.5★", label: "Merchant rating" },
    ],
  },
];
