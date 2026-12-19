import { offeringBySlug, offeringHref } from "@/content/offerings";
import type { Cta, OfferingSlug } from "@/content/types";

/** A link under an answer to the product or service it mentions. */
export function offeringLink(slug: OfferingSlug): Cta {
  const offering = offeringBySlug(slug);
  return { label: `See ${offering.name}`, href: offeringHref(offering) };
}
