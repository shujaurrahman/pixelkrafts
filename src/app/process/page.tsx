import { CheckSection } from "@/components/sections/check-section";
import { ContactBand } from "@/components/sections/contact-band";
import { Faq } from "@/components/sections/faq";
import { PageHero } from "@/components/sections/page-hero";
import { PictureTiles } from "@/components/sections/picture-tiles";
import { WorkBand } from "@/components/sections/work-band";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { processPage } from "@/content/process";
import { casesBySlug } from "@/content/work";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ ...processPage.meta, path: "/process" });

export default function ProcessPage() {
  const { hero, week, gates, handover, work, faq } = processPage;

  return (
    <main id="main">
      <PageHero {...hero} />
      <section id="week" aria-labelledby="week-heading" className="pt-section-tight pb-section">
        <Container>
          <SectionHeader id="week-heading" title={week.heading} />
          <PictureTiles items={week.items} columns={4} ordered />
        </Container>
      </section>
      <CheckSection id="gates" tone="ink" {...gates} />
      <CheckSection id="handover" flip {...handover} />
      <WorkBand heading={work.heading} items={casesBySlug(work.slugs)} />
      <Faq items={faq} />
      <ContactBand />
    </main>
  );
}
