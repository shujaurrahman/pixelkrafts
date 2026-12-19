import { Container } from "@/components/ui/container";
import { Illustrative } from "@/components/ui/illustrative";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { industryLabels, type Industry } from "@/content/industries";
import { offeringBySlug, offeringHref } from "@/content/offerings";
import { FlowTrack } from "./flow-track";

/** A normal working day with the build running, as an animated line of steps on ink. */
export function DayFlow({ day }: { day: Industry["day"] }) {
  const steps = day.steps.map(({ by, ...step }) => {
    const offering = offeringBySlug(by);
    return {
      ...step,
      chat: Boolean(step.reply) || step.sample.endsWith("?"),
      runsOn: { name: offering.name, href: offeringHref(offering) },
    };
  });

  return (
    <Section id="a-day" tone="ink" aria-labelledby="a-day-heading" className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="ink-grid absolute inset-0 -z-10 mask-radial-from-10% mask-radial-to-75% mask-radial-at-top" />
      <div aria-hidden="true" className="brand-glow absolute -top-64 left-1/2 -z-10 size-[44rem] -translate-x-1/2 opacity-80" />
      <Container>
        <SectionHeader id="a-day-heading" title={day.heading} action={<Illustrative />} />
        <FlowTrack steps={steps} runsOnLabel={industryLabels.runsOn} />
      </Container>
    </Section>
  );
}
