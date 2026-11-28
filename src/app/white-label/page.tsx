import { EngagementModels } from "@/components/sections/engagement-models";
import { NextSteps } from "@/components/sections/next-steps";
import { PageHero } from "@/components/sections/page-hero";
import { StatBand } from "@/components/sections/stat-band";
import { JsonLd } from "@/components/ui/json-ld";
import { CaseShape } from "@/components/white-label/case-shape";
import { IndustryList } from "@/components/white-label/industry-list";
import { PhaseList } from "@/components/white-label/phase-list";
import { RuleGrid } from "@/components/white-label/rule-grid";
import { ScenarioCards } from "@/components/white-label/scenario-cards";
import { WhoDoesWhat } from "@/components/white-label/who-does-what";
import { organizationRef } from "@/content/global";
import { company } from "@/content/site";
import { whiteLabelPage } from "@/content/white-label";
import { pageMetadata } from "@/lib/metadata";

const path = "/white-label";

export const metadata = pageMetadata({ ...whiteLabelPage.meta, path });

// Built from the page's own copy and the company facts; nothing else.
const service = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: whiteLabelPage.meta.title,
  description: whiteLabelPage.meta.description,
  url: new URL(path, company.url).href,
  provider: organizationRef,
};

export default function WhiteLabelPage() {
  const { hero, split, terms, scenarios, industries, rules, phases, pattern, options, nextSteps } =
    whiteLabelPage;

  return (
    <main id="main">
      <JsonLd data={service} />
      <PageHero {...hero} media={<WhoDoesWhat {...split} />} />
      <StatBand id="terms" heading={terms.heading} items={terms.items} />
      <ScenarioCards {...scenarios} />
      <IndustryList {...industries} />
      <RuleGrid {...rules} />
      <PhaseList {...phases} />
      <CaseShape {...pattern} />
      <EngagementModels id="options" {...options} />
      <NextSteps {...nextSteps} />
    </main>
  );
}
