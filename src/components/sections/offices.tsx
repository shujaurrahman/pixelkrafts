import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { SectionHeader } from "@/components/ui/section-header";
import { SmartLink } from "@/components/ui/smart-link";
import { labels } from "@/content/global";
import { locationHref, locations, officesHeading } from "@/content/locations";
import { cx } from "@/lib/cx";

/**
 * Both offices as large cards, the head office first and dark. The city opens its
 * page; the line at the foot opens the address in Google Maps.
 */
export function Offices() {
  return (
    <section id="offices" aria-labelledby="offices-heading" className="py-section">
      <Container>
        <SectionHeader id="offices-heading" title={officesHeading} />
        <Reveal as="ul" stagger={100} className="grid gap-4 md:grid-cols-2 lg:gap-6">
          {locations.map(({ slug, office }, index) => (
            <li
              key={slug}
              className={cx(
                "sweep-host relative isolate flex min-h-[20rem] flex-col overflow-hidden rounded-[12px] p-6 sm:min-h-[24rem] sm:p-10",
                index === 0 ? "tone-ink" : "tone-tint",
              )}
            >
              <span aria-hidden="true" className="dot-grid absolute inset-0 -z-10 mask-[linear-gradient(200deg,#000,transparent_60%)]" />
              <p className="text-small text-copy">
                {office.kind}, {office.country}
              </p>
              <h3 className="mt-auto text-page">
                <SmartLink href={locationHref(slug)} className="after:absolute after:inset-0 after:rounded-[12px]">
                  <span className="sweep">{office.city}</span>
                </SmartLink>
              </h3>
              <div className="mt-3 flex flex-wrap items-end justify-between gap-x-8 gap-y-1">
                <address className="text-copy not-italic">
                  {office.lines.slice(0, -1).map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
                <SmartLink href={office.map} className="relative inline-flex min-h-hit items-center gap-2 font-medium text-accent">
                  <Icon name="pin" className="size-4" />
                  {labels.openInMaps}
                  <span className="sr-only">: {office.city}</span>
                </SmartLink>
              </div>
            </li>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
