import { InsightList } from "@/components/insights/insight-list";
import { ContactBand } from "@/components/sections/contact-band";
import { PageHero } from "@/components/sections/page-hero";
import { Container } from "@/components/ui/container";
import { insights, insightsPage } from "@/content/insights";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ ...insightsPage.meta, path: "/insights" });

export default function InsightsPage() {
  return (
    <main id="main">
      <PageHero {...insightsPage.hero} />
      <section aria-label={insightsPage.meta.title} className="pb-section">
        <Container>
          <InsightList posts={insights} />
        </Container>
      </section>
      <ContactBand />
    </main>
  );
}
