import { OfficeCard } from "@/components/location/office-card";
import { OfferingTile } from "@/components/offering/offering-tile";
import { ContactBand } from "@/components/sections/contact-band";
import { Faq } from "@/components/sections/faq";
import { PageHero } from "@/components/sections/page-hero";
import { WorkBand } from "@/components/sections/work-band";
import { Container } from "@/components/ui/container";
import { JsonLd } from "@/components/ui/json-ld";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { organizationRef } from "@/content/global";
import { locationHref, type Location } from "@/content/locations";
import { offeringBySlug } from "@/content/offerings";
import { company } from "@/content/site";
import { casesBySlug } from "@/content/work";
import { site } from "@/lib/site";

/**
 * An office page: the hero beside the office card, local work, what we build from
 * there and a few local answers. Carries ProfessionalService data for the office,
 * joined to the one Organization.
 */
export function LocationView({ location }: { location: Location }) {
  const { slug, office, hero, work, build, faq, schema } = location;
  const url = new URL(locationHref(slug), site.url).href;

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
      <WorkBand heading={work.heading} items={casesBySlug(work.slugs)} />
      <Section id="build" tone="tint" aria-labelledby="build-heading">
        <Container>
          <SectionHeader id="build-heading" title={build.heading} />
          <div className="grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2 lg:gap-x-8 lg:gap-y-14">
            {build.slugs.map((offeringSlug) => (
              <OfferingTile key={offeringSlug} offering={offeringBySlug(offeringSlug)} />
            ))}
          </div>
        </Container>
      </Section>
      <Faq items={faq} />
      <ContactBand />
      <JsonLd data={data} />
    </main>
  );
}
