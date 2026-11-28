import { FeatureList } from "@/components/about/feature-list";
import { EmailText } from "@/components/careers/email-text";
import { JobList } from "@/components/careers/job-list";
import { JumpLink } from "@/components/careers/jump-link";
import { Checklist } from "@/components/sections/checklist";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { Steps } from "@/components/sections/steps";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { careersPage } from "@/content/careers";
import { company } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

const { meta, hero, whyJoin, openings, howToApply, hiring, closing } = careersPage;
const { link: rolesLink, ...heroCopy } = hero;

export const metadata = pageMetadata({ title: meta.title, description: meta.description, path: "/careers" });

export default function CareersPage() {
  const email = company.email.careers;

  return (
    <main id="main">
      <PageHero {...heroCopy}>
        <JumpLink cta={rolesLink} />
      </PageHero>

      {/* Beside its heading, as under How to apply: five points in one column leave no row half empty. */}
      <Section id="why-join" aria-labelledby="why-join-heading">
        <Container className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-x-16">
          <SectionHeader
            id="why-join-heading"
            title={whyJoin.heading}
            className="lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:mb-0 lg:self-start"
          />
          <FeatureList items={whyJoin.items} columns={1} />
        </Container>
      </Section>

      <Section id={openings.id} tone="tint" aria-labelledby="openings-heading">
        <Container>
          <SectionHeader id="openings-heading" title={openings.heading} />
          <JobList
            items={openings.items}
            labels={openings.labels}
            emptyState={<EmailText text={openings.emptyState} email={email} href={howToApply.mailto} />}
          />
        </Container>
      </Section>

      <Section id="how-to-apply" aria-labelledby="how-to-apply-heading">
        <Container className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-x-16">
          <SectionHeader
            id="how-to-apply-heading"
            title={howToApply.heading}
            lede={<EmailText text={howToApply.lede} email={email} href={howToApply.mailto} />}
            className="lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:mb-0 lg:self-start"
          />
          <Checklist items={howToApply.items} />
        </Container>
      </Section>

      <Section id="hiring" tone="tint" aria-labelledby="hiring-heading">
        <Container>
          <SectionHeader id="hiring-heading" title={hiring.heading} />
          <Steps items={hiring.items} />
        </Container>
      </Section>

      <CtaBand {...closing} id="closing" />
    </main>
  );
}
