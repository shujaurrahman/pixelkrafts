import type { MetadataRoute } from "next";
import { industries } from "@/content/industries";
import { insights } from "@/content/insights";
import { locations } from "@/content/locations";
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
  "/industries",
  ...industries.map(({ slug }) => `/industries/${slug}`),
  "/work",
  ...cases.map(({ slug }) => `/work/${slug}`),
  "/process",
  "/white-label",
  "/partners",
  "/about",
  "/locations",
  ...locations.map(({ slug }) => `/locations/${slug}`),
  "/insights",
  ...insights.map(({ slug }) => `/insights/${slug}`),
  "/contact",
  "/privacy",
  "/terms",
  "/refund",
  "/nda",
  "/security",
];

// Articles carry the day each was published. Every other page was rebuilt and
// relaunched on the same day, so it carries that date. Change relaunchedOn when
// the pages change in bulk; give a page its own date when only it changes.
const relaunchedOn = "2026-11-28";
const publishedOn = new Map(insights.map(({ slug, published }) => [`/insights/${slug}`, published]));

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({
    url: new URL(path, site.url).href,
    lastModified: publishedOn.get(path) ?? relaunchedOn,
  }));
}
