import { CheckSection } from "@/components/sections/check-section";
import { ContactBand } from "@/components/sections/contact-band";
import { PageHero } from "@/components/sections/page-hero";
import { PictureTiles } from "@/components/sections/picture-tiles";
import { Stats } from "@/components/sections/stats";
import { WorkBand } from "@/components/sections/work-band";
import { Container } from "@/components/ui/container";
import { JsonLd } from "@/components/ui/json-ld";
import { SectionHeader } from "@/components/ui/section-header";
import { PartnerChain } from "@/components/white-label/partner-chain";
import { ctas, organizationRef } from "@/content/global";
import { company } from "@/content/site";
import { whiteLabelPage } from "@/content/white-label";
import { casesBySlug } from "@/content/work";
import { pageMetadata } from "@/lib/metadata";

const path = "/white-label";

export const metadata = pageMetadata({ ...whiteLabelPage.meta, path });

const service = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: whiteLabelPage.meta.title,
  description: whiteLabelPage.meta.description,
  url: new URL(path, company.url).href,
  provider: organizationRef,
};

export default function WhiteLabelPage() {
  const { hero, chain, terms, steps, rules, work, contact } = whiteLabelPage;

  return (
    <main id="main">
      <JsonLd data={service} />
      <PageHero {...hero} media={<PartnerChain {...chain} />} />
      <Container className="pt-section-tight">
        <Stats items={terms} />
      </Container>
      <section id="how" aria-labelledby="how-heading" className="py-section">
        <Container>
          <SectionHeader id="how-heading" title={steps.heading} />
          <PictureTiles items={steps.items} columns={4} ordered />
        </Container>
      </section>
      <CheckSection id="rules" tone="ink" {...rules} />
      <WorkBand heading={work.heading} items={casesBySlug(work.slugs)} />
      <ContactBand {...contact} cta={ctas.whiteLabel} />
    </main>
  );
}
