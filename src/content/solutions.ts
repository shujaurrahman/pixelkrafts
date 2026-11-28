import { ctas } from "@/content/global";
import type { CaseSlug, Hero, IconName, OfferingSlug, PageMeta } from "@/content/types";

type Solution = {
  id: string;
  label: string;
  icon: IconName;
  // What hurts, in the visitor's words.
  problem: string;
  // What we would build first, in plain words.
  first: string;
  offerings: readonly OfferingSlug[];
  // Delivered work in this space; slugs without a published case are skipped.
  cases: readonly CaseSlug[];
};

const industries = [
  {
    id: "retail",
    label: "Retail & e-commerce",
    icon: "bag",
    problem: "Shoppers leave carts behind, ask the same questions on WhatsApp, and find your competitors first.",
    first: "A fast online store with cart reminders, a WhatsApp helper for common questions, and pages that AI search can recommend.",
    offerings: ["store-engine", "whatsapp-agent", "ai-search-visibility"],
    cases: ["powertrack", "material-matters-estore", "the-box-co", "zivaana", "orosilver", "sanatan-gifts", "abhimgaao"],
  },
  {
    id: "real-estate",
    label: "Real estate & construction",
    icon: "building",
    problem: "Enquiries come from many places, and buyers cannot see your past projects clearly.",
    first: "A project-led website that shows your work, and one list that catches every enquiry.",
    offerings: ["web-platforms", "lead-desk", "ai-search-visibility"],
    cases: ["edificio-construction"],
  },
  {
    id: "manufacturing",
    label: "Manufacturing & distribution",
    icon: "factory",
    problem: "Quotes, stock, invoices and dealer orders live in different spreadsheets that never agree.",
    first: "One system from quote to cash, with a shared catalogue, GST invoices and an assistant staff can ask.",
    offerings: ["business-os", "lead-desk", "team-assistant"],
    cases: ["material-matters", "saga", "gler", "61dxb"],
  },
  {
    id: "exports",
    label: "Exports & trade",
    icon: "globe",
    problem: "Overseas buyers judge you by your website, and replies across time zones are slow.",
    first: "A clear, trusted website for global buyers, and an agent that replies on WhatsApp while you sleep.",
    offerings: ["web-platforms", "whatsapp-agent", "ai-search-visibility"],
    cases: ["jk-global-trade", "whatsapp-assistant", "61dxb"],
  },
  {
    id: "education",
    label: "Education",
    icon: "graduation",
    problem: "Students and researchers cannot find what they need, and staff answer the same questions every term.",
    first: "A simple, searchable website, and an assistant that answers from your own documents.",
    offerings: ["web-platforms", "team-assistant", "mobile-apps"],
    cases: ["iitr-built-environment-lab", "amu-papers"],
  },
  {
    id: "healthcare",
    label: "Healthcare & insurance",
    icon: "heart",
    problem: "People need clear, trustworthy answers fast, and paperwork slows every request down.",
    first: "A clear website that builds trust, and AI helpers that handle routine questions and forms.",
    offerings: ["web-platforms", "voice-agent", "ai-agents", "whatsapp-agent"],
    cases: ["eubiq", "covisurance"],
  },
] as const satisfies readonly Solution[];

const teams = [
  {
    id: "sales",
    label: "Sales",
    icon: "target",
    problem: "Leads hide in inboxes and nobody follows up in time.",
    first: "Lead Desk: every enquiry in one list, typed in by AI, with follow-up reminders.",
    offerings: ["lead-desk", "whatsapp-agent", "ai-agents"],
    cases: ["enquires-crm"],
  },
  {
    id: "support",
    label: "Customer support",
    icon: "chat",
    problem: "The same questions arrive all day, and customers wait overnight for answers.",
    first: "A WhatsApp Agent that answers from your own documents and hands hard chats to a person.",
    offerings: ["whatsapp-agent", "voice-agent", "team-assistant", "ai-agents"],
    cases: ["whatsapp-assistant"],
  },
  {
    id: "operations",
    label: "Operations",
    icon: "repeat",
    problem: "Work moves by copy and paste, and nobody sees the real picture until month end.",
    first: "Business OS, so quotes, orders, stock and invoices run on one screen.",
    offerings: ["business-os", "custom-software", "ai-agents"],
    cases: ["material-matters", "powertrack"],
  },
  {
    id: "marketing",
    label: "Marketing",
    icon: "chart",
    problem: "Your website does not convert, and AI tools recommend your competitors.",
    first: "A faster, clearer website, then monthly work to get you named in AI answers.",
    offerings: ["ai-search-visibility", "web-platforms", "store-engine"],
    cases: ["eubiq", "xterra-edze"],
  },
] as const satisfies readonly Solution[];

export const solutionsPage = {
  meta: {
    title: "Solutions by industry and team",
    description:
      "Pick your industry or team and see the problem we fix first, the products and services that solve it, and work we have delivered.",
  },
  hero: {
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Solutions", href: "/solutions" },
    ],
    eyebrow: "Solutions",
    eyebrowDetail: "By industry · by team",
    heading: "Find your problem.",
    accent: "See what we would build first.",
    lede: "Pick the industry you work in or the team you lead. Each one shows the problem we hear most, what we would build first, and real work in that space.",
    cta: ctas.primary,
    secondaryCta: ctas.call,
  },
  groups: [
    { id: "by-industry", eyebrow: "By industry", heading: "Solutions by industry", items: industries },
    { id: "by-team", eyebrow: "By team", heading: "Solutions by team", items: teams },
  ],
  labels: {
    jump: "Jump to",
    problem: "The problem",
    first: "What we would build first",
    offerings: "Products and services",
    cases: "Work in this space",
  },
} as const satisfies {
  meta: PageMeta;
  hero: Hero;
  groups: readonly { id: string; eyebrow: string; heading: string; items: readonly Solution[] }[];
  labels: Record<string, string>;
};

/** Every solution in page order: industries, then teams. */
export const allSolutions: readonly Solution[] = [...industries, ...teams];
