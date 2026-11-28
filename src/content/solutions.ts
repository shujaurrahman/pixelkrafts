import { ctas } from "@/content/global";
import { industries, industryCases, resolveOffering, teams } from "@/content/industries";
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

// Built from the industry pages and team cards, so both always say the same thing.
const industrySolutions: readonly Solution[] = industries.map((industry) => ({
  id: industry.slug,
  label: industry.label,
  icon: industry.icon,
  problem: industry.problem,
  first: industry.first,
  offerings: industry.build.flatMap(({ slug }) => resolveOffering(slug)?.slug ?? []),
  cases: industryCases(industry).map(({ slug }) => slug),
}));

const teamSolutions: readonly Solution[] = teams.map(({ id, label, icon, problem, first, offerings, cases }) => ({
  id,
  label,
  icon,
  problem,
  first,
  offerings: offerings.flatMap((slug) => resolveOffering(slug)?.slug ?? []),
  cases,
}));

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
    { id: "by-industry", eyebrow: "By industry", heading: "Solutions by industry", items: industrySolutions },
    { id: "by-team", eyebrow: "By team", heading: "Solutions by team", items: teamSolutions },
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
export const allSolutions: readonly Solution[] = [...industrySolutions, ...teamSolutions];
