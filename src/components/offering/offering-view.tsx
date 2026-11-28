import { CountUp } from "@/components/motion/count-up";
import { Reveal } from "@/components/motion/reveal";
import { CaseCard } from "@/components/sections/case-card";
import { Checklist } from "@/components/sections/checklist";
import { Faq } from "@/components/sections/faq";
import { NextSteps } from "@/components/sections/next-steps";
import { PageHero } from "@/components/sections/page-hero";
import { Chip } from "@/components/ui/chip";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { JsonLd } from "@/components/ui/json-ld";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { TextLink } from "@/components/ui/text-link";
import { ctas, nextSteps, organizationRef } from "@/content/global";
import { offeringBySlug, offeringHref, offeringLabels } from "@/content/offerings";
import { stackNote } from "@/content/services";
import type { Offering } from "@/content/types";
import { workPage } from "@/content/work";
import { site } from "@/lib/site";
import { OfferingCard } from "./offering-card";
import { OfferingScreen } from "./screens";

const hubs = {
  product: { label: "Products", href: "/products" },
  service: { label: "Services", href: "/services" },
} as const;

/**
 * One page for a product or a service: the problem in the customer's words,
 * the answer in plain words, what ships, how it runs, proof from delivered
 * work, questions, and where to go next.
 */
