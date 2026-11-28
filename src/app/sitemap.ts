import type { MetadataRoute } from "next";
import { insights } from "@/content/insights";
import { products } from "@/content/products";
import { services } from "@/content/services";
import { cases } from "@/content/work";
import { site } from "@/lib/site";

const paths = [
  "/",
  "/products",
  ...products.map(({ slug }) => `/products/${slug}`),
  "/services",
  ...services.map(({ slug }) => `/services/${slug}`),
  "/solutions",
  "/work",
  ...cases.map(({ slug }) => `/work/${slug}`),
  "/process",
  "/white-label",
  "/about",
  "/careers",
  "/insights",
  ...insights.map(({ slug }) => `/insights/${slug}`),
  "/contact",
  "/privacy",
  "/terms",
  "/refund",
  "/nda",
  "/security",
];

// Only the articles have a real date, the day each was published. Every other
// page leaves lastModified out rather than give crawlers a guess.
const publishedOn = new Map(insights.map(({ slug, published }) => [`/insights/${slug}`, published]));

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({ url: new URL(path, site.url).href, lastModified: publishedOn.get(path) }));
}
