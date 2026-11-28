import type { Route } from "next";
import { workPage, type WorkCard } from "@/content/work";
import type { IndustrySlug } from "@/content/types";
import { education } from "./education";
import { exportsTrade } from "./exports";
import { healthcare } from "./healthcare";
import { manufacturing } from "./manufacturing";
import { realEstate } from "./real-estate";
import { retail } from "./retail";
import type { Industry } from "./types";

export { industriesHub, industryLabels } from "./hub";
export { offeringLink, resolveOffering } from "./shared";
export { teams } from "./teams";
export type { DayStep, Industry, Team, TeamId } from "./types";

// In menu order.
export const industries: readonly Industry[] = [retail, realEstate, manufacturing, exportsTrade, education, healthcare];

export type IndustryHref = Route<`/industries/${IndustrySlug}`>;
export const industryHref = (slug: IndustrySlug): IndustryHref => `/industries/${slug}`;

export function industryBySlug(slug: string): Industry | undefined {
  return industries.find((industry) => industry.slug === slug);
}

// Pinned work first, then other work in the industry's sectors, strongest evidence first.
export function industryCases(industry: Industry, limit = 3): readonly WorkCard[] {
  const cards: readonly WorkCard[] = workPage.explorer.items;
  const pinned = industry.cases.flatMap((slug) => cards.filter((card) => card.slug === slug));
  const more = cards.filter(
    (card) => card.sector && industry.sectors.includes(card.sector) && !industry.cases.includes(card.slug),
  );
  return [...pinned, ...more].slice(0, limit);
}
