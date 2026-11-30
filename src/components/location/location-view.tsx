import { OfficeCard } from "@/components/location/office-card";
import { OfferingCard } from "@/components/offering/offering-card";
import { CaseCard } from "@/components/sections/case-card";
import { Checklist } from "@/components/sections/checklist";
import { Faq } from "@/components/sections/faq";
import { NextSteps } from "@/components/sections/next-steps";
import { PageHero } from "@/components/sections/page-hero";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { JsonLd } from "@/components/ui/json-ld";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { SmartLink } from "@/components/ui/smart-link";
import { snapCardSm, snapRowSm } from "@/components/ui/snap-row";
import { TextLink } from "@/components/ui/text-link";
import { labels, nextSteps, organizationRef } from "@/content/global";
import { locationHref, locations, type Location } from "@/content/locations";
import { offeringBySlug } from "@/content/offerings";
import { company } from "@/content/site";
import { workPage } from "@/content/work";
import { cx } from "@/lib/cx";
import { site } from "@/lib/site";

/**
 * An office page: the hero beside the office card, what we build from there,
 * the products and services that fit, case studies tied to the country, how to
 * visit, the other offices, and a local FAQ. Carries ProfessionalService data
 * for the office, joined to the one Organization.
 */
export function LocationView({ location }: { location: Location }) {
  const { slug, office, hero, build, offerings, cases, visit, faq, schema } = location;
  const url = new URL(locationHref(slug), site.url).href;
  const proof = cases.slugs
    .map((caseSlug) => workPage.explorer.items.find((card) => card.slug === caseSlug))
    .filter((card) => card !== undefined);
  const others = locations.filter((other) => other.slug !== slug);

  const data = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${url}#office`,
    name: schema.name,
    description: schema.description,
    url,
    image: `${company.url}/icon-512.png`,
    logo: `${company.url}/icon-512.png`,
    email: company.email.general,
    telephone: company.phone.tel,
    address: {
      "@type": "PostalAddress",
      streetAddress: office.postal.street,
      addressLocality: office.postal.locality,
      addressRegion: office.postal.region,
      postalCode: office.postal.code,
      addressCountry: office.postal.country,
    },
    hasMap: office.map,
    areaServed: schema.areaServed.map((name) => ({ "@type": "Place", name })),
    ...(schema.openingHours
      ? {
          openingHoursSpecification: {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: schema.openingHours.days,
            opens: schema.openingHours.opens,
            closes: schema.openingHours.closes,
          },
        }
      : {}),
    parentOrganization: organizationRef,
    sameAs: company.socials.map((social) => social.url),
  };

  return (
    <main id="main">
      <PageHero {...hero} aside={<OfficeCard office={office} />} />

      <Section id="build" aria-labelledby="build-heading" divider>
        <Container className="grid gap-10 max-sm:gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <SectionHeader id="build-heading" eyebrow={build.eyebrow} title={build.heading} lede={build.lede} className="mb-0" />
          <Checklist items={build.items} />
        </Container>
      </Section>

      <Section id="offerings" tone="tint" aria-labelledby="offerings-heading">
        <Container>
          <SectionHeader
            id="offerings-heading"
            eyebrow={offerings.eyebrow}
            title={offerings.heading}
            lede={offerings.lede}
          />
          {/* On phones the offerings and the cases below each scroll sideways in one row, as on the home page. */}
          <ul className={cx("grid gap-4 sm:grid-cols-2 lg:grid-cols-3", snapRowSm)}>
            {offerings.slugs.map((offeringSlug) => (
              <li key={offeringSlug} className={snapCardSm}>
                <OfferingCard offering={offeringBySlug(offeringSlug)} showKind />
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section id="proof" aria-labelledby="proof-heading">
        <Container>
          <SectionHeader
            id="proof-heading"
            eyebrow={cases.eyebrow}
            title={cases.heading}
            lede={cases.lede}
            action={<TextLink href="/work">See all work</TextLink>}
          />
          <ul className={cx(proof.length === 2 ? "grid gap-5 md:grid-cols-2" : "grid gap-5 md:grid-cols-2 lg:grid-cols-3", snapRowSm)}>
            {proof.map((card) => (
              <li key={card.slug} className={snapCardSm}>
                <CaseCard card={card} row sizes="(min-width: 1080px) 33vw, (min-width: 760px) 50vw, 100vw" />
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section id="visit" tone="tint" aria-labelledby="visit-heading">
        <Container className="grid gap-10 max-sm:gap-8 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeader id="visit-heading" title={visit.heading} lede={visit.lede} className="mb-6" />
            <Checklist items={visit.notes} />
            <div className="mt-6">
              <TextLink href={office.map}>{labels.openInMaps}</TextLink>
            </div>
          </div>
          <div>
            <h3 className="font-display text-title">Our other offices</h3>
            <ul className="mt-4 grid gap-3 sm:mt-5">
              {others.map((other) => (
                <li key={other.slug}>
                  <SmartLink
                    href={locationHref(other.slug)}
                    className="group/office flex items-center justify-between gap-4 rounded-card bg-paper p-4 ring-1 sm:p-5 ring-line transition-shadow duration-(--duration-base) hover:shadow-card hover:ring-line-strong motion-reduce:transition-none"
                  >
                    <span className="flex items-start gap-3">
                      <Icon name="pin" className="mt-1 size-5 flex-none text-brand" />
                      <span>
                        <span className="block font-display text-title">
                          {other.office.city}
                          <span className="ms-2 font-mono text-micro text-muted uppercase">{other.office.kind}</span>
                        </span>
                        <span className="mt-1 block text-small text-pretty text-copy">{other.summary}</span>
                      </span>
                    </span>
                    <span aria-hidden="true" className="text-brand transition-transform group-hover/office:translate-x-1">
                      →
                    </span>
                  </SmartLink>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      <Faq heading={faq.heading} items={faq.items} />

      <NextSteps {...nextSteps} />
      <JsonLd data={data} />
    </main>
  );
}
