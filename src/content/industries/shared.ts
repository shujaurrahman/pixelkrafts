import { offeringHref, offerings } from "@/content/offerings";
import type { Cta, Offering, OfferingSlug } from "@/content/types";

// A product that is not listed yet is stood in for by the service closest to it.
const standIns: Partial<Record<OfferingSlug, OfferingSlug>> = { "ai-visibility": "ai-search-visibility" };

const find = (slug: OfferingSlug) => offerings.find((offering) => offering.slug === slug);

/** The product or service behind a slug, named as its own page names it. */
export function resolveOffering(slug: OfferingSlug): Offering | undefined {
  const standIn = standIns[slug];
  return find(slug) ?? (standIn ? find(standIn) : undefined);
}

/** A link under an answer to the product or service it mentions. */
export function offeringLink(slug: OfferingSlug): Cta | undefined {
  const offering = resolveOffering(slug);
  return offering ? { label: `See ${offering.name}`, href: offeringHref(offering) } : undefined;
}
