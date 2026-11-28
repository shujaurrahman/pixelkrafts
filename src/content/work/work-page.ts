import { ctas, nextSteps } from "@/content/global";
import { company } from "@/content/site";
import { services } from "@/content/services";
import type { CaseCard, CaseSlug, Cta, Hero, NextSteps, PageMeta, ServiceSlug } from "@/content/types";
import type { CaseState } from "./case-page";
import { sixtyOneDxb } from "./cases/61dxb";
import { abhimgaao } from "./cases/abhimgaao";
import { aiFeasibilityAnalyzer } from "./cases/ai-feasibility-analyzer";
import { amuPapers } from "./cases/amu-papers";
import { arzi } from "./cases/arzi";
import { butterswipe } from "./cases/butterswipe";
import { covisurance } from "./cases/covisurance";
import { edificioConstruction } from "./cases/edificio-construction";
import { enquiresCrm } from "./cases/enquires-crm";
import { eubiq } from "./cases/eubiq";
import { gler } from "./cases/gler";
import { iitrBuiltEnvironmentLab } from "./cases/iitr-built-environment-lab";
import { jkGlobalTrade } from "./cases/jk-global-trade";
import { labTracker } from "./cases/lab-tracker";
import { malila } from "./cases/malila";
import { materialMatters } from "./cases/material-matters";
import { materialMattersEstore } from "./cases/material-matters-estore";
import { orosilver } from "./cases/orosilver";
import { powertrack } from "./cases/powertrack";
import { saga } from "./cases/saga";
import { sanatanGifts } from "./cases/sanatan-gifts";
import { theBoxCo } from "./cases/the-box-co";
import { whatsappAssistant } from "./cases/whatsapp-assistant";
import { xterraEdze } from "./cases/xterra-edze";
import { zivaana } from "./cases/zivaana";

// The countries a client trades in, in the order the strip lists them.
export const markets = ["India", "UAE", "Canada", "US"] as const;
export type Market = (typeof markets)[number];

// The industries the strip counts, in the order it lists them.
export const sectors = [
  "Electrical hardware",
  "Furniture & interiors",
  "Food & grocery",
  "Fashion & jewellery",
  "Healthcare",
  "Construction",
  "Consulting",
  "Agriculture & exports",
  "Gifts & handicrafts",
  "Packaging",
  "Education",
  "Research",
  "Public services",
  "Insurance",
  "Software (SaaS)",
] as const;
export type Sector = (typeof sectors)[number];

// A card in the case explorer, listed under each service in filters.
export type WorkCard = CaseCard & {
  // The product or company the work is known by, set large on the card. The title then
  // says what it is, so it does not repeat the name.
  name: string;
  // What was built, in a few words, set in mono capitals under the name.
  kind: string;
  // Left out for our own prototypes, which serve no client's industry.
  sector?: Sector;
  // Empty where the client keeps its location private.
  markets: readonly Market[];
  status: CaseState;
  filters: readonly ServiceSlug[];
};

// A large tile in the flagship bento: one line on the work and two or three of its figures.
export type FlagshipCase = {
  slug: CaseSlug;
  summary: string;
  figures: readonly { value: string; label: string; selfReported: boolean }[];
};

export type WorkPage = {
  meta: PageMeta;
  hero: Hero;
  flagship: {
    eyebrow: string;
    eyebrowDetail: string;
    heading: string;
    accent: string;
    lede: string;
    readLabel: string;
    // Beside the heading: a jump past the flagships to the full grid.
    allLink: Cta;
    items: readonly FlagshipCase[];
  };
  // The strip of industries and countries, counted from the cards.
  reach: {
    eyebrow: string;
    heading: string;
    accent: string;
    sectorsLabel: string;
    marketsLabel: string;
    sectors: readonly { name: Sector; count: number }[];
    markets: readonly { name: Market; count: number }[];
  };
  explorer: {
    eyebrow: string;
    heading: string;
    accent?: string;
    lede: string;
    filters: {
      ariaLabel: string;
      allLabel: string;
      // A filter shows only while at least one case is listed under it.
      options: readonly { label: string; value: ServiceSlug }[];
      // The query parameter a filter sets, so a filtered view can be shared.
      param: string;
      // "{count}" stands for the number of cards shown.
      resultTemplate: string;
      emptyHeading: string;
      clearLabel: string;
    };
    items: readonly WorkCard[];
    // The grid's last tile, after the cases: the next build, which could be the reader's.
    closer: { eyebrow: string; address: string; heading: string; lede: string; link: Cta };
  };
  // One line under the grid: why agency work is missing, and where white-label is explained.
  whiteLabelNote: { heading: string; lede: string; link: Cta };
  nextSteps: NextSteps;
};

