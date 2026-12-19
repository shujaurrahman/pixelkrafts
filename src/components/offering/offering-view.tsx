import type { ReactNode } from "react";
import { ContactBand } from "@/components/sections/contact-band";
import { Faq } from "@/components/sections/faq";
import { PageHero } from "@/components/sections/page-hero";
import { PictureTiles } from "@/components/sections/picture-tiles";
import { WorkBand } from "@/components/sections/work-band";
import { Container } from "@/components/ui/container";
import { JsonLd } from "@/components/ui/json-ld";
import { SectionHeader } from "@/components/ui/section-header";
import { ctas, organizationRef } from "@/content/global";
import { offeringHref, offeringLabels } from "@/content/offerings";
import type { Cta, Offering } from "@/content/types";
import type { WorkCase } from "@/content/work";
import { site } from "@/lib/site";

type OfferingViewProps = {
  offering: Offering;
  /** The overview page above this one. */
  parent: Cta;
  /** Its screen, full width under the heading. */
  media?: ReactNode;
  /** Takes the place of the standard opening. */
  hero?: ReactNode;
  /** Our work like it, strongest first. */
  work: readonly WorkCase[];
  /** What the closing band says, when it is not the usual line. */
  closing?: ReactNode;
};

/** The page of one product or service: its screen, six things inside it, our work like it and a few questions. */
export function OfferingView({ offering, parent, media, hero, work, closing }: OfferingViewProps) {
  const { name, meta, inside, faq } = offering;
  const href = offeringHref(offering);

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description: meta.description,
    serviceType: name,
    url: new URL(href, site.url).href,
    provider: organizationRef,
    areaServed: ["IN", "AE", "CA", "US"],
  };

  return (
    <main id="main">
      <JsonLd data={schema} />
      {hero ?? (
        <PageHero
          breadcrumb={[parent, { label: name, href }]}
          {...offering.hero}
          cta={ctas.primary}
          secondaryCta={ctas.call}
          media={media}
        />
      )}

      <section id="inside" aria-labelledby="inside-heading" className="pt-section-tight pb-section">
        <Container>
          <SectionHeader id="inside-heading" title={offeringLabels.inside[offering.kind]} />
          <PictureTiles items={inside} />
        </Container>
      </section>

      <WorkBand items={work} />
      <Faq items={faq} />
      {closing ?? <ContactBand />}
    </main>
  );
}
