import type { CaseStudy } from "@/lib/caseStudiesData";

/**
 * Structured, per-company summaries for the /portfolio-2/[slug] dashboard.
 * Every figure and label is taken from lib/caseStudiesData.ts or lib/portfolioData.ts.
 */

export type Region =
  | "ksa"
  | "uae"
  | "gcc"
  | "mena"
  | "jordan"
  | "egypt"
  | "nafrica"
  | "india"
  | "kenya"
  | "zambia"
  | "nigeria"
  | "africa"
  | "sea"
  | "japan"
  | "europe"
  | "us";

export type Kpi = {
  value: string;
  label: string;
  /** 0–100, only when the figure is a real proportion. */
  share?: number;
};

type Point = { title: string; detail: string };

export type CaseInsights = {
  kpis: Kpi[];
  problem: string[];
  solution: string[];
  flowTitle: string;
  flow: Point[];
  markets: { name: string; region: Region; status: "active" | "next" }[];
  networkTitle: string;
  network: { name: string; role: string }[];
  thesis: Point[];
  support: Point[];
  roadmap: Point[];
  compare?: { title: string; rows: { label: string; value: number; display: string }[] };
};

const p = (title: string, detail: string): Point => ({ title, detail });
const k = (value: string, label: string, share?: number): Kpi => ({ value, label, share });
const n = (name: string, role: string) => ({ name, role });
const m = (name: string, region: Region, status: "active" | "next" = "active") => ({ name, region, status });

