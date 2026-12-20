import type { Route } from "next";
import type { IndustrySlug } from "@/content/types";
import { education } from "./education";
import { exportsTrade } from "./exports";
import { healthcare } from "./healthcare";
import { manufacturing } from "./manufacturing";
import { realEstate } from "./real-estate";
import { restaurants } from "./restaurants";
import { retail } from "./retail";
import type { Industry } from "./types";

export { industriesHub, industryLabels } from "./hub";
export { teams } from "./teams";
export type { Industry } from "./types";

// In menu order.
export const industries: readonly Industry[] = [
  restaurants,
  retail,
  realEstate,
  manufacturing,
  exportsTrade,
  education,
  healthcare,
];

type IndustryHref = Route<`/industries/${IndustrySlug}`>;
export const industryHref = (slug: IndustrySlug): IndustryHref => `/industries/${slug}`;

export function industryBySlug(slug: string): Industry | undefined {
  return industries.find((industry) => industry.slug === slug);
}
