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

// Shared labels on every product and service page.
export const offeringLabels = {
  product: "Product",
  service: "Service",
  learnMore: "Learn more",
  numbers: { eyebrow: "In real projects", selfReported: "Self-reported" },
  problem: "The problem",
  plain: "The solution",
  ships: "What is inside",
  steps: "How it works",
  worksWith: "Works with",
  proof: { eyebrow: "Proof", heading: "Built and running for real clients", link: { label: "See all work", href: "/work" } },
  faq: "Questions people ask",
  related: { eyebrow: "Keep exploring", heading: "Goes well with" },
} as const;
