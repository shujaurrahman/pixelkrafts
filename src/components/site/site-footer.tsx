import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { SmartLink } from "@/components/ui/smart-link";
import { footer } from "@/content/footer";

// The year the site was built, so prerendered pages never read the visitor's clock.
const year = new Date().getFullYear();

const linkClass = "text-on-ink-muted transition-colors hover:text-paper";

/** The dark footer: a closing call to action, every page by group, contact and legal. */
export function SiteFooter() {
  return (
    <footer className="tone-ink">
      <Container>
        <div className="grid gap-8 border-b border-divider py-14 md:grid-cols-[1fr_auto] md:items-end">
          <div className="max-w-xl">
            <p className="font-display text-heading text-paper">{footer.cta.heading}</p>
            <p className="mt-3 text-copy">{footer.cta.body}</p>
          </div>
          <ButtonLink href={footer.cta.link.href}>{footer.cta.link.label}</ButtonLink>
        </div>

        <div className="grid gap-12 py-14 lg:grid-cols-[minmax(0,20rem)_1fr]">
          <div>
            <Link href="/" aria-label={footer.homeLabel} className="-m-1 inline-block p-1 text-[2.25rem]">
              <Logo surface="dark" />
            </Link>
            <p className="mt-5 text-small text-copy">{footer.tagline}</p>

            <address className="mt-8 grid gap-2 text-small not-italic">
              <p className="font-mono text-micro text-on-ink-muted uppercase">{footer.contact.heading}</p>
              <SmartLink href={footer.contact.email.href} className="inline-flex items-center gap-2.5 text-paper hover:text-brand-bright">
                <Icon name="mail" className="text-on-ink-muted" />
                {footer.contact.email.label}
              </SmartLink>
              <SmartLink href={footer.contact.phone.href} className="inline-flex items-center gap-2.5 text-paper hover:text-brand-bright">
                <Icon name="phone" className="text-on-ink-muted" />
                {footer.contact.phone.label}
              </SmartLink>
              <SmartLink href={footer.contact.whatsapp.href} className="inline-flex items-center gap-2.5 text-paper hover:text-brand-bright">
                <Icon name="whatsapp" className="text-on-ink-muted" />
                {footer.contact.whatsapp.label}
              </SmartLink>
              <span className="mt-2 flex gap-2.5 text-copy">
                <Icon name="pin" className="mt-0.5 text-on-ink-muted" />
                <span>
                  {footer.contact.office.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </span>
              </span>
            </address>
          </div>

          <nav aria-label={footer.navLabel} className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-4">
            {footer.columns.map((group) => (
              <div key={group.title}>
                <p className="font-mono text-micro text-on-ink-muted uppercase">{group.title}</p>
                <ul className="mt-4 grid gap-2.5 text-small">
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

        <ul className="flex flex-wrap gap-x-8 gap-y-3 border-t border-divider py-6 text-small">
          {footer.trust.map((item) => (
            <li key={item.label}>
              <SmartLink href={item.href} className="inline-flex items-center gap-2 text-copy hover:text-paper">
                <Icon name={item.icon} className="text-brand-bright" />
                {item.label}
              </SmartLink>
            </li>
          ))}
        </ul>

        <div className="flex flex-col gap-4 border-t border-divider py-6 text-caption text-on-ink-muted lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-1">
            <p>{footer.copyright.replace("{year}", String(year))}</p>
            <p>{footer.contact.registration}</p>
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
            {footer.socials.map((profile) => (
              <li key={profile.url}>
                <SmartLink href={profile.url} className={linkClass}>
                  <span aria-hidden="true">{profile.label}</span>
                  <span className="sr-only">{profile.name}</span>
                </SmartLink>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
