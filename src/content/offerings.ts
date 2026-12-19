import { products } from "@/content/products";
import { services } from "@/content/services";
import type { Href, Offering, OfferingSlug } from "@/content/types";

export const offerings: readonly Offering[] = [...products, ...services];

export function offeringBySlug(slug: OfferingSlug): Offering {
  const found = offerings.find((offering) => offering.slug === slug);
  if (!found) throw new Error(`No offering with slug ${slug}`);
  return found;
}

export function offeringHref(offering: Pick<Offering, "kind" | "slug">): Href {
  return (offering.kind === "product" ? `/products/${offering.slug}` : `/services/${offering.slug}`) as Href;
}

// Words every product and service page shares.
export const offeringLabels = {
  more: "See how",
  inside: { product: "What it can do", service: "What you get" },
} as const;
