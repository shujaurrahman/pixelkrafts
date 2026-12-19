import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { notFoundPage } from "@/content/global";

const { meta, ...hero } = notFoundPage;

// Next.js adds a noindex robots tag to every not-found response itself, so a
// robots rule here would print the tag twice.
export const metadata: Metadata = meta;

// It fills the first screen, so the footer starts below the fold.
export default function NotFound() {
  return (
    <main id="main" className="grid min-h-svh content-center">
      <PageHero {...hero} />
    </main>
  );
}
