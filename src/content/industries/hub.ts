import { ctas } from "@/content/global";
import type { Hero, PageMeta } from "@/content/types";

export const industriesHub = {
  meta: {
    title: "Industries we build for",
    description:
      "Retail, real estate, manufacturing, exports, education and healthcare: the problems we hear most in each, what we would build first, and real work in that space.",
  },
  hero: {
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Industries", href: "/industries" },
    ],
    eyebrow: "Industries",
    eyebrowDetail: "By industry · by team",
    heading: "Software for the way your industry works.",
    accent: "See what we would build first.",
    lede: "Pick your industry or your team. Each page shows the problems we hear most, what we would build first, a normal day with it running, and real work in that space.",
    cta: ctas.primary,
    secondaryCta: ctas.call,
  },
  byIndustry: {
    id: "by-industry",
    eyebrow: "By industry",
    heading: "Pick your industry",
    lede: "Six industries we know well, each with its own page.",
  },
  byTeam: {
    id: "by-team",
    eyebrow: "By team",
    heading: "Or start from your team",
    lede: "The problem each team brings us most, and what we would build first.",
  },
} as const satisfies {
  meta: PageMeta;
  hero: Hero;
  byIndustry: { id: string; eyebrow: string; heading: string; lede: string };
  byTeam: { id: string; eyebrow: string; heading: string; lede: string };
};

// Words shared by the hub and every industry page.
export const industryLabels = {
  hubCrumb: { label: "Industries", href: "/industries" },
  eyebrow: "Industry",
  explore: "Explore",
  stockPhoto: "Stock photo",
  first: "What we would build first",
  problems: { eyebrow: "The problem", fix: "The fix" },
  build: {
    eyebrow: "What we would build first",
    heading: "Start with one.",
    accent: "Add the next when you are ready.",
  },
  day: { eyebrow: "A normal day", runsOn: "Runs on" },
  proof: { eyebrow: "Proof", heading: "Work we have delivered in this space", link: { label: "See all work", href: "/work" } },
  faq: "Questions people ask",
  others: { eyebrow: "Other industries", heading: "See another industry", all: "All industries" },
  team: { problem: "The problem", first: "What we would build first", offerings: "Products and services", cases: "Work" },
} as const;
