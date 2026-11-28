import { Audience } from "@/components/offering/service/audience";
import { Capabilities } from "@/components/offering/service/capabilities";
import { Related } from "@/components/offering/service/closing-parts";
import { ServiceSchema } from "@/components/offering/service/parts";
import { EngagementModels } from "@/components/sections/engagement-models";
import { Faq } from "@/components/sections/faq";
import type { Service } from "@/content/services";
import { serviceLabels } from "@/content/services/labels";
import { AiSearchHero } from "./hero";
import { Closing, Factors, Limits, Loop, Ourselves, Report, Shift, Terms } from "./sections";

/**
 * The AI search visibility page, the first of our offerings: what changed in
 * search, what AEO and GEO mean, how AI picks whom to name, the monthly work,
 * the report the client gets, and what no one can promise.
 */
export function AiSearchView({ service }: { service: Service }) {
  return (
    <main id="main">
      <AiSearchHero service={service} />
      <Shift problem={service.problem} />
      <Terms plain={service.plain} />
      <Factors />
      <Capabilities ships={service.ships} />
      <Loop steps={service.steps} />
      <Report />
      <Limits />
      <Ourselves />
      <EngagementModels heading={service.engage.heading} lede={service.engage.lede} items={service.engage.items} footnote={service.engage.footnote} />
      <Audience service={service} />
      <Faq eyebrow={serviceLabels.faq} heading={`${service.name}: your questions`} items={service.faq} />
      <Related service={service} />
      <Closing />
      <ServiceSchema service={service} />
    </main>
  );
}
