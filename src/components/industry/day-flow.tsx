import { Container } from "@/components/ui/container";
import { Illustrative } from "@/components/ui/illustrative";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { industryLabels, resolveOffering, type Industry } from "@/content/industries";
import { offeringHref } from "@/content/offerings";
import { FlowTrack, type FlowStep } from "./flow-track";

/** A normal working day with the build running, as an animated line of steps on ink. */
export function DayFlow({ day }: { day: Industry["day"] }) {
  const steps: FlowStep[] = day.steps.flatMap((step) => {
    const offering = resolveOffering(step.by);
    if (!offering) return [];
    return [
      {
        time: step.time,
        icon: step.icon,
        title: step.title,
        sample: step.sample,
        reply: step.reply,
        chat: Boolean(step.reply) || step.sample.endsWith("?"),
        runsOn: { name: offering.name, href: offeringHref(offering) },
      },
    ];
  });

  return (
    <Section id="a-day" tone="ink" aria-labelledby="a-day-heading" className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="ink-grid absolute inset-0 -z-10 mask-radial-from-10% mask-radial-to-75% mask-radial-at-top" />
      <div aria-hidden="true" className="brand-glow absolute -top-64 left-1/2 -z-10 size-[44rem] -translate-x-1/2 opacity-80" />
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
          <SectionHeader id="a-day-heading" eyebrow={industryLabels.day.eyebrow} title={day.heading} lede={day.lede} />
          <Illustrative className="mb-head" />
        </div>
        <FlowTrack steps={steps} runsOnLabel={industryLabels.day.runsOn} />
      </Container>
    </Section>
  );
}
