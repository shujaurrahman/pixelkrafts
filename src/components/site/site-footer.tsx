import Link from "next/link";
import type { ReactNode } from "react";
import { Logo, wordmark } from "@/components/brand/logo";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { SmartLink } from "@/components/ui/smart-link";
import { footer } from "@/content/footer";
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
 * across the violet and rises as it scrolls in.
 */
export function SiteFooter() {
  return (
    // Clipped rather than hidden, so the footer isn't a scroll container and the
    // name's rise follows the page's scroll.
    <footer className="relative isolate flow-root overflow-hidden supports-[overflow:clip]:overflow-clip">
      <div aria-hidden="true" className={styles.backdrop} />

      <Container className="pt-10 sm:pt-16">
        <div className={cx(styles.card, "tone-page rounded-[12px] px-5 py-8 sm:px-10 sm:py-12 lg:px-16 lg:py-14")}>
          <div className="flex items-center justify-between gap-6">
            <Link href="/" aria-label={footer.homeLabel} className="-m-1 inline-flex p-1 text-[1.75rem] leading-none sm:text-[2.25rem]">
              <Logo />
            </Link>
            {/* Pulled right by the icons' inset, so the last mark lines up with the card's edge. */}
            <ul className="-me-3 flex gap-1">
              {footer.socials.map((profile) => (
                <li key={profile.url}>
                  <SmartLink
                    href={profile.url}
                    className="grid size-11 place-items-center rounded-full text-slate transition-[color,background-color] hover:bg-panel hover:text-ink"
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

          <nav
            aria-label={footer.navLabel}
            className={cx("mt-10 grid grid-cols-[auto_auto] justify-between gap-x-6 gap-y-8 sm:mt-14 sm:gap-y-10 md:grid-cols-[repeat(4,auto)]", tracks)}
          >
            {footer.columns.map((group) => (
              <div key={group.title}>
                <h2 className={labelClass}>{group.title}</h2>
                <ul className="mt-3.5 grid text-small">
                  {group.links.map((link) => (
                    <li key={link.href} className="flex">
                      <SmartLink href={link.href} className="py-1.5 text-graphite transition-[color] hover:text-ink">
                        <span className="sweep">{link.label}</span>
                      </SmartLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          <div className={cx("mt-8 grid gap-x-6 gap-y-8 border-t border-line pt-8 sm:mt-12 sm:grid-cols-2 sm:pt-10", tracks)}>
            <div>
              <h2 className={labelClass}>{footer.contact.heading}</h2>
              <address className="mt-3.5 not-italic">
                <ul className="grid text-small">
                  {footer.contact.links.map((link) => (
                    <li key={link.href} className="flex">
                      <SmartLink href={link.href} className="flex items-center gap-2.5 py-1.5 text-ink">
                        <Icon name={link.icon} className="size-4 text-slate" />
                        <span className="sweep tabular-nums">{link.label}</span>
                      </SmartLink>
                    </li>
                  ))}
                </ul>
              </address>
            </div>

            {/* Two tracks wide, so each office lines up with a column above it. */}
            <div className="lg:col-span-2 lg:grid lg:grid-cols-subgrid">
              <h2 className={cx(labelClass, "lg:col-span-2")}>{footer.offices.heading}</h2>
              <ul className="mt-5 grid grid-cols-2 gap-y-8 max-lg:gap-x-5 lg:col-span-2 lg:grid-cols-subgrid">
                {footer.offices.items.map(({ href, office }) => (
                  <li key={office.city} className="text-small text-graphite">
                    <SmartLink href={href} className="font-medium text-ink transition-[color] hover:text-brand">
                      <span className="sweep">{office.city}</span>
                    </SmartLink>
                    {office.lines.map((line) => (
                      <span key={line} className="mt-1 block">
                        {line}
                      </span>
                    ))}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 border-t border-line pt-6 text-caption text-slate sm:mt-12 lg:flex-row lg:items-center lg:justify-between">
            <p className="text-balance">{footer.copyright.replace("{year}", String(year))}</p>
            <ul className="flex flex-wrap gap-x-6 gap-y-1">
              {footer.legal.map((link) => (
                <li key={link.href} className="flex">
                  <SmartLink href={link.href} className="inline-flex min-h-6 items-center transition-[color] hover:text-ink">
                    <span className="sweep">{link.label}</span>
                  </SmartLink>
                </li>
              ))}
              {/* A static file, not a page, so a plain link. */}
              <li className="flex">
                <a href={footer.llms.href} className="inline-flex min-h-6 items-center transition-[color] hover:text-ink">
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
