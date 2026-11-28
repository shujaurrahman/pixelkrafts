import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { SmartLink } from "@/components/ui/smart-link";
import { notFoundPage } from "@/content/global";

const { meta, eyebrow, heading, lede, links, cta } = notFoundPage;

// Next.js adds a noindex robots tag to every not-found response itself, so a
// robots rule here would print the tag twice.
export const metadata: Metadata = meta;

// The message, centred, with the way to get in touch, then the main sections as
// white cards, each with its address in mono. It fills the first screen, so the
// footer starts below the fold.
export default function NotFound() {
  return (
    <main id="main" className="grid min-h-svh content-center">
      <PageHero eyebrow={eyebrow} heading={heading} lede={lede} cta={cta}>
        <ul className="mt-6 grid w-full gap-3 text-left sm:grid-cols-2 lg:grid-cols-4">
          {links.map((link) => (
            <li key={link.href}>
              <SmartLink
                href={link.href}
                className="group flex min-h-hit flex-col gap-3 rounded-panel border border-line bg-paper p-5 transition-colors duration-(--duration-fast) ease-out hover:border-ink"
              >
                <span className="flex items-center justify-between gap-3 font-display text-title">
                  {link.label}
                  <span
                    aria-hidden="true"
                    className="text-accent transition-transform duration-(--duration-base) ease-out group-hover:translate-x-1 motion-reduce:transition-none"
                  >
                    →
                  </span>
                </span>
                <span className="font-mono text-micro text-muted">{link.href}</span>
              </SmartLink>
            </li>
          ))}
        </ul>
      </PageHero>
    </main>
  );
}
