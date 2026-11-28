import { CompanyDetails } from "@/components/about/company-details";
import { DisciplineList } from "@/components/about/discipline-list";
import { FeatureList } from "@/components/about/feature-list";
import { Locations } from "@/components/about/locations";
import { ParentCompany } from "@/components/about/parent-company";
import { ReachMap } from "@/components/about/reach-map";
import { TeamGrid } from "@/components/about/team-grid";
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

const { meta, hero, reach, numbers, principles, leadership, team, whereWeWork, offices, companyDetails, parent, nextSteps } = aboutPage;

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

      <Section id="leadership" tone="tint" aria-labelledby="leadership-heading">
        {/* The page's 5fr/7fr split, but from 760px rather than 1080px: between those widths the leaders' tiles would otherwise fill the full width and grow too large. */}
        <Container className="grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-x-16">
          <SectionHeader
            id="leadership-heading"
            title={leadership.heading}
            lede={leadership.lede}
            className="md:sticky md:top-[calc(var(--header-h)+2rem)] md:mb-0 md:self-start"
          />
          <TeamGrid items={leadership.items} />
        </Container>
      </Section>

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
          <div className="mt-12 lg:col-start-1 lg:row-start-2 lg:mt-0 lg:self-start">
            <CompanyDetails heading={companyDetails.heading} items={companyDetails.items} />
            <ParentCompany {...parent} className="mt-5" />
          </div>
          <Offices {...offices} as="h3" className="mt-16 lg:col-span-2 lg:row-start-3" />
        </Container>
      </Section>

      <NextSteps {...nextSteps} />
    </main>
  );
}
