import { CountUp } from "@/components/motion/count-up";
import { Reveal } from "@/components/motion/reveal";
import { OfferingScreen } from "@/components/offering/screens";
import { Checklist } from "@/components/sections/checklist";
import { EngagementModels } from "@/components/sections/engagement-models";
import { Faq } from "@/components/sections/faq";
import { HandoverTree } from "@/components/sections/handover-tree";
import { NextSteps } from "@/components/sections/next-steps";
import { PageHero } from "@/components/sections/page-hero";
import { Chip } from "@/components/ui/chip";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { ctas, nextSteps } from "@/content/global";
import { offeringHref, offeringLabels } from "@/content/offerings";
import { services, stackNote, type Service } from "@/content/services";
import { serviceLabels } from "@/content/services/labels";
import { company } from "@/content/site";
import { Audience } from "./audience";
import { Capabilities } from "./capabilities";
import { Proof, Related } from "./closing-parts";
import { FlowDiagram } from "./flow-diagram";
import { ProblemCards, ServiceSchema } from "./parts";
import { StepRail } from "./step-rail";

/** The number a service carries across the offerings, as in "04". */
export function serviceIndex(slug: Service["slug"]) {
  return String(services.findIndex((service) => service.slug === slug) + 1).padStart(2, "0");
}

/**
 * One service page: the problem and the fix, the answer in plain words, what
 * we can build, how the work runs, how it fits, what the client keeps, ways
 * to work with us, who it suits, proof, questions and where to go next.
 */
export function ServiceView({ service }: { service: Service }) {
  const { hero, problem, plain, numbers, ships, steps, worksWith, flow, handover, engage, faq } = service;
  const href = offeringHref(service);
  const hasProof = service.proof.length > 0;

  return (
    <main id="main">
      <PageHero
        breadcrumb={[{ label: "Home", href: "/" }, serviceLabels.hub, { label: service.name, href }]}
        eyebrow={hero.eyebrow}
        eyebrowDetail={`${serviceIndex(service.slug)} / ${service.name}`}
        heading={hero.heading}
        accent={hero.accent}
        lede={hero.lede}
        cta={ctas.primary}
        secondaryCta={ctas.call}
        aside={
          <div className="wash-panel rounded-panel p-3 sm:p-5">
            <OfferingScreen screen={service.screen} />
          </div>
        }
      />

      {numbers?.length ? (
        <section aria-label={offeringLabels.numbers.eyebrow} className="border-y border-line bg-paper">
          <Container>
            {/* Three figures side by side on a phone too, as on desktop; the icons wait for 600px. */}
            <Reveal as="dl" stagger={90} className="grid grid-cols-3 divide-x divide-line">
              {numbers.map((item) => (
                <div key={item.label} className="flex items-start gap-4 py-5 max-sm:px-3 max-sm:first:ps-0 max-sm:last:pe-0 sm:px-8 sm:py-7 sm:first:ps-0">
                  <span className="hidden size-10 flex-none place-items-center rounded-sm bg-panel-2 text-brand sm:grid">
                    <Icon name={item.icon} className="size-5" />
                  </span>
                  <div className="flex flex-col">
                    <dt className="order-2 mt-1 text-caption text-pretty text-copy sm:text-small">{item.label}</dt>
                    <dd className="order-1 font-display tabular-nums max-sm:text-[1.375rem] max-sm:leading-tight sm:text-heading">
                      {/* "24/7" reads as a phrase, so it stays as written. */}
                      {item.value.includes("/") ? item.value : <CountUp value={item.value} />}
                    </dd>
                    {item.selfReported ? (
                      <dd className="order-3 mt-2 font-mono text-micro break-words text-faint uppercase">{offeringLabels.numbers.selfReported}</dd>
                    ) : null}
                  </div>
                </div>
              ))}
            </Reveal>
          </Container>
        </section>
      ) : null}

      <Section id="problem" tone="tint" aria-labelledby="problem-heading">
        <Container>
          <SectionHeader id="problem-heading" eyebrow={serviceLabels.problem} title={problem.heading} lede={problem.lede} />
          <ProblemCards items={problem.items} labelledBy="problem-heading" />
        </Container>
      </Section>

      <Section id="solution" aria-labelledby="solution-heading">
        <Container className="grid gap-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:gap-16">
          <div>
            <SectionHeader id="solution-heading" eyebrow={serviceLabels.plain} title={plain.heading} className="mb-6" />
            <p className="max-w-[36em] text-lede text-pretty text-copy">{plain.body}</p>
            <dl aria-label={serviceLabels.stats} className="mt-8 flex flex-wrap gap-2">
              {company.stats.map((stat) => (
                <div key={stat.label} className="flex items-baseline gap-1.5 rounded-pill border border-line bg-paper px-3.5 py-1.5">
                  <dt className="order-2 text-caption text-slate">{stat.label}</dt>
                  <dd className="order-1 font-display text-base tabular-nums">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <Checklist items={plain.points} className="self-end" />
        </Container>
      </Section>

      <Capabilities ships={ships} />

      <Section id="how" aria-labelledby="how-heading">
        <Container>
          <SectionHeader id="how-heading" eyebrow={serviceLabels.steps} title={steps.heading} lede={steps.lede} />
          <StepRail items={steps.items} />
          {worksWith?.length ? (
            <div className="mt-10 rounded-card border border-line p-5 sm:mt-16 sm:p-7">
              <p className="font-mono text-micro text-slate uppercase">{serviceLabels.worksWith}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {worksWith.map((tool) => (
                  <li key={tool}>
                    <Chip>{tool}</Chip>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-caption text-muted">{stackNote}</p>
            </div>
          ) : null}
        </Container>
      </Section>

      {flow ? <FlowDiagram flow={flow} /> : null}

      {handover ? (
        <Section id="handover" tone="tint" aria-labelledby="handover-heading">
          <Container className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-16">
            <div>
              <SectionHeader id="handover-heading" eyebrow={serviceLabels.handover} title={handover.heading} lede={handover.lede} className="mb-8" />
              {handover.list?.length ? <Checklist items={handover.list} /> : null}
            </div>
            <HandoverTree tree={handover.tree} folder={handover.folder} />
          </Container>
        </Section>
      ) : null}

      <EngagementModels heading={engage.heading} lede={engage.lede} items={engage.items} footnote={engage.footnote} />

      <Audience service={service} />
      <Proof service={service} />
      <Faq eyebrow={serviceLabels.faq} heading={`${service.name}: your questions`} items={faq} divider={hasProof} />
      <Related service={service} />
      <NextSteps {...nextSteps} />
      <ServiceSchema service={service} />
    </main>
  );
}
