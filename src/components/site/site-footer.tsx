import Link from "next/link";
import { Logo } from "@/components/brand/logo";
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

const linkClass = cx(styles.link, "text-slate hover:text-ink");

const contactRows: readonly { icon: IconName; label: string; href: Href }[] = [
  { icon: "mail", ...footer.contact.email },
  { icon: "phone", ...footer.contact.phone },
  { icon: "whatsapp", ...footer.contact.whatsapp },
];

/**
 * The light footer: a violet call to action (hidden on home, which closes with
 * its own), the brand and how to reach us beside every page by group, the
 * three offices as cards, the promises, and the legal line under a large
 * faded wordmark.
 */
export function SiteFooter() {
  return (
    <footer className="tone-tint relative isolate overflow-hidden border-t border-line">
      {/* Soft violet light at the top corners, a dot grid fading down. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 -left-32 size-[34rem] rounded-full bg-brand/10 blur-3xl" />
        <div className="absolute -top-48 right-0 size-[30rem] rounded-full bg-[rgb(170_190_255/0.22)] blur-3xl" />
        <div className="dot-grid absolute inset-x-0 top-0 h-80 mask-b-from-0% mask-b-to-100% opacity-60" />
      </div>

      <Container>
        <div data-footer-cta className="pt-14 sm:pt-20">
          <div
            className={cx(
              styles.cta,
              "tone-brand relative overflow-hidden rounded-panel px-6 py-10 shadow-card sm:px-12 sm:py-12 lg:flex lg:items-center lg:justify-between lg:gap-12",
            )}
          >
            <div className="max-w-xl">
              <p className="font-display text-heading text-balance">{footer.cta.heading}</p>
              <p className="mt-3 text-copy">{footer.cta.body}</p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3 lg:mt-0 lg:flex-none">
              <ButtonLink href={footer.cta.link.href} arrow>
                {footer.cta.link.label}
              </ButtonLink>
              <ButtonLink href={footer.cta.secondary.href} variant="secondary" arrow>
                {footer.cta.secondary.label}
              </ButtonLink>
            </div>
          </div>
        </div>

        <div className="grid gap-12 py-14 sm:py-16 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-16">
          <div>
            <Link href="/" aria-label={footer.homeLabel} className="-m-1 inline-flex p-1 text-[2.25rem] leading-none">
              <Logo />
            </Link>
            <p className="mt-5 max-w-sm text-small text-slate">{footer.tagline}</p>

            <address className="mt-8 grid gap-3 text-small not-italic">
              <p className="font-mono text-micro text-faint uppercase">{footer.contact.heading}</p>
              {contactRows.map((row) => (
                <SmartLink key={row.href} href={row.href} className={cx(styles.contact, "group flex items-center gap-3 text-ink")}>
                  <span className={cx(styles.tile, "grid size-9 flex-none place-items-center rounded-lg border border-line bg-paper text-brand")}>
                    <Icon name={row.icon} className="size-[1.125rem]" />
                  </span>
                  <span className={styles.link}>{row.label}</span>
                </SmartLink>
              ))}
              <p className="flex items-center gap-3 text-slate">
                <span className="grid size-9 flex-none place-items-center rounded-lg border border-line bg-paper text-faint">
                  <Icon name="clock" className="size-[1.125rem]" />
                </span>
                {footer.contact.hours}
              </p>
            </address>

            <ul className="mt-8 flex gap-2">
              {footer.socials.map((profile) => (
                <li key={profile.url}>
                  <SmartLink
                    href={profile.url}
                    className="inline-flex h-9 items-center rounded-pill border border-line bg-paper px-4 text-caption font-medium text-ink transition-colors hover:border-brand hover:text-brand"
                  >
                    <span aria-hidden="true">{profile.label}</span>
                    <span className="sr-only">{profile.name}</span>
                  </SmartLink>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label={footer.navLabel} className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-4">
            {footer.columns.map((group) => (
              <div key={group.title}>
                <p className="font-mono text-micro text-faint uppercase">{group.title}</p>
                <ul className="mt-4 grid gap-3 text-small">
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
        </div>

        <section aria-labelledby="footer-offices" className="border-t border-line py-12">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <h2 id="footer-offices" className="font-display text-title text-ink">
              {footer.offices.heading}
            </h2>
            <p className="flex items-baseline gap-5">
              <span className="font-mono text-micro text-faint uppercase">{footer.offices.detail}</span>
              <SmartLink href={footer.offices.all.href} className={cx(styles.link, "text-small font-medium text-brand")}>
                {footer.offices.all.label}
              </SmartLink>
            </p>
          </div>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {footer.offices.items.map(({ href, office }) => (
              // The city name is the card's link (stretched over the card); the
              // map link sits above it, so the two never nest.
              <li key={office.city} className={cx(styles.office, "group relative flex flex-col rounded-card border border-line bg-paper p-5 sm:p-6")}>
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

        <ul className="flex flex-wrap gap-x-8 gap-y-3 border-t border-line py-6 text-small">
          {footer.trust.map((item) => (
            <li key={item.label}>
              <SmartLink href={item.href} className="group inline-flex items-center gap-2 text-slate transition-colors hover:text-ink">
                <Icon name={item.icon} className="text-brand transition-transform duration-300 group-hover:scale-110" />
                <span className={styles.link}>{item.label}</span>
              </SmartLink>
            </li>
          ))}
        </ul>

        <div className="flex flex-col gap-4 border-t border-line py-6 text-caption text-slate lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-1">
            <p>{footer.copyright.replace("{year}", String(year))}</p>
            <p className="text-faint">{footer.contact.registration}</p>
          </div>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {footer.legal.map((link) => (
              <li key={link.href}>
                <SmartLink href={link.href} className={linkClass}>
                  {link.label}
                </SmartLink>
              </li>
            ))}
            <li>
              {/* A static file, not a page, so a plain link. */}
              <a href={footer.llms.href} className={linkClass}>
                {footer.llms.label}
              </a>
            </li>
          </ul>
        </div>
      </Container>

      {/* The name, large and faded, cut by the bottom edge of the page. */}
      <svg aria-hidden="true" viewBox="0 0 1000 150" className={cx(styles.wordmark, "px-gutter")}>
        <defs>
          <linearGradient id="footer-wordmark" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--color-brand)" stopOpacity="0.22" />
            <stop offset="1" stopColor="var(--color-brand)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <text
          x="500"
          y="138"
          textAnchor="middle"
          textLength="990"
          lengthAdjust="spacingAndGlyphs"
          fontSize="176"
          fill="url(#footer-wordmark)"
        >
          PIXELKRAFTS
        </text>
      </svg>
    </footer>
  );
}
