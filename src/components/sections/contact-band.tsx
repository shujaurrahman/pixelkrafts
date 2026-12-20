import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { SmartLink } from "@/components/ui/smart-link";
import { contactBand } from "@/content/global";
import { contactLinks } from "@/content/site";
import type { Cta } from "@/content/types";
import { cx } from "@/lib/cx";
import styles from "./contact-band.module.css";

type ContactBandProps = {
  heading?: string;
  lede?: string;
  cta?: Cta;
};

/**
 * The end of every page: a dark panel lit from below, one line, the button, and every
 * address and number written out. On a phone the footer right below lists those, so they
 * are left out here.
 */
export function ContactBand({ heading = contactBand.heading, lede = contactBand.lede, cta = contactBand.cta }: ContactBandProps) {
  return (
    <section id="contact-band" aria-labelledby="contact-band-heading" className="pb-section">
      <Container>
        <Reveal className="tone-ink relative isolate overflow-hidden rounded-[12px] px-4 py-10 sm:px-12 sm:py-20 lg:px-20 lg:py-24">
          <div aria-hidden="true" className={cx(styles.rays, "-z-10")} />
          <div aria-hidden="true" className={cx(styles.core, "-z-10")} />
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-20">
            <div>
              <h2 id="contact-band-heading" className="max-w-[12em] text-page text-balance text-paper">
                {heading}
              </h2>
              <p className="mt-4 max-w-[30em] text-lede text-pretty text-copy sm:mt-6">{lede}</p>
              <div className="mt-7 flex flex-wrap gap-2 sm:mt-10 sm:gap-3">
                <ButtonLink href={cta.href}>{cta.label}</ButtonLink>
                <ButtonLink href={contactBand.call.href} variant="secondary">
                  {contactBand.call.label}
                </ButtonLink>
              </div>
            </div>
            <ul className="grid text-lede max-sm:hidden">
              {contactLinks.map((link) => (
                <li key={link.href} className="border-b border-divider first:border-t">
                  <SmartLink href={link.href} className="flex min-h-14 items-center gap-3.5 pr-6 text-paper sm:min-h-16">
                    <Icon name={link.icon} className="size-5 text-brand-bright" />
                    <span className="sweep tabular-nums">{link.label}</span>
                  </SmartLink>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