const INSIGHTS: Record<string, CaseInsights> = {
  trubuild: {
    kpis: [k("2.2TB", "Procurement data validated"), k("9", "Investors in the group"), k("2", "Product suites"), k("ISO 27001", "Security certified")],
    problem: ["Email threads and spreadsheets", "Decisions on WhatsApp groups", "Knowledge lost when projects end"],
    solution: ["One governed procurement workspace", "Evidence-backed tender decisions", "Knowledge graph across projects"],
    flowTitle: "From scope to award",
    flow: [p("Scope", "Scope verification and RFP creation"), p("Qualify", "Prequalification and vendor intelligence"), p("Evaluate", "Tender evaluation and cost intelligence"), p("Award", "Contract analysis and institutional memory")],
    markets: [m("Saudi Arabia", "ksa"), m("UAE", "uae", "next"), m("Wider GCC", "gcc", "next")],
    networkTitle: "Investor group",
    network: [n("TIDC", "Investor"), n("Roshn Group", "Investor"), n("WAED by Aramco", "Investor"), n("Antler", "Investor"), n("DAR Ventures", "Investor"), n("Misk Foundation", "Investor"), n("OQAL", "Investor"), n("IMAD Ventures", "Investor")],
    thesis: [p("Large problem", "Vision 2030 projects need a smarter procurement layer."), p("Early category", "Underfunded and underestimated when TIDC looked."), p("Inside knowledge", "Founders who know how construction decisions get made.")],
    support: [p("Go-to-market", "Positioning for developers, contractors and subcontractors."), p("Market access", "Introductions to Saudi developers and project owners.")],
    roadmap: [p("Deepen in Saudi Arabia", "Grow enterprise adoption at home."), p("Enter the UAE", "First step of regional expansion."), p("Wider GCC", "Extend the platform across the Gulf.")],
  },
  maharat: {
    kpis: [k("60%+", "Of MENA is under 30", 60), k("2022", "Founded"), k("2–3 hrs", "Per masterclass"), k("6 / 12", "Month memberships")],
    problem: ["Imported English-language platforms", "Catalogues for Western job markets", "Instructors without local context"],
    solution: ["Built natively for Arab learners", "Taught by regional leaders", "Story-driven, high-production classes"],
    flowTitle: "How Maharat works",
    flow: [p("Instructors", "Regional creators and industry leaders"), p("Production", "Story-driven masterclasses"), p("Access", "Membership or single-class purchase"), p("Upskilling", "Corporate and institutional programmes")],
    markets: [m("Arab world (MENA)", "mena")],
    networkTitle: "Founders and instructors",
    network: [n("Bassem Jamaleddine", "Co-founder"), n("Arman Khederlarian", "Co-founder"), n("Ragheb Alama", "Instructor"), n("Toufic Kreidieh", "Instructor"), n("Bassam Fattouh", "Instructor"), n("Kosai Khauli", "Instructor")],
    thesis: [p("Learner first", "Starts with the learner and works backward."), p("Localisation", "Built differently, not translated."), p("Category shaping", "A team that understands its market deeply.")],
    support: [p("Strategic positioning", "Sharpened the differentiation story for institutions."), p("Ecosystem access", "Introductions to regional corporate partners.")],
    roadmap: [p("B2C platform", "Builds the brand and content library."), p("B2B contracts", "Corporate and government upskilling revenue."), p("Workforce partner", "Training infrastructure for MENA economies.")],
  },
  orbii: {
    kpis: [k("$3.6M", "Seed raised"), k("+30%", "Foodics loan approvals", 30), k("48 hrs", "Go-live window"), k("1,000+", "Borrower metrics")],
    problem: ["Credit infrastructure built from scratch", "Slow, costly compliance and scoring", "Underserved GCC lending gap"],
    solution: ["Six GCC-trained AI models", "Automated decisions in seconds", "New lenders live in 48 hours"],
    flowTitle: "Lending decision pipeline",
    flow: [p("Ingest", "Financial data via API, CSV or PDF"), p("Classify", "DEX transaction classification"), p("Enrich", "1,000+ borrower metrics"), p("Decide", "Automated credit decisions via webhooks")],
    markets: [m("GCC", "gcc"), m("Wider MENA", "mena", "next")],
    networkTitle: "Investors and customers",
    network: [n("TIDC", "Investor"), n("Prosus", "Investor"), n("VentureSouq", "Investor"), n("Sanabil 500", "Investor"), n("Foodics", "Customer"), n("SAB", "Customer"), n("Crediblex", "Customer"), n("Spare", "Customer")],
    thesis: [p("Infrastructure bet", "The layer GCC fintechs can build on."), p("Built-in distribution", "Every lender becomes a channel."), p("Compounding data", "Every approved loan improves the model.")],
    support: [p("Seed capital", "Part of the $3.6M seed round."), p("Commercial framing", "Distinct approaches for banks and alternative lenders.")],
    roadmap: [p("Expand across the GCC", "Grow the lender customer base."), p("Native interfaces", "Slack and CRM-native tools for lenders."), p("Open banking era", "Ride embedded finance growth through 2030.")],
  },
  greenforest: {
    kpis: [k("20+", "Country network"), k("122", "Variables in World Bank EPR assessment"), k("3", "Product lines"), k("ISO 27001", "And GDPR certified")],
    problem: ["EPR rules expanding fast", "Brands unsure where to start", "Missing operational systems"],
    solution: ["Circularity-as-a-Service platform", "Digital waste-flow management", "Compliance and recycled sourcing"],
    flowTitle: "Circularity-as-a-Service",
    flow: [p("PROcycle", "Product stewardship for brands"), p("PROcess", "Reverse logistics with waste operators"), p("PROcure", "Recycled material for manufacturers"), p("Comply", "Regulatory compliance management")],
    markets: [m("Zambia", "zambia"), m("Kenya", "kenya"), m("India", "india"), m("Southeast Asia", "sea"), m("GCC", "gcc", "next")],
    networkTitle: "Partners and investors",
    network: [n("TIDC", "Investor"), n("Prevent Waste Alliance", "Partner"), n("Solar Impulse Foundation", "Partner"), n("German Retech Partnership", "Partner"), n("ISWA", "Partner"), n("World Bank", "Commissioned work")],
    thesis: [p("Regulatory tailwind", "Tightening global EPR regulation."), p("Overlooked markets", "Circular infrastructure where others don't go."), p("Operational proof", "A technology platform, not a consultancy.")],
    support: [p("GCC network", "Access to the region's sustainability market."), p("Positioning", "Framed for Vision 2030 compliance mandates.")],
    roadmap: [p("More countries", "Expand the operating network."), p("Deeper product", "Circularity Navigator and EPR tooling."), p("GCC expansion", "Serve new sustainability mandates.")],
  },
  hashmybag: {
    kpis: [k("600+", "Registered stores"), k("15,000+", "App installs"), k("4.5★", "Rating out of 5", 90), k("3", "Tools in one dashboard")],
    problem: ["Checkout funnels built for the West", "Forced app downloads", "Intermediaries taking margin"],
    solution: ["Live chat between store and customer", "Payments inside the conversation", "One merchant dashboard"],
    flowTitle: "Conversational commerce",
    flow: [p("Register", "Stores join the platform"), p("Engage", "Offers, answers and product images"), p("Pay", "Checkout inside the chat"), p("Analyse", "Analytics, CRM and marketing")],
    markets: [m("India", "india"), m("Dubai", "uae", "next"), m("Doha", "gcc", "next"), m("Riyadh", "ksa", "next")],
    networkTitle: "Enterprise pipeline",
    network: [n("TIDC", "Investor"), n("Al Futtaim Group", "Dubai"), n("Al Fardan Group", "Doha"), n("Al Shaya Group", "Riyadh / Kuwait")],
    thesis: [p("Real problem", "Commerce in emerging markets is conversational."), p("Early proof", "Traction before TIDC invested."), p("Behaviour-led design", "Product built around how customers buy.")],
    support: [p("GCC strategy", "How to approach Gulf enterprise retailers."), p("Commercial framing", "Positioned as customer engagement infrastructure.")],
    roadmap: [p("Proven in India", "Established merchant base."), p("Gulf retail partners", "Convert major retail groups."), p("Scale across the GCC", "Higher average transaction values.")],
  },
  airmelive: {
    kpis: [k("3", "Audiences discovering talent"), k("Mobile-first", "Showcase platform"), k("Global", "Creator reach"), k("Vision 2030", "Priority sector alignment")],
    problem: ["Discovery depends on geography", "Connections and luck decide visibility", "No mechanism to find talent"],
    solution: ["Upload and showcase work", "Interest-based communities", "Brand campaigns and contests"],
    flowTitle: "Talent discovery loop",
    flow: [p("Upload", "Creators register skills and share work"), p("Grow", "Build an audience and collaborate"), p("Compete", "Join campaigns and contests"), p("Get discovered", "By viewers, corporates and investors")],
    markets: [m("India", "india"), m("GCC", "gcc", "next"), m("MENA", "mena", "next")],
    networkTitle: "Platform ecosystem",
    network: [n("Nebu Abraham", "Founder"), n("TIDC", "Investor"), n("Cocoon Ventures", "Network"), n("Creators", "Talent"), n("Brands", "Campaigns"), n("Investors", "Discovery")],
    thesis: [p("Mission", "Make talent visible regardless of location."), p("Timing", "Vision 2030 investment in the creative economy."), p("Open market", "Few infrastructure players in emerging markets.")],
    support: [p("GCC positioning", "Prepared the platform for Gulf corporate buyers."), p("Network access", "Cocoon Ventures portfolio and partners.")],
    roadmap: [p("Grow creators", "Expand the creator base."), p("Corporate campaigns", "Real briefs from brands and organisations."), p("MENA and South Asia", "Lead as the creator economy matures.")],
  },
  "pluck-fresh": {
    kpis: [k("2,000", "Boxes produced per day"), k("4–5", "Handoffs in the old supply chain"), k("Direct", "Farm-to-customer model"), k("GCC", "First international market")],
    problem: ["Four or five middlemen handoffs", "Spoilage and waste", "Farmers earn a fraction of retail"],
    solution: ["Trained controlled cultivation", "Consistent quality produce", "Customers harvest it themselves"],
    flowTitle: "Farm to customer",
    flow: [p("Train", "Farmers learn controlled cultivation"), p("Grow", "Consistent standard, less spoilage"), p("Supply", "Direct to Pluck Fresh outlets"), p("Harvest", "Customers pick produce themselves")],
    markets: [m("India", "india"), m("GCC", "gcc", "next")],
    networkTitle: "Supply chain network",
    network: [n("TIDC", "Investor"), n("Cocoon Ventures", "Network"), n("Farmers", "Growers"), n("Retail outlets", "Channel"), n("GCC distributors", "In conversation")],
    thesis: [p("Food security", "Relevant in India and the Gulf."), p("Unit economics", "Working directly with trained farmers."), p("Differentiation", "Freshness commodity players can't match.")],
    support: [p("Scalability", "Farmer training and market selection criteria."), p("GCC access", "Conversations with distribution and retail partners.")],
    roadmap: [p("More Indian farms", "Onboard farms to the model."), p("Explore the GCC", "First international market."), p("Replicate retail", "Harvest-it-yourself in new markets.")],
  },
  hope: {
    kpis: [k("50M+", "Indian exam candidates yearly"), k("10 min", "Saved per exam"), k("<1 sec", "Per bubble with H.O.P.E"), k("5", "Starting states")],
    compare: {
      title: "Time per OMR bubble",
      rows: [
        { label: "Standard pen", value: 3, display: "~3 sec" },
        { label: "H.O.P.E", value: 1, display: "Under 1 sec" },
      ],
    },
    problem: ["About 3 seconds per bubble", "Over 10 minutes on a 200-question paper", "Less time to answer questions"],
    solution: ["Each bubble in under a second", "Rollerball end for written sections", "Time reinvested in answers"],
    flowTitle: "Route to students",
    flow: [p("Coaching institutes", "Bundled with exam preparation"), p("School networks", "Institutional procurement"), p("Stationery retail", "Before major exam seasons"), p("Exam hall", "JEE, NEET, UPSC and more")],
    markets: [m("India", "india"), m("MENA", "mena", "next"), m("Southeast Asia", "sea", "next"), m("Africa", "africa", "next")],
    networkTitle: "Distribution ecosystem",
    network: [n("TIDC", "Investor"), n("Cocoon Ventures", "Network"), n("Coaching institutes", "Channel"), n("School boards", "Channel"), n("Stationery retail", "Channel"), n("Students", "Users")],
    thesis: [p("Precise problem", "A specific, physical fix."), p("Enormous market", "50 million students per exam cycle."), p("Provable benefit", "Measurable in seconds.")],
    support: [p("Distribution strategy", "Reach students before exam seasons."), p("Institutional sales", "Case for coaching centres and schools.")],
    roadmap: [p("Five Indian states", "UP, Bihar, Rajasthan, Maharashtra, Karnataka."), p("Institutional channel", "Coaching institutes and school boards."), p("Beyond India", "MENA, Southeast Asia and Africa.")],
  },
  "cocoon-nest": {
    kpis: [k("2", "Funding models in one platform"), k("3", "Stages of campaign support"), k("MENA", "Region-first focus"), k("Curated", "Quality-over-volume entry")],
    problem: ["Discovery that ignored MENA projects", "Payments unfit for regional backers", "Limited early-stage capital"],
    solution: ["Equity and reward funding together", "Pre-launch coaching", "Hands-on campaign management"],
    flowTitle: "Campaign lifecycle",
    flow: [p("Select", "Only the most promising ideas admitted"), p("Coach", "Pre-launch coaching"), p("Launch", "Marketing support and campaign management"), p("Fund", "Equity or reward-based funding")],
    markets: [m("MENA", "mena"), m("GCC", "gcc", "next"), m("North Africa", "nafrica", "next")],
    networkTitle: "Funding ecosystem",
    network: [n("TIDC", "Investor"), n("Cocoon Ventures", "Portfolio"), n("World Startup Expo", "Pipeline"), n("AirMeLive", "Pipeline"), n("GAIN", "Equity rounds")],
    thesis: [p("Foundational layer", "Crowdfunding as ecosystem infrastructure."), p("Capital gap", "Founders who can't raise angel capital."), p("Trust through coaching", "A first-mover, high-quality model.")],
    support: [p("Campaign pipeline", "Deal flow from WSE and AirMeLive."), p("Ecosystem design", "Linked with GAIN for equity rounds.")],
    roadmap: [p("Across the GCC", "Extend the regional footprint."), p("North Africa", "Reach new creator communities."), p("Infrastructure layer", "Connect grassroots innovation to capital.")],
  },
  "world-startup-expo": {
    kpis: [k("300+", "Exhibitors"), k("1,500+", "Hackathon participants"), k("10,000", "sqm exhibition arena"), k("50+", "Industry sectors")],
    problem: ["Access concentrated in a few cities", "Hard to reach investors", "Limited corporate and media exposure"],
    solution: ["One stage for the whole ecosystem", "Pitch competitions and hackathons", "A pathway to global investors"],
    flowTitle: "Deal funnel",
    flow: [p("Convene", "Expo, conference and hackathon"), p("Pitch", "Startups compete on stage"), p("Evaluate", "Feeds the investment pipeline"), p("Route", "Investment, Cocoon Nest or GAIN")],
    markets: [m("India", "india"), m("San Francisco (partner)", "us"), m("Saudi Arabia", "ksa", "next"), m("UAE", "uae", "next"), m("Southeast Asia", "sea", "next")],
    networkTitle: "Ecosystem network",
    network: [n("Cocoon Ventures", "Founding investor"), n("TIDC", "Investor"), n("Startup World Cup", "Global partner"), n("Cocoon Nest", "Crowdfunding"), n("GAIN", "Equity funding"), n("Incubators", "Hackathon")],
    thesis: [p("Multiplier", "Ecosystem infrastructure creates outcomes."), p("Deal flow", "Better ecosystems produce better companies."), p("Global reach", "Startup World Cup regional partnership.")],
    support: [p("Integrated ecosystem", "Built into the portfolio pipeline."), p("Founder routing", "Non-winners sent to Cocoon Nest or GAIN.")],
    roadmap: [p("GCC and Asia", "Expand beyond India."), p("Independent brand", "Own identity and partnerships."), p("Hackathon World Cup", "Standalone international competition.")],
  },
  fashionistaz: {
    kpis: [k("17+", "Target countries"), k("3", "Launch markets"), k("Influencer", "Led discovery model"), k("Pre-launch", "Platform build in progress")],
    problem: ["Global platforms built for Western tastes", "Missing regional curation and sizing", "Trust and relevance gap"],
    solution: ["Influencer-powered discovery", "Designed for women in MENA", "Merchant tools and analytics"],
    flowTitle: "Social commerce model",
    flow: [p("Brands", "Merchants manage listings"), p("Influencers", "Drive product discovery"), p("Shoppers", "Purchase through trusted voices"), p("Analytics", "Order tracking and insights")],
    markets: [m("Jordan", "jordan"), m("UAE", "uae"), m("Saudi Arabia", "ksa"), m("Egypt", "egypt", "next"), m("Kenya", "kenya", "next"), m("Nigeria", "nigeria", "next"), m("India", "india", "next")],
    networkTitle: "Commerce network",
    network: [n("TIDC", "Investor"), n("Influencers", "Discovery"), n("Celebrities", "Endorsement"), n("Brand merchants", "Supply"), n("GCC retailers", "In conversation")],
    thesis: [p("Social commerce", "Riding influencer-led buying."), p("Unmet demand", "A platform built for women in the region."), p("Hard to copy", "The influencer layer is the product.")],
    support: [p("Platform strategy", "Longer-term influencer incentives."), p("Network access", "GCC retail and fashion brands.")],
    roadmap: [p("Launch", "Jordan, UAE and KSA."), p("Phase two", "Egypt and the wider Gulf."), p("Africa", "North and East African markets.")],
  },
  "indoor-farming": {
    kpis: [k("75%", "Less space", 75), k("98%", "Less water", 98), k("0", "Pesticides"), k("3", "Stage farmer model")],
    compare: {
      title: "Land needed for the same output",
      rows: [
        { label: "Conventional farming", value: 100, display: "100%" },
        { label: "Indoor Farming", value: 25, display: "25%" },
      ],
    },
    problem: ["Climate and water volatility", "Soil degraded by chemicals", "Farmers earn under 20% of retail"],
    solution: ["Soil-less hydroponics", "LED-lit controlled environments", "Fixed farmer profit share"],
    flowTitle: "Three-stage model",
    flow: [p("Train", "Farmers learn hydroponic cultivation"), p("Buy", "Harvest bought directly from farmers"), p("Sell", "To retailers and distributors")],
    markets: [m("India", "india"), m("UAE", "uae", "next"), m("Saudi Arabia", "ksa", "next")],
    networkTitle: "Value chain",
    network: [n("TIDC", "Investor"), n("Farmers", "Growers"), n("Retailers", "Buyers"), n("Distributors", "Channel"), n("UAE distributors", "In conversation"), n("Saudi distributors", "In conversation")],
    thesis: [p("Food security", "Aligned with Vision 2030 ambitions."), p("Rural empowerment", "Capability transfer to farmers."), p("Sustainability", "Far less land, water and chemicals.")],
    support: [p("Scalability", "Framework to replicate farmer training."), p("Market access", "UAE and Saudi food distributors.")],
    roadmap: [p("Deepen training", "Onboard farmers faster."), p("India distribution", "Expand distributor partnerships."), p("GCC expansion", "Premium organic produce markets.")],
  },
  blockchain: {
    kpis: [k("5", "Research use cases"), k("2", "Parallel tracks"), k("R&D", "Venture stage"), k("3", "Regulatory markets watched")],
    problem: ["No mainstream killer app yet", "Correspondent banking delays and fees", "Pilots that stall before adoption"],
    solution: ["Map the highest-friction use cases", "Build the application layer", "Pilot with regulated institutions"],
    flowTitle: "Research path",
    flow: [p("Map", "Survey the use-case landscape"), p("Research", "Five priority applications"), p("Partner", "Engage institutional partners"), p("Pilot", "Real applications at volume")],
    markets: [m("India", "india"), m("UAE", "uae", "next"), m("Saudi Arabia", "ksa", "next")],
    networkTitle: "Research use cases",
    network: [n("Cross-border payments", "Use case"), n("Share trading", "Use case"), n("Smart contracts", "Use case"), n("Identity management", "Use case"), n("Loyalty and rewards", "Use case")],
    thesis: [p("Before consensus", "Backed at the research stage."), p("Systematic search", "Mapping friction instead of forcing one bet."), p("Asymmetric upside", "Early in a potential killer app.")],
    support: [p("Financial partners", "GCC banks, processors and fintechs."), p("Problem framing", "Research tied to institutional needs.")],
    roadmap: [p("Deepen research", "Across five use cases."), p("Institutional pilots", "Partners with regulatory standing."), p("Crypto exposure", "Exploring investment opportunities.")],
  },
  "useless-company": {
    kpis: [k("R&D", "Arm of the TIDC ecosystem"), k("2", "Focus areas: watch and phone"), k("UAE", "Proving ground"), k("5 yrs", "Product horizon")],
    problem: ["Missed notifications with phone pocketed", "Wearables focused on health and apps", "Fashion and function rarely combined"],
    solution: ["Transparent screen clip", "Notifications on a visible screen", "Wearables that blend style and tech"],
    flowTitle: "Concept to product",
    flow: [p("Explore", "Playful, open-ended research"), p("Prototype", "India and Southeast Asia networks"), p("Prove", "Launch in the UAE"), p("Scale", "Commercial product")],
    markets: [m("UAE (base)", "uae"), m("India (prototyping)", "india"), m("Southeast Asia (manufacturing)", "sea")],
    networkTitle: "R&D ecosystem",
    network: [n("TIDC", "Backer"), n("Dubai", "Market"), n("Abu Dhabi", "Market"), n("India", "Prototyping"), n("Southeast Asia", "Manufacturing")],
    thesis: [p("Unarticulated needs", "Solving problems before they're obvious."), p("Growing category", "Rising demand for connected wearables."), p("White space", "Fashion meets functionality.")],
    support: [p("Runway", "Focus and support for pure R&D."), p("Manufacturing access", "Prototyping networks in Asia.")],
    roadmap: [p("Prototype", "Advance the screen clip."), p("Product development", "Move beyond R&D."), p("UAE launch", "Prove demand in a receptive market.")],
  },
  "manga-productions": {
    kpis: [k("100M+", "Streams of Asateer"), k("40+", "Platforms"), k("2017", "Founded"), k("4", "Distribution regions")],
    problem: ["Arab stories lacked infrastructure", "Global reach risked losing local voice", "Few regional creative pipelines"],
    solution: ["Animation, games and comics", "Co-production with Toei Animation", "Distribution worldwide"],
    flowTitle: "Story to screen",
    flow: [p("Story", "Authentic Saudi and Arab narratives"), p("Co-produce", "With Japan's Toei Animation"), p("Formats", "Animation, games and comics"), p("Distribute", "Across global platforms")],
    markets: [m("Saudi Arabia", "ksa"), m("Japan", "japan"), m("United States", "us"), m("Europe", "europe")],
    networkTitle: "Creative network",
    network: [n("Misk Foundation", "Parent"), n("Toei Animation", "Co-producer"), n("TIDC", "Portfolio"), n("Asateer", "Key work"), n("The Journey", "Feature film"), n("Tokyo office", "Since 2019")],
    thesis: [p("Creative economy", "A core part of the thesis."), p("Soft power", "Cultural infrastructure compounds."), p("Global audience", "Regional stories that travel.")],
    support: [p("Portfolio alignment", "Fits the creative economy thesis."), p("Narrative support", "Proof of a global audience for regional stories.")],
    roadmap: [p("Animation", "Scale Saudi and Arab storytelling."), p("Games", "Extend into interactive formats."), p("Comics", "Reach global platforms.")],
  },
  markat: {
    kpis: [k("Menswear", "Curated category"), k("Jordan", "Home market"), k("GCC", "Delivery region"), k("Seed", "Investment stage")],
    problem: ["Travel required for quality menswear", "Limited international brands", "Low trust in delivery"],
    solution: ["Curated international brand library", "Verified delivery", "Built around customer trust"],
    flowTitle: "Brand to customer",
    flow: [p("Curate", "International menswear brands"), p("Verify", "Trust built into the offer"), p("Deliver", "To Jordan and the GCC")],
    markets: [m("Jordan", "jordan"), m("GCC", "gcc", "next")],
    networkTitle: "Commerce network",
    network: [n("TIDC", "Investor"), n("International brands", "Supply"), n("Jordan customers", "Demand"), n("GCC customers", "Demand")],
    thesis: [p("Regional gap", "Underserved menswear demand."), p("Founder-led", "Hands-on curation and delivery."), p("GCC reach", "Built for Gulf customers.")],
    support: [p("Positioning", "Early portfolio support."), p("Go-to-market", "Framing for GCC expansion.")],
    roadmap: [p("Deeper library", "Add more brands."), p("GCC delivery", "Expand across key markets.")],
  },
};

export function getCaseInsights(study: CaseStudy): CaseInsights {
  return (
    INSIGHTS[study.slug] ?? {
      kpis: (study.metrics ?? []).map((x) => k(x.value, x.label)),
      problem: [],
      solution: [],
      flowTitle: "How it works",
      flow: [],
      markets: [],
      networkTitle: "Network",
      network: [],
      thesis: [],
      support: [],
      roadmap: [],
    }
  );
}