export function OfferingView({ offering }: { offering: Offering }) {
  const { hero, problem, plain, numbers, ships, steps, worksWith, faq } = offering;
  const href = offeringHref(offering);
  const proof = offering.proof
    .map((slug) => workPage.explorer.items.find((card) => card.slug === slug))
    .filter((card) => card !== undefined);
  const related = offering.related.map(offeringBySlug);

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: offering.name,
    description: offering.meta.description,
    serviceType: offeringLabels[offering.kind],
    url: new URL(href, site.url).href,
    provider: organizationRef,
    areaServed: ["IN", "AE", "CA", "US"],
  };

  return (
    <main id="main">
      <PageHero
        breadcrumb={[{ label: "Home", href: "/" }, hubs[offering.kind], { label: offering.name, href }]}
        eyebrow={hero.eyebrow}
        eyebrowDetail={offering.name}
        heading={hero.heading}
        accent={hero.accent}
        lede={hero.lede}
        cta={ctas.primary}
        secondaryCta={ctas.call}
        aside={
          <div className="wash-panel rounded-panel p-3 sm:p-5">
            <OfferingScreen screen={offering.screen} />
          </div>
        }
      />

      {numbers?.length ? (
        <section aria-label={offeringLabels.numbers.eyebrow} className="border-y border-line bg-paper">
          <Container>
            <Reveal as="dl" stagger={90} className="grid divide-line sm:grid-cols-3 sm:divide-x">
              {numbers.map((item) => (
                <div key={item.label} className="flex items-start gap-4 border-b border-line py-7 last:border-b-0 sm:border-b-0 sm:px-8 sm:first:ps-0">
                  <span className="grid size-10 flex-none place-items-center rounded-sm bg-panel-2 text-brand">
                    <Icon name={item.icon} className="size-5" />
                  </span>
                  <div className="flex flex-col">
                    <dt className="order-2 mt-1 text-small text-pretty text-copy">{item.label}</dt>
                    <dd className="order-1 font-display text-heading tabular-nums">
                      {/* "24/7" reads as a phrase, so it stays as written. */}
                      {item.value.includes("/") ? item.value : <CountUp value={item.value} />}
                    </dd>
                    {item.selfReported ? (
                      <dd className="order-3 mt-2 font-mono text-micro text-faint uppercase">{offeringLabels.numbers.selfReported}</dd>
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
          <SectionHeader id="problem-heading" eyebrow={offeringLabels.problem} title={problem.heading} lede={problem.lede} />
          <Reveal as="ol" stagger={90} className="grid gap-4 md:grid-cols-3">
            {problem.items.map((item, index) => (
              <li key={item.title} className="flex flex-col rounded-card bg-paper p-6 ring-1 ring-line sm:p-7">
                <span aria-hidden="true" className="font-mono text-micro text-brand tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 font-display text-title text-balance">{item.title}</h3>
                <p className="mt-2 text-small text-pretty text-copy">{item.body}</p>
              </li>
            ))}
          </Reveal>
        </Container>
      </Section>

      <Section id="solution" aria-labelledby="solution-heading">
        <Container className="grid gap-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:gap-16">
          <div>
            <SectionHeader id="solution-heading" eyebrow={offeringLabels.plain} title={plain.heading} className="mb-6" />
            <p className="max-w-[36em] text-lede text-pretty text-copy">{plain.body}</p>
          </div>
          <Checklist items={plain.points} className="self-end" />
        </Container>
      </Section>

      <Section id="inside" tone="tint" aria-labelledby="inside-heading">
        <Container>
          <SectionHeader id="inside-heading" eyebrow={offeringLabels.ships} title={ships.heading} lede={ships.lede} />
          <Reveal as="ul" stagger={90} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ships.items.map((item) => (
              <li key={item.title} className="rounded-card bg-paper p-6 ring-1 ring-line sm:p-7">
                <Icon name={item.icon} className="size-7 text-brand" />
                <h3 className="mt-5 font-display text-title text-balance">{item.title}</h3>
                <p className="mt-2 text-small text-pretty text-copy">{item.body}</p>
              </li>
            ))}
          </Reveal>
        </Container>
      </Section>

      <Section id="how" aria-labelledby="how-heading">
        <Container>
          <SectionHeader id="how-heading" eyebrow={offeringLabels.steps} title={steps.heading} lede={steps.lede} />
          <Reveal as="ol" stagger={90} className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.items.map((step, index) => (
              <li key={step.title} className="relative border-t-2 border-line pt-6">
                <span aria-hidden="true" className="draw-x absolute -top-0.5 left-0 h-0.5 w-12 bg-brand" />
                <p className="font-mono text-micro text-brand uppercase">{step.when ?? `Step ${index + 1}`}</p>
                <h3 className="mt-3 font-display text-title text-balance">{step.title}</h3>
                <p className="mt-2 text-small text-pretty text-copy">{step.body}</p>
              </li>
            ))}
          </Reveal>
          {worksWith?.length ? (
            <div className="mt-16 rounded-card border border-line p-6 sm:p-7">
              <p className="font-mono text-micro text-slate uppercase">{offeringLabels.worksWith}</p>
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

      {proof.length ? (
        <Section id="proof" tone="tint" aria-labelledby="proof-heading">
          <Container>
            <SectionHeader
              id="proof-heading"
              eyebrow={offeringLabels.proof.eyebrow}
              title={offeringLabels.proof.heading}
              action={<TextLink href={offeringLabels.proof.link.href}>{offeringLabels.proof.link.label}</TextLink>}
            />
            <Reveal as="ul" stagger={90} className={proof.length === 1 ? "grid" : "grid gap-5 md:grid-cols-2 lg:grid-cols-3"}>
              {proof.map((card) => (
                <li key={card.slug}>
                  <CaseCard card={card} lead={proof.length === 1} sizes="(min-width: 1080px) 33vw, (min-width: 760px) 50vw, 100vw" />
                </li>
              ))}
            </Reveal>
          </Container>
        </Section>
      ) : null}

      <Faq eyebrow={offeringLabels.faq} heading={`${offering.name}: your questions`} items={faq} divider={!proof.length} />

      <Section id="related" tone="tint" aria-labelledby="related-heading">
        <Container>
          <SectionHeader id="related-heading" eyebrow={offeringLabels.related.eyebrow} title={offeringLabels.related.heading} />
          <Reveal as="ul" stagger={90} className="grid gap-4 md:grid-cols-3">
            {related.map((item) => (
              <li key={item.slug}>
                <OfferingCard offering={item} showKind />
              </li>
            ))}
          </Reveal>
        </Container>
      </Section>

      <NextSteps {...nextSteps} />
      <JsonLd data={schema} />
    </main>
  );
}
