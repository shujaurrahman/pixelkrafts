import type { Metadata } from "next";
import { siteMeta } from "@/content/global";
import { site } from "@/lib/site";

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
};

// The link-preview image that app/opengraph-image.tsx draws. A page that sets
// its own openGraph replaces its parents' openGraph, file-based image included,
// so every page names the image here.
export const shareImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: siteMeta.ogImageAlt,
} as const;

export function pageMetadata({ title, description, path }: PageMetadataInput): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: site.name,
      type: "website",
      locale: "en_IN",
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
