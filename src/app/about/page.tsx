import { ReachMap } from "@/components/about/reach-map";
import { ContactBand } from "@/components/sections/contact-band";
import { FounderNote } from "@/components/sections/founder-note";
import { Offices } from "@/components/sections/offices";
import { PageHero } from "@/components/sections/page-hero";
import { PictureTiles } from "@/components/sections/picture-tiles";
import { ProofStrip } from "@/components/sections/proof-strip";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { aboutPage } from "@/content/about";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ ...aboutPage.meta, path: "/about" });

export default function AboutPage() {
  const { hero, reach, principles, details } = aboutPage;

  return (
    <main id="main">
      <PageHero {...hero} media={<ReachMap {...reach} />} />
      <ProofStrip />
      <section id="principles" aria-labelledby="principles-heading" className="py-section">
        <Container>
          <SectionHeader id="principles-heading" title={principles.heading} />
          <PictureTiles items={principles.items} columns={4} />
        </Container>
      </section>
      <FounderNote />
      <Offices />
      <Container className="pb-section">
        <dl className="grid gap-x-8 gap-y-4 border-t border-divider pt-6 text-small md:grid-cols-3">
          {details.map((item) => (
            <div key={item.label}>
              <dt className="text-muted">{item.label}</dt>
              <dd className="mt-0.5">{item.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
      <ContactBand />
    </main>
  );
}