// Every case, in the order the grid shows them: work in production and live first, then
// launches to come, archived work and our own prototypes. The pager and "More work" on
// each case page follow this order too.
const items = [
  {
    slug: "material-matters",
    name: "Material Matters",
    kind: "ERP · Next.js store · AI assistant",
    client: "Material Matters",
    industry: "Workplace furniture, India",
    sector: "Furniture & interiors",
    markets: ["India"],
    title: "One ERP for quotes, GST invoices, purchasing and the online store",
    fact: "One 917-product catalog behind every quote and invoice",
    chips: ["2025–present"],
    status: "in-production",
    filters: ["custom-software", "ai-agents", "web-platforms"],
    href: "/work/material-matters",
    external: { label: "materialmatters.in", href: "https://www.materialmatters.in/" },
    image: materialMatters.card.image,
  },
  {
    slug: "powertrack",
    name: "PowerTrack",
    kind: "Next.js store · Razorpay · Admin",
    client: "SAGA",
    industry: "Electrical hardware, India",
    sector: "Electrical hardware",
    markets: ["India"],
    title: "SAGA's store for India, with checkout and payments tested first",
    fact: "1,043 automated tests, 538 on checkout and payments",
    factSelfReported: true,
    chips: ["2025–present"],
    status: "live",
    filters: ["web-platforms", "custom-software"],
    href: "/work/powertrack",
    external: { label: "powertrack.online", href: "https://www.powertrack.online/" },
    image: powertrack.card.image,
  },
  {
    slug: "material-matters-estore",
    name: "Material Matters eStore",
    kind: "Next.js store · Razorpay",
    client: "Material Matters",
    industry: "Office chairs, India",
    sector: "Furniture & interiors",
    markets: ["India"],
    title: "An office chair store with GST prices, delivery and installation",
    fact: materialMattersEstore.card.fact,
    chips: ["2026"],
    status: "live",
    filters: ["web-platforms"],
    href: "/work/material-matters-estore",
    external: { label: "estore.materialmatters.in", href: "https://estore.materialmatters.in/" },
    image: materialMattersEstore.card.image,
  },
  {
    slug: "the-box-co",
    name: "The Box Co",
    kind: "PHP store · Razorpay",
    client: "The Box Co",
    industry: "Packaging manufacturing, Mumbai",
    sector: "Packaging",
    markets: ["India"],
    title: "A packaging factory's catalogue, with rates and minimums on every product",
    fact: theBoxCo.card.fact,
    chips: ["2026"],
    status: "live",
    filters: ["web-platforms"],
    href: "/work/the-box-co",
    external: { label: "theboxco.co.in", href: "https://theboxco.co.in/" },
    image: theBoxCo.card.image,
  },
  {
    slug: "abhimgaao",
    name: "abhiMgaao",
    kind: "Android app · Flutter",
    client: "Kamal Ahmad Kirana Store, Moradabad",
    industry: "Grocery retail, India",
    sector: "Food & grocery",
    markets: ["India"],
    title: "A grocery ordering app for a kirana store in Moradabad",
    fact: "1K+ installs and a 4.8 rating on Google Play",
    chips: ["October 2025"],
    status: "live",
    filters: ["mobile-apps"],
    href: "/work/abhimgaao",
    external: {
      label: "Google Play",
      href: "https://play.google.com/store/apps/details?id=com.abhimgaao.abhiMgaao",
    },
    image: abhimgaao.card.image,
  },
  {
    slug: "whatsapp-assistant",
    name: "WhatsApp Assistant",
    kind: "AI agent · WhatsApp Cloud API",
    client: "The Sixty One (61 FZCO)",
    industry: "Hardware brands, Dubai",
    sector: "Electrical hardware",
    markets: ["UAE"],
    title: "Product updates and answers to customers, in the same WhatsApp chat",
    fact: "1,000+ recipients a day, 78% open rate",
    factSelfReported: true,
    chips: [],
    status: "in-production",
    filters: ["ai-agents"],
    href: "/work/whatsapp-assistant",
    image: whatsappAssistant.card.image,
  },
  {
    slug: "zivaana",
    name: "Zivaana",
    kind: "WooCommerce store",
    client: "Zivaana Fashion",
    industry: "Ethnic wear, India",
    sector: "Fashion & jewellery",
    markets: ["India"],
    title: "An online store for a label that began at UK markets",
    fact: zivaana.card.fact,
    factSelfReported: true,
    chips: ["2026"],
    status: "live",
    filters: ["web-platforms"],
    href: "/work/zivaana",
    external: { label: "zivaanaofficial.com", href: "https://zivaanaofficial.com/" },
    image: zivaana.card.image,
  },
  {
    slug: "eubiq",
    name: "Eubiq India",
    kind: "Product website",
    client: "Eubiq India",
    industry: "Healthcare infrastructure, India",
    sector: "Healthcare",
    markets: ["India"],
    title: "A product site showing every panel and finish",
    fact: "From an empty domain to a live product site by March 2025",
    chips: ["March 2025"],
    status: "live",
    filters: ["web-platforms"],
    href: "/work/eubiq",
    external: { label: "eubiq.in", href: "https://www.eubiq.in/" },
    image: eubiq.card.image,
  },
  {
    slug: "edificio-construction",
    name: "Edificio",
    kind: "Company website · PHP",
    client: "Edificio Construction Management",
    industry: "Construction, Canada and US",
    sector: "Construction",
    markets: ["Canada", "US"],
    title: "A construction manager's site with a page per project",
    fact: "57 of 59 home-page images load only as you scroll",
    chips: ["2026, ongoing support"],
    status: "live",
    filters: ["web-platforms"],
    href: "/work/edificio-construction",
    external: { label: "edificiocmi.com", href: "https://edificiocmi.com/" },
    image: edificioConstruction.card.image,
  },
  {
    slug: "saga",
    name: "SAGA",
    kind: "Brand website · Next.js",
    client: "SAGA",
    industry: "Electrical hardware, UAE and India",
    sector: "Electrical hardware",
    markets: ["UAE", "India"],
    title: "A film-led brand site linked to the store",
    fact: "13 pages, 11 built ahead of time",
    chips: ["Relaunched January 2026"],
    status: "live",
    filters: ["web-platforms"],
    href: "/work/saga",
    external: { label: "61saga.com", href: "https://www.61saga.com/" },
    image: saga.card.image,
  },
  {
    slug: "xterra-edze",
    name: "Xterra Edze",
    kind: "Company website",
    client: "Xterra Edze",
    industry: "Our parent company, India and Canada",
    sector: "Consulting",
    markets: ["India", "Canada"],
    title: "Our parent company's site, a page for each of 40 capabilities",
    fact: "40 capabilities, a page for each",
    chips: ["2026"],
    status: "live",
    role: "Built for our parent company",
    filters: ["web-platforms"],
    href: "/work/xterra-edze",
    external: { label: "xterraedze.com", href: "https://xterraedze.com/" },
    image: xterraEdze.card.image,
  },
  {
    slug: "gler",
    name: "GLER",
    kind: "Bilingual brand site · React",
    client: "GLER",
    industry: "Electrical hardware, Dubai",
    sector: "Electrical hardware",
    markets: ["UAE"],
    title: "A video-led brand site in English and Russian",
    fact: "481 text items, each in English and Russian",
    chips: ["2026–present"],
    status: "live",
    filters: ["web-platforms"],
    href: "/work/gler",
    external: { label: "61gler.com", href: "https://www.61gler.com/" },
    image: gler.card.image,
  },
  {
    slug: "enquires-crm",
    name: "Enquiries CRM",
    kind: "AI lead CRM · Next.js",
    client: "Eubiq India, SAGA and GLER",
    industry: "Sales teams, India and UAE",
    sector: "Electrical hardware",
    markets: ["India", "UAE"],
    title: "AI that turns emails, chats and voice notes into leads for three brands",
    fact: "Keeps working if one AI provider goes down",
    chips: ["2026"],
    status: "in-production",
    filters: ["ai-agents", "custom-software"],
    href: "/work/enquires-crm",
    image: enquiresCrm.card.image,
  },
  {
    slug: "61dxb",
    name: "The Sixty One",
    kind: "Group website · HTML, CSS, JS",
    client: "The Sixty One (61 FZCO)",
    industry: "Product group, Dubai",
    sector: "Electrical hardware",
    markets: ["UAE"],
    title: "One group site for SAGA, GLER and Eubiq",
    fact: "No framework: hand-written HTML, CSS and JavaScript",
    chips: ["2025–2026"],
    status: "live",
    filters: ["web-platforms"],
    href: "/work/61dxb",
    external: { label: "61dxb.com", href: "https://61dxb.com/" },
    image: sixtyOneDxb.card.image,
  },
  {
    slug: "jk-global-trade",
    name: "JK Global Trade",
    kind: "Export catalogue",
    client: "JK Global Trade",
    industry: "Agricultural exports, India",
    sector: "Agriculture & exports",
    markets: ["India"],
    title: "A catalogue where export buyers request a quote",
    fact: jkGlobalTrade.card.fact,
    chips: ["May 2025"],
    status: "live",
    filters: ["web-platforms"],
    href: "/work/jk-global-trade",
    external: { label: "jkglobaltrade.com", href: "https://jkglobaltrade.com/" },
    image: jkGlobalTrade.card.image,
  },
  {
    slug: "orosilver",
    name: "OroSilver",
    kind: "WooCommerce store",
    client: "OroSilver",
    industry: "Jewellery, India",
    sector: "Fashion & jewellery",
    markets: ["India"],
    title: "A silver-jewellery store with offers and a wishlist",
    fact: orosilver.card.fact,
    chips: ["2025"],
    status: "live",
    filters: ["web-platforms"],
    href: "/work/orosilver",
    external: { label: "orosilver.in", href: "https://orosilver.in/" },
    image: orosilver.card.image,
  },
  {
    slug: "sanatan-gifts",
    name: "Sanatan Gifts",
    kind: "WooCommerce store",
    client: "Sanatan Gifts",
    industry: "Handcrafted idols and gifts, India",
    sector: "Gifts & handicrafts",
    markets: ["India"],
    title: "A store for handcrafted idols, with buying guides",
    fact: sanatanGifts.card.fact,
    chips: ["2026"],
    status: "live",
    filters: ["web-platforms"],
    href: "/work/sanatan-gifts",
    external: { label: "sanatangifts.com", href: "https://sanatangifts.com/" },
    image: sanatanGifts.card.image,
  },
  {
    slug: "butterswipe",
    name: "Butterswipe",
    kind: "Admin panel · Next.js",
    client: "Butterswipe",
    industry: "SEO-audit software",
    sector: "Software (SaaS)",
    markets: [],
    title: "One admin panel for orders, finance and users",
    fact: butterswipe.card.fact,
    chips: ["2025"],
    status: "in-production",
    role: "In a four-developer Next.js team",
    filters: ["custom-software"],
    href: "/work/butterswipe",
    image: butterswipe.card.image,
  },
  {
    slug: "malila",
    name: "Malila",
    kind: "Installable web app · Launch film",
    client: "Malila & Co.",
    industry: "Restaurants, India",
    sector: "Food & grocery",
    markets: ["India"],
    title: "A nutrition app built around Indian meals",
    fact: "Installable prototype v0.9 and a launch film",
    chips: ["2026"],
    status: "pre-launch",
    filters: ["mobile-apps", "web-platforms"],
    href: "/work/malila",
    image: malila.card.image,
  },
  {
    slug: "arzi",
    name: "Arzi",
    kind: "Web app · Private beta",
    client: "Arzi",
    industry: "Public services, India",
    sector: "Public services",
    markets: ["India"],
    title: "Photos and signatures fitted to each form's upload rules, on the phone",
    fact: arzi.card.fact,
    chips: ["2026–present"],
    status: "pre-launch",
    role: "Our co-founder's own product",
    filters: ["web-platforms", "ai-agents"],
    href: "/work/arzi",
    external: { label: "Read about Arzi", href: "https://shujaurrahman.com/arzi" },
    image: arzi.card.image,
  },
  {
    slug: "iitr-built-environment-lab",
    name: "Built Environment Lab",
    kind: "ML research · Lab website",
    client: "Built Environment Lab, IIT Roorkee",
    industry: "Academic research, India",
    sector: "Research",
    markets: ["India"],
    title: "Fatigue-detection research and a website for an IIT Roorkee lab",
    fact: "95% accuracy detecting fatigue from eye blinks (unpublished)",
    factSelfReported: true,
    chips: ["January–March 2025"],
    status: "live",
    role: "Research internship",
    filters: ["web-platforms"],
    href: "/work/iitr-built-environment-lab",
    external: { label: "Lab website", href: "https://builtandenvironmentlab.vercel.app/" },
    image: iitrBuiltEnvironmentLab.card.image,
  },
  {
    slug: "amu-papers",
    name: "AMU Papers",
    kind: "Web platform · AI answers",
    client: "AMU Papers",
    industry: "Education, India",
    sector: "Education",
    markets: ["India"],
    title: "Past exam papers with AI-drafted answers",
    fact: amuPapers.card.fact,
    factSelfReported: true,
    chips: ["2024"],
    status: "offline",
    role: "Solo build by our co-founder",
    filters: ["ai-agents", "web-platforms"],
    href: "/work/amu-papers",
    image: amuPapers.card.image,
  },
  {
    slug: "lab-tracker",
    name: "Lab Tracker",
    kind: "Django web app · GitHub API",
    client: "Department of Computer Science, Aligarh Muslim University",
    industry: "Education, India",
    sector: "Education",
    markets: ["India"],
    title: "Students' lab work followed through GitHub, with reports for teachers",
    fact: labTracker.card.fact,
    factSelfReported: true,
    chips: ["October 2024"],
    status: "offline",
    role: "Navigation UI, in a student team",
    filters: ["custom-software", "web-platforms"],
    href: "/work/lab-tracker",
    external: { label: "Code on GitHub", href: "https://github.com/azmisaud/LabTracker" },
    image: labTracker.card.image,
  },
  {
    slug: "covisurance",
    name: "Covisurance",
    kind: "Insurance web app · PHP",
    client: "Covisurance",
    industry: "Health insurance, India",
    sector: "Insurance",
    markets: ["India"],
    title: "Apply for health cover, pay and claim online",
    fact: covisurance.card.fact,
    chips: ["2022"],
    status: "offline",
    role: "Solo build by our co-founder",
    filters: ["web-platforms", "custom-software"],
    href: "/work/covisurance",
    image: covisurance.card.image,
  },
  {
    slug: "ai-feasibility-analyzer",
    name: "AI Feasibility Analyzer",
    kind: "ML prototype · Flask",
    client: "AI Integration Feasibility Analyzer",
    industry: "AI adoption",
    markets: [],
    title: "Should a business adopt AI yet? A yes or no, with the reasons",
    fact: aiFeasibilityAnalyzer.card.fact,
    chips: ["November 2024"],
    status: "prototype",
    role: "Solo prototype, synthetic data",
    filters: ["ai-agents"],
    href: "/work/ai-feasibility-analyzer",
    external: { label: "Code on GitHub", href: "https://github.com/shujaurrahman/ai-integration-feasibility" },
    image: aiFeasibilityAnalyzer.card.image,
  },
] as const satisfies readonly WorkCard[];

