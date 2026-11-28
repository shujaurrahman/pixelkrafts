import Link from "next/link";
import type { ReactNode } from "react";
import { Logo } from "@/components/brand/logo";
import { XterraEdzeLogo } from "@/components/brand/xterra-edze-logo";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { SmartLink } from "@/components/ui/smart-link";
import { footer } from "@/content/footer";
import type { Href, IconName } from "@/content/types";
import { cx } from "@/lib/cx";
import styles from "./site-footer.module.css";

// The year the site was built, so prerendered pages never read the visitor's clock.
const year = new Date().getFullYear();

const linkClass = cx(styles.link, "text-graphite hover:text-ink");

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
 * The footer: a paper card floating on a violet gradient, after Antino's. The
 * card holds the statement (with the calls to action, hidden on home, which
 * closes with its own), every page by group, how to reach us, the three
 * offices, the promises and Xterra Edze's mark, then the legal line. Under the
 * card the name runs large across the violet and rises as it scrolls in.
 */
export function SiteFooter() {
  return (
    <footer className="relative isolate overflow-hidden">
      <div aria-hidden="true" className={styles.backdrop} />

      <Container className="pt-14 sm:pt-20 lg:pt-24">
        <div className={cx(styles.card, "tone-page rounded-panel px-5 py-10 sm:px-10 sm:py-14 lg:px-16 lg:py-16")}>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16">
            <div>
              <Link href="/" aria-label={footer.homeLabel} className="-m-1 inline-flex p-1 text-[1.875rem] leading-none sm:text-[2.125rem]">
                <Logo />
              </Link>
              <p className="mt-8 max-w-[22ch] font-display text-[clamp(2rem,4.4vw,3.5rem)] leading-[1.04] font-medium tracking-[-0.02em] text-balance text-ink">
                {footer.statement.heading} <span className="text-brand">{footer.statement.accent}</span>
              </p>
              <p className="mt-6 max-w-[40rem] text-copy text-pretty text-graphite">{footer.statement.lede}</p>
            </div>
            <div data-footer-cta className="flex flex-wrap gap-3">
              <ButtonLink href={footer.cta.link.href} arrow>
                {footer.cta.link.label}
              </ButtonLink>
              <ButtonLink href={footer.cta.secondary.href} variant="secondary" arrow>
                {footer.cta.secondary.label}
              </ButtonLink>
            </div>
          </div>

          <div className="mt-14 grid gap-12 border-t border-line pt-12 lg:mt-16 lg:grid-cols-[minmax(0,1fr)_minmax(14rem,17rem)] lg:gap-16">
            <nav aria-label={footer.navLabel} className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
              {footer.columns.map((group) => (
                <div key={group.title}>
                  <p className="font-mono text-micro text-slate uppercase">{group.title}</p>
                  <ul className="mt-5 grid gap-3 text-small">
                    {group.links.map((link) => (
                      <li key={link.href}>
                        <SmartLink href={link.href} className={linkClass}>
                          {link.label}
                        </SmartLink>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>

            <address className="not-italic">
              <p className="font-mono text-micro text-slate uppercase">{footer.contact.heading}</p>
              <ul className="mt-5 grid gap-3 text-small sm:grid-cols-2 lg:grid-cols-1">
                {contactRows.map((row) => (
                  <li key={row.href}>
                    <SmartLink href={row.href} className={cx(styles.contact, "group flex items-center gap-3 text-ink")}>
                      <span className={cx(styles.tile, "grid size-9 flex-none place-items-center rounded-full border border-line bg-paper text-brand")}>
                        <Icon name={row.icon} className="size-[1.0625rem]" />
                      </span>
                      <span className={cx(styles.link, "tabular-nums")}>{row.label}</span>
                    </SmartLink>
                  </li>
                ))}
                <li className="flex items-start gap-3 text-slate">
                  <span className="grid size-9 flex-none place-items-center rounded-full border border-line bg-paper text-slate">
                    <Icon name="clock" className="size-[1.0625rem]" />
                  </span>
                  <span className="pt-2 text-caption">{footer.contact.hours}</span>
                </li>
              </ul>
              <p className="sr-only">{footer.socialsLabel}</p>
              <ul className="mt-6 flex gap-2.5">
                {footer.socials.map((profile) => (
                  <li key={profile.url}>
                    <SmartLink href={profile.url} className={cx(styles.social, "grid size-11 place-items-center rounded-full border border-line bg-panel text-ink")}>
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
            </address>
          </div>

          <section aria-labelledby="footer-offices" className="mt-14 border-t border-line pt-12">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
              <h2 id="footer-offices" className="font-display text-title text-ink">
                {footer.offices.heading}
              </h2>
              <p className="flex items-baseline gap-5">
                <span className="font-mono text-micro text-slate uppercase">{footer.offices.detail}</span>
                <SmartLink href={footer.offices.all.href} className={cx(styles.link, "text-small font-medium text-brand")}>
                  {footer.offices.all.label}
                </SmartLink>
              </p>
            </div>
            <ul className="mt-6 grid gap-4 md:grid-cols-3">
              {footer.offices.items.map(({ href, office }) => (
                // The city name is the card's link (stretched over the card); the
                // map link sits above it, so the two never nest.
                <li key={office.city} className={cx(styles.office, "group relative flex flex-col rounded-card border border-line bg-panel p-5 sm:p-6")}>
                  <span className="flex items-start justify-between gap-4">
                    <span className="flex items-center gap-3">
                      <span className="grid size-10 flex-none place-items-center rounded-full bg-brand/10 text-brand">
                        <Icon name="pin" className="size-5" />
                      </span>
                      <span>
                        <SmartLink
                          href={href}
                          className="block font-display text-[1.0625rem] font-medium text-ink after:absolute after:inset-0 after:rounded-card"
                        >
                          {office.city}
                        </SmartLink>
                        <span className="block text-caption text-slate">
                          {office.kind} · {office.country}
                        </span>
                      </span>
                    </span>
                    <Icon name="arrow" className={cx(styles.arrow, "size-5 text-faint group-hover:text-brand")} />
                  </span>
                  <span className="mt-5 block text-small text-slate">
                    {office.lines.slice(0, -1).map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </span>
                  <SmartLink href={office.map} className={cx(styles.link, "relative z-10 mt-auto self-start pt-5 text-caption font-medium text-brand")}>
                    {footer.offices.mapLabel}
                  </SmartLink>
                </li>
              ))}
            </ul>
          </section>

          <div className="mt-12 flex flex-col gap-6 border-t border-line pt-6 lg:flex-row lg:items-center lg:justify-between">
            <ul className="flex flex-wrap gap-x-8 gap-y-3 text-small">
              {footer.trust.map((item) => (
                <li key={item.label}>
                  <SmartLink href={item.href} className="group inline-flex items-center gap-2 text-slate transition-colors hover:text-ink">
                    <Icon name={item.icon} className="text-brand transition-transform duration-300 group-hover:scale-110" />
                    <span className={styles.link}>{item.label}</span>
                  </SmartLink>
                </li>
              ))}
            </ul>
            {/* Xterra Edze's mark in one colour, so the footer keeps a single accent. */}
            <SmartLink href={footer.parent.href} className={cx(styles.parent, "inline-flex min-h-hit items-center gap-3 self-start text-slate lg:self-auto")}>
              <span className="font-mono text-micro uppercase">{footer.parent.label}</span>
              <XterraEdzeLogo className="text-[1.125rem]" />
            </SmartLink>
          </div>

          <div className="mt-6 flex flex-col gap-4 border-t border-line pt-6 text-caption text-slate lg:flex-row lg:items-end lg:justify-between">
            <div className="grid gap-1">
              <p>{footer.copyright.replace("{year}", String(year))}</p>
              <p>{footer.parent.line}</p>
              <p>
                {footer.contact.registration.label}:{" "}
                <span className="whitespace-nowrap tabular-nums">{footer.contact.registration.number}</span>
              </p>
            </div>
            <ul className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-micro uppercase lg:justify-end">
              {footer.legal.map((link) => (
                <li key={link.href}>
                  <SmartLink href={link.href} className={cx(styles.link, "text-slate hover:text-ink")}>
                    {link.label}
                  </SmartLink>
                </li>
              ))}
              <li>
                {/* A static file, not a page, so a plain link. */}
                <a href={footer.llms.href} className={cx(styles.link, "text-slate hover:text-ink")}>
                  {footer.llms.label}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </Container>

      {/* The name, large across the violet, cut by the bottom edge of the page. */}
      <svg aria-hidden="true" viewBox="0 0 1000 150" className={cx(styles.wordmark, "px-gutter")}>
        <defs>
          <linearGradient id="footer-wordmark" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0.5" />
            <stop offset="1" stopColor="#fff" stopOpacity="0.04" />
          </linearGradient>
        </defs>
        <text x="500" y="138" textAnchor="middle" textLength="990" lengthAdjust="spacingAndGlyphs" fontSize="176" fill="url(#footer-wordmark)">
          PIXELKRAFTS
        </text>
      </svg>
    </footer>
  );
}
