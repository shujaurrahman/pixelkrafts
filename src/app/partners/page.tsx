import { Reveal } from "@/components/motion/reveal";
import { OfferingTile } from "@/components/offering/offering-tile";
import { ContactBand } from "@/components/sections/contact-band";
import { Faq } from "@/components/sections/faq";
import { PageHero } from "@/components/sections/page-hero";
import { PictureTiles } from "@/components/sections/picture-tiles";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { offeringBySlug } from "@/content/offerings";
import { partnersPage } from "@/content/partners";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ ...partnersPage.meta, path: "/partners" });

export default function PartnersPage() {
  const { hero, steps, systems, faq, contact } = partnersPage;

  return (
    <main id="main">
      <PageHero {...hero} />
      <section id="how" aria-labelledby="how-heading" className="pt-section-tight pb-section">
        <Container>
          <SectionHeader id="how-heading" title={steps.heading} />
          <PictureTiles items={steps.items} columns={4} ordered />
        </Container>
      </section>
      <section id="systems" aria-labelledby="systems-heading" className="pb-section">
        <Container>
          <SectionHeader id="systems-heading" title={systems.heading} />
          <Reveal stagger={90} className="grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2 lg:gap-x-8">
            {systems.slugs.map((slug) => (
              <OfferingTile key={slug} offering={offeringBySlug(slug)} />
            ))}
          </Reveal>
        </Container>
      </section>
      <Faq items={faq} />
      <ContactBand {...contact} />
    </main>
  );
}