/**
 * How many cards name each value, most first (ties keep the list's own order), leaving out
 * values no card names.
 */
function tally<Name extends string>(names: readonly Name[], of: (card: WorkCard) => readonly Name[]) {
  const cards: readonly WorkCard[] = items;
  return names
    .map((name) => ({ name, count: cards.filter((card) => of(card).includes(name)).length }))
    .filter(({ count }) => count > 0)
    .sort((a, b) => b.count - a.count);
}

const sectorCounts = tally(sectors, (card) => (card.sector ? [card.sector] : []));
const marketCounts = tally(markets, (card) => card.markets);

// The owner's figures, less the head count, then the countries counted from the cards.
const [projectsShipped, years, , clients] = company.stats;

export const workPage = {
  meta: {
    title: "Case studies: ERPs, AI agents, apps and sites",
    description:
      "Case studies from PixelKrafts: ERPs, online stores, AI agents, mobile apps and company sites for clients in India, the UAE, Canada and the US.",
  },
  hero: {
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Work", href: "/work" },
    ],
    eyebrow: "Work",
    eyebrowDetail: `${items.length} case studies`,
    heading: "ERPs, apps, AI agents and websites,",
    accent: "running in four countries.",
    lede: "Software we built for distributors, retailers, brands, builders and researchers in India, the UAE, Canada and the US. Most cases link to the live product, so you can check it yourself. Figures we report ourselves are marked Self-reported.",
    keyFacts: [
      ...[projectsShipped, clients, years].map(({ value, label }) => ({ value, label })),
      { value: String(marketCounts.length), label: "countries served" },
    ],
    cta: ctas.primary,
  },
  flagship: {
    eyebrow: "Outcomes delivered",
    eyebrowDetail: "Flagship work",
    heading: "Four builds in daily use,",
    accent: "with the numbers to show it.",
    lede: "An ERP, an online store, a mobile app and an AI agent, each live or in production today.",
    readLabel: "Read the case",
    allLink: { label: `All ${items.length} case studies`, href: "/work#cases" },
    items: [
      {
        slug: "material-matters",
        summary:
          "Sales, quoting, GST invoicing, purchasing, ledger and HR on one ERP, with the same catalog feeding the public store.",
        figures: [
          { value: "917", label: "products in one catalog behind every quote and the store", selfReported: false },
          { value: "150+", label: "ERP API routes in production", selfReported: false },
          { value: "0", label: "failures moving 778 products and 1,371 media files", selfReported: false },
        ],
      },
      {
        slug: "powertrack",
        summary: "SAGA's direct-to-consumer store, on Razorpay checkout with a custom admin.",
        figures: [
          { value: "1,043", label: "automated tests run before every release", selfReported: true },
          { value: "538", label: "of them on checkout and payments", selfReported: true },
        ],
      },
      {
        slug: "abhimgaao",
        summary: "Browse, order with cash on delivery and follow the delivery on a map. Built in four weeks.",
        figures: [
          { value: "1K+", label: "installs on Google Play", selfReported: false },
          { value: "4.8", label: "rating on Google Play", selfReported: false },
        ],
      },
      {
        slug: "whatsapp-assistant",
        summary:
          "Sends product updates for The Sixty One's brands and answers customers' common questions in the same chat.",
        figures: [
          { value: "1,000+", label: "recipients a day", selfReported: true },
          { value: "78%", label: "open rate on updates", selfReported: true },
          { value: "60%", label: "less manual support work", selfReported: true },
        ],
      },
    ],
  },
  reach: {
    eyebrow: "Reach",
    heading: `${sectorCounts.length} industries,`,
    accent: `${marketCounts.length} countries.`,
    sectorsLabel: "Case studies by industry",
    marketsLabel: "Case studies by country",
    sectors: sectorCounts,
    markets: marketCounts,
  },
  explorer: {
    eyebrow: "All case studies",
    heading: "Every case study,",
    accent: "by the service behind it.",
    lede: `${items.length} of our ${projectsShipped.value} projects, written up with what we built and what it changed.`,
    filters: {
      ariaLabel: "Filter case studies by service",
      allLabel: "All work",
      // Each service under its menu name, in menu order. Case studies name their services the same way.
      options: services.map(({ name, slug }) => ({ label: name, value: slug })),
      param: "service",
      resultTemplate: "{count} case studies",
      emptyHeading: "Nothing here yet.",
      clearLabel: "Show all work",
    },
    items,
    closer: {
      eyebrow: "Next build",
      address: "yourbrand.com",
      heading: "Your project here.",
      lede: "Tell us what is slowing your business down. We reply within one business day with what we would build first.",
      link: ctas.primary,
    },
  },
  whiteLabelNote: {
    heading: "Agency work stays private",
    lede: "We never list work built under a partner's brand.",
    link: { label: "How white-label works", href: "/white-label" },
  },
  nextSteps,
} as const satisfies WorkPage;
