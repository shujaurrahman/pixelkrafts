import { CompanyDetails } from "@/components/about/company-details";
import { DisciplineList } from "@/components/about/discipline-list";
import { FeatureList } from "@/components/about/feature-list";
import { Locations } from "@/components/about/locations";
import { ReachMap } from "@/components/about/reach-map";
import { FounderNote } from "@/components/sections/founder-note";
import { NextSteps } from "@/components/sections/next-steps";
import { Offices } from "@/components/sections/offices";
import { PageHero } from "@/components/sections/page-hero";
import { StatBand } from "@/components/sections/stat-band";
import { TrustStandards } from "@/components/sections/trust-standards";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { aboutPage } from "@/content/about";
import { pageMetadata } from "@/lib/metadata";

const { meta, hero, reach, numbers, principles, team, whereWeWork, offices, companyDetails, nextSteps } = aboutPage;

export const metadata = pageMetadata({ title: meta.title, description: meta.description, path: "/about" });

export default function AboutPage() {
  return (
    <main id="main">
      <PageHero {...hero} media={<ReachMap {...reach} />} />

      <StatBand items={numbers.items} heading={numbers.heading} />

      <Section id="principles" tone="tint" aria-labelledby="principles-heading">
        <Container>
          <SectionHeader id="principles-heading" title={principles.heading} lede={principles.lede} />
          <FeatureList items={principles.items} numbered />
        </Container>
      </Section>

      <TrustStandards />

      <FounderNote tone="tint" />

      <Section id="team" aria-labelledby="team-heading">
        <Container>
          <SectionHeader id="team-heading" title={team.heading} lede={team.lede} />
          <DisciplineList items={team.items} />
        </Container>
      </Section>

      {/* From 1080px the heading and the company card share the left column and the places sit beside them; stacked, the card comes last. */}
      <Section id="where-we-work" tone="tint" aria-labelledby="where-we-work-heading">
        <Container className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:grid-rows-[auto_1fr] lg:gap-x-16">
          <SectionHeader
            id="where-we-work-heading"
            title={whereWeWork.heading}
            lede={whereWeWork.lede}
            className="lg:col-start-1 lg:row-start-1"
          />
          <Locations items={whereWeWork.items} className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start" />
          <div className="mt-8 sm:mt-12 lg:col-start-1 lg:row-start-2 lg:mt-0 lg:self-start">
            <CompanyDetails heading={companyDetails.heading} items={companyDetails.items} />
          </div>
          <Offices {...offices} as="h3" className="mt-10 sm:mt-16 lg:col-span-2 lg:row-start-3" />
        </Container>
      </Section>

      <NextSteps {...nextSteps} />
    </main>
  );
}
