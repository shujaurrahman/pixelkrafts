import Image from "next/image";
import { OfferingList } from "@/components/offering/offering-list";
import { ContactBand } from "@/components/sections/contact-band";
import { Faq } from "@/components/sections/faq";
import { PageHero } from "@/components/sections/page-hero";
import { WorkBand } from "@/components/sections/work-band";
import { Container } from "@/components/ui/container";
import { JsonLd } from "@/components/ui/json-ld";
import { SectionHeader } from "@/components/ui/section-header";
import { ctas, organizationRef } from "@/content/global";
import { industryHref, industryLabels, type Industry } from "@/content/industries";
import { offeringBySlug, offeringHref } from "@/content/offerings";
import { casesForIndustry } from "@/content/work";
import { site } from "@/lib/site";
import { DayFlow } from "./day-flow";

/** One page for an industry: its photo, what we would build first, a day with it running, and our work there. */
export function IndustryView({ industry }: { industry: Industry }) {
  const { slug, label, meta, hero, photo, day, faq } = industry;
  const href = industryHref(slug);
  const build = industry.build.map(({ slug: offeringSlug, why, screen }) => ({ offering: offeringBySlug(offeringSlug), line: why, screen }));

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: meta.title,
    description: meta.description,
    serviceType: "Software development",
    url: new URL(href, site.url).href,
    provider: organizationRef,
    areaServed: ["IN", "AE", "CA", "US"],
    audience: { "@type": "BusinessAudience", name: label },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: industryLabels.build,
      itemListElement: build.map(({ offering }) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: offering.name, url: new URL(offeringHref(offering), site.url).href },
      })),
    },
  };

  return (
    <main id="main">
      <JsonLd data={schema} />
      <PageHero
        breadcrumb={[industryLabels.crumb, { label, href }]}
        {...hero}
        cta={ctas.primary}
        secondaryCta={ctas.call}
        media={
          <figure className="relative overflow-hidden rounded-[12px] bg-panel-2">
            <Image
              src={photo.image}
              alt={photo.alt}
              placeholder="blur"
              preload
              sizes="(min-width: 1320px) 1320px, 100vw"
              className="aspect-[4/3] w-full object-cover sm:aspect-[16/9] lg:aspect-[21/9]"
              style={{ objectPosition: photo.focus }}
            />
            <figcaption className="absolute right-3 bottom-3 rounded-pill bg-ink/60 px-2.5 py-1 text-caption text-paper backdrop-blur-sm">
              {industryLabels.stockPhoto}
            </figcaption>
          </figure>
        }
      />

      <section id="build" aria-labelledby="build-heading" className="pt-section-tight pb-section">
        <Container>
          <SectionHeader id="build-heading" title={industryLabels.build} />
          <OfferingList items={build} />
        </Container>
      </section>

      <DayFlow day={day} />
      <WorkBand items={casesForIndustry(slug)} />
      <Faq items={faq} />
      <ContactBand />
    </main>
  );
}
