import Link from "next/link";
import type { ReactNode } from "react";
import { Logo, wordmark } from "@/components/brand/logo";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { SmartLink } from "@/components/ui/smart-link";
import { footer } from "@/content/footer";
import type { Cta } from "@/content/types";
import { cx } from "@/lib/cx";
import styles from "./site-footer.module.css";

// The year the site was built, so prerendered pages never read the visitor's clock.
const year = new Date().getFullYear();

/**
 * From 1080px the page links and the band under them share these four tracks,
 * so the offices and the social links sit under the columns above them. Each
 * track stops at its longest line, and the space left over goes between them.
 */
const tracks =
  "lg:grid-cols-[minmax(0,15rem)_minmax(0,15rem)_minmax(0,13rem)_minmax(0,6rem)] lg:justify-between";

const labelClass = "font-mono text-eyebrow text-slate uppercase";

// Rows are a full 44px tap target on phones and tighten to the text from 760px.
const rowClass = "min-h-11 md:min-h-0 md:py-1.5";

// Line marks for the social profiles, drawn like the icon set: 24-unit box, 1.5 stroke.
const socialMarks: Record<string, ReactNode> = {
  LinkedIn: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
      <path d="M8 10.5v6M8 7.6v.01M11.5 16.5v-6M11.5 13.2a2.6 2.6 0 0 1 5.2 0v3.3" />
    </>
  ),
  Instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="3.8" />
      <path d="M17.1 6.9v.01" />
    </>
  ),
};

/**
 * The footer: a paper card floating on a violet gradient, with every page by group,
 * then how to reach us beside the two offices. Under the card the name runs large
 * across the violet and rises as it scrolls in. On phones each group of pages folds
 * away under its name, so the card is short and every row is easy to tap.
 */
