import Link from "next/link";
import type { ReactNode } from "react";
import { Logo, wordmark } from "@/components/brand/logo";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { isWebLink, SmartLink } from "@/components/ui/smart-link";
import { footer } from "@/content/footer";
import type { Href, IconName } from "@/content/types";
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

const contactRows: readonly { icon: IconName; label: string; href: Href }[] = [
  { icon: "mail", ...footer.contact.email },
  { icon: "call", ...footer.contact.phone },
  { icon: "whatsapp", ...footer.contact.whatsapp },
];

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
 * The footer: a paper card floating on a violet gradient. The card holds the
 * statement (with a call to action, hidden on pages that close with their
 * own), every page by group, how to reach us beside the two offices, then the
 * promises and the legal line. Under the card the name runs large across the
 * violet and rises as it scrolls in.
 */
export function SiteFooter() {
  return (
    // Clipped rather than hidden, so the footer isn't a scroll container and the
    // name's rise follows the page's scroll.
    <footer className="relative isolate flow-root overflow-hidden supports-[overflow:clip]:overflow-clip">
      <div aria-hidden="true" className={styles.backdrop} />

      <Container className="pt-10 sm:pt-20 lg:pt-24">
        <div className={cx(styles.card, "tone-page rounded-panel px-5 py-8 sm:px-10 sm:py-14 lg:px-16 lg:py-16")}>
          <div className="grid gap-8 sm:gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16">
            <div>
              <Link href="/" aria-label={footer.homeLabel} className="-m-1 inline-flex p-1 text-[1.75rem] leading-none sm:text-[2.25rem]">
                <Logo />
              </Link>
              <p className="mt-6 max-w-[22ch] font-display text-[clamp(2rem,4.4vw,3.5rem)] max-sm:text-[1.75rem] sm:mt-8 leading-[1.04] font-normal tracking-[-0.03em] text-balance text-ink">
                {footer.statement.heading} <span className="block text-brand">{footer.statement.accent}</span>
              </p>
              <p className="mt-4 max-w-[40rem] text-copy sm:mt-6 text-pretty text-graphite">{footer.statement.lede}</p>
            </div>
            <div data-footer-cta className="grid gap-3 sm:flex sm:flex-wrap">
              <ButtonLink href={footer.cta.link.href} arrow>
                {footer.cta.link.label}
              </ButtonLink>
              <ButtonLink href={footer.cta.secondary.href} variant="secondary" arrow>
                {footer.cta.secondary.label}
              </ButtonLink>
            </div>
          </div>

          <nav
            aria-label={footer.navLabel}
            className={cx(
              "mt-10 grid grid-cols-[auto_auto] justify-between gap-x-6 gap-y-8 border-t border-line pt-8 sm:mt-14 sm:gap-y-10 sm:pt-12 md:grid-cols-[repeat(4,auto)] lg:mt-16",
              tracks,
            )}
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

          {/* How to reach us, then the offices, then the social links: one row from
              1080px; below it the social links come up beside the contacts. */}
          <div className={cx("mt-8 grid gap-x-6 gap-y-8 border-t border-line pt-8 sm:mt-12 sm:grid-flow-dense sm:grid-cols-2 sm:gap-y-10 sm:pt-12", tracks)}>
            <div>
              <h2 className={labelClass}>{footer.contact.heading}</h2>
              <address className="mt-3.5 not-italic">
                <ul className="grid text-small">
                  {contactRows.map((row) => (
                    <li key={row.href} className="flex">
                      <SmartLink href={row.href} className="flex items-center gap-2.5 py-1.5 text-ink">
                        <Icon name={row.icon} className="size-4 text-slate" />
                        <span className="sweep tabular-nums">{row.label}</span>
                        {isWebLink(row.href) ? <Icon name="arrow-up-right" className="size-3.5 text-slate" /> : null}
                      </SmartLink>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 flex max-w-[16rem] gap-2.5 text-caption text-slate">
                  <Icon name="clock" className="mt-0.5 size-4" />
                  {footer.contact.hours}
                </p>
              </address>
            </div>

            {/* Two tracks wide; each office lines up with a column above it. On a
                phone the two offices sit side by side too, like the page links. */}
            <div className="sm:col-span-2 sm:grid sm:grid-cols-subgrid">
              <h2 className={cx(labelClass, "sm:col-span-2")}>{footer.offices.heading}</h2>
              <ul className="mt-3.5 grid gap-y-8 max-sm:grid-cols-2 max-sm:gap-x-5 sm:col-span-2 sm:grid-cols-subgrid">
                {footer.offices.items.map(({ href, office }) => (
                  <li key={office.city} className="flex flex-col items-start text-small">
                    <SmartLink href={href} className="font-display text-[1.25rem] leading-snug font-medium text-ink transition-[color] hover:text-brand">
                      <span className="sweep">{office.city}</span>
                    </SmartLink>
                    <span className="mt-1 font-mono text-micro text-slate uppercase">
                      {office.kind} · {office.country}
                    </span>
                    <p className="mt-3 text-graphite">
                      {office.lines.slice(0, -1).map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </p>
                    <SmartLink href={office.map} className="mt-2 inline-flex min-h-6 items-center gap-1.5 text-caption text-slate transition-[color] hover:text-ink">
                      <Icon name="pin" className="size-4" />
                      <span className="sweep">{footer.offices.mapLabel}</span>
                      <span className="sr-only">, {office.city}</span>
                      {/* Dropped in the narrow phone columns, where it would sit alone at the edge. */}
                      <Icon name="arrow-up-right" className="size-3.5 max-sm:hidden" />
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className={labelClass}>{footer.socialsLabel}</h2>
              {/* Pulled left by the icons' inset, so each mark lines up under the label. */}
              <ul className="mt-2.5 -ms-3 flex gap-1">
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
          </div>

          <div className="mt-8 border-t border-line pt-6 sm:mt-12 sm:pt-8">
            <ul className="flex flex-wrap gap-x-8 gap-y-2 text-small">
              {footer.trust.map((item) => (
                <li key={item.label} className="flex">
                  <SmartLink href={item.href} className="inline-flex min-h-6 items-center gap-2 text-slate transition-[color] hover:text-ink">
                    <Icon name={item.icon} className="text-faint" />
                    <span className="sweep">{item.label}</span>
                  </SmartLink>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-col gap-3 text-caption text-slate lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
                <p className="text-balance">{footer.copyright.replace("{year}", String(year))}</p>
                {/* A static file, not a page, so a plain link. */}
                <a href={footer.llms.href} className="inline-flex min-h-6 items-center transition-[color] hover:text-ink">
                  <span className="sweep">{footer.llms.label}</span>
                </a>
              </div>
              <ul className="flex flex-wrap gap-x-6 gap-y-1">
                {footer.legal.map((link) => (
                  <li key={link.href} className="flex">
                    <SmartLink href={link.href} className="inline-flex min-h-6 items-center transition-[color] hover:text-ink">
                      <span className="sweep">{link.label}</span>
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </div>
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