export function SiteFooter() {
  return (
    // Clipped rather than hidden, so the footer isn't a scroll container and the
    // name's rise follows the page's scroll.
    <footer className="relative isolate flow-root overflow-hidden supports-[overflow:clip]:overflow-clip">
      <div aria-hidden="true" className={styles.backdrop} />

      <Container className="pt-8 sm:pt-16">
        <div className={cx(styles.card, "tone-page rounded-[12px] px-5 pt-6 pb-7 sm:px-10 sm:py-12 lg:px-16 lg:py-14")}>
          <div className="flex items-center justify-between gap-6">
            <Link href="/" aria-label={footer.homeLabel} className="-m-1 inline-flex p-1 text-[1.75rem] leading-none sm:text-[2.25rem]">
              <Logo />
            </Link>
            <ul className="flex gap-2">
              {footer.socials.map((profile) => (
                <li key={profile.url}>
                  <SmartLink
                    href={profile.url}
                    className="grid size-11 place-items-center rounded-full border border-line text-graphite transition-[color,background-color,border-color] hover:border-line-strong hover:bg-panel hover:text-ink"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="size-5"
                    >
                      {socialMarks[profile.label]}
                    </svg>
                    <span className="sr-only">{profile.name}</span>
                  </SmartLink>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label={footer.navLabel} className="mt-6 sm:mt-14">
            {/* Phones: one row per group, opened by tapping its name. Not exclusive, so two can be open to compare. */}
            <div className="border-t border-line md:hidden">
              {footer.columns.map((group) => (
                <details key={group.title} className={cx(styles.group, "group border-b border-line")}>
                  <summary className="flex min-h-13 cursor-pointer list-none items-center gap-2.5 font-mono text-eyebrow text-ink uppercase [&::-webkit-details-marker]:hidden">
                    <Icon name="plus" className="size-4 text-slate transition-transform duration-(--duration-fast) group-open:rotate-45" />
                    {group.title}
                  </summary>
                  <PageLinks links={group.links} className="ps-6.5 pb-3" />
                </details>
              ))}
            </div>

            {/* From 760px: every group open, one column each. */}
            <div className={cx("grid gap-x-4 max-md:hidden md:grid-cols-[repeat(4,auto)] md:justify-between lg:gap-x-6", tracks)}>
              {footer.columns.map((group) => (
                <div key={group.title}>
                  <h2 className={labelClass}>{group.title}</h2>
                  <PageLinks links={group.links} className="mt-3.5" />
                </div>
              ))}
            </div>
          </nav>

          <div className={cx("mt-8 grid gap-x-6 gap-y-8 md:mt-12 md:border-t md:border-line md:pt-10 sm:grid-cols-2", tracks)}>
            <div>
              <h2 className={labelClass}>{footer.contact.heading}</h2>
              <address className="mt-2 not-italic md:mt-3.5">
                <ul className="grid text-small">
                  {footer.contact.links.map((link) => (
                    <li key={link.href} className="flex">
                      <SmartLink href={link.href} className={cx("flex items-center gap-2.5 text-ink", rowClass)}>
                        <Icon name={link.icon} className="size-4 text-slate" />
                        <span className="sweep tabular-nums">{link.label}</span>
                      </SmartLink>
                    </li>
                  ))}
                </ul>
              </address>
            </div>

            {/* Two tracks wide, so each office lines up with a column above it. Packed to
                the top, or the grid would spread the contact list's extra height between
                the heading and the offices. */}
            <div className="lg:col-span-2 lg:grid lg:grid-cols-subgrid lg:content-start">
              <h2 className={cx(labelClass, "lg:col-span-2")}>{footer.offices.heading}</h2>
              <ul className="mt-2 grid gap-x-5 gap-y-5 md:mt-3.5 md:gap-y-8 lg:col-span-2 lg:grid-cols-subgrid">
                {footer.offices.items.map(({ href, office }) => (
                  <li key={office.city} className="text-small text-graphite">
                    <div className="flex flex-wrap items-center gap-x-2.5">
                      <SmartLink href={href} className={cx("inline-flex items-center font-medium text-ink transition-[color] hover:text-brand", rowClass)}>
                        <span className="sweep">
                          {office.city}, {office.country}
                        </span>
                      </SmartLink>
                      <span className="font-mono text-micro text-slate uppercase">{office.kind}</span>
                    </div>
                    {/* The country is in the line above, so the address stops before it. */}
                    {office.lines
                      .filter((line) => line !== office.country)
                      .map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-2 border-t border-line pt-5 text-caption text-slate sm:mt-12 sm:pt-6 lg:flex-row lg:items-center lg:justify-between">
            <p className="text-balance">{footer.copyright.replace("{year}", String(year))}</p>
            <ul className="-mb-2 flex flex-wrap gap-x-5 sm:gap-x-6 lg:mb-0">
              {footer.legal.map((link) => (
                <li key={link.href} className="flex">
                  <SmartLink href={link.href} className="inline-flex min-h-10 items-center transition-[color] hover:text-ink lg:min-h-6">
                    <span className="sweep">{link.label}</span>
                  </SmartLink>
                </li>
              ))}
              {/* A static file, not a page, so a plain link. */}
              <li className="flex">
                <a href={footer.llms.href} className="inline-flex min-h-10 items-center transition-[color] hover:text-ink lg:min-h-6">
                  <span className="sweep">{footer.llms.label}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </Container>

      {/* The name, large across the violet, cut by the bottom edge of the page. */}
      <svg aria-hidden="true" viewBox={`0 0 ${wordmark.width} ${wordmark.height}`} className={cx(styles.wordmark, "px-gutter")}>
        <defs>
          <linearGradient id="footer-wordmark" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2={wordmark.height}>
            <stop offset="0" stopColor="#fff" stopOpacity="0.5" />
            <stop offset="1" stopColor="#fff" stopOpacity="0.06" />
          </linearGradient>
        </defs>
        <g fill="url(#footer-wordmark)">
          <path d={wordmark.letters} />
          <rect x={wordmark.square.x} y={wordmark.square.y} width={wordmark.square.size} height={wordmark.square.size} />
        </g>
      </svg>
    </footer>
  );
}

/** One group's pages, in a column. */
function PageLinks({ links, className }: { links: readonly Cta[]; className?: string }) {
  return (
    <ul className={cx("grid text-small", className)}>
      {links.map((link) => (
        <li key={link.href} className="flex">
          <SmartLink href={link.href} className={cx("inline-flex items-center text-graphite transition-[color] hover:text-ink", rowClass)}>
            <span className="sweep">{link.label}</span>
          </SmartLink>
        </li>
      ))}
    </ul>
  );
}
