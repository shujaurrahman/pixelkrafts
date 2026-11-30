import { Reveal } from "@/components/motion/reveal";
import { OfferingCard } from "@/components/offering/offering-card";
import { ProblemGrid } from "@/components/industry/problem-grid";
import { Checklist } from "@/components/sections/checklist";
import { Faq } from "@/components/sections/faq";
import { NextSteps } from "@/components/sections/next-steps";
import { PageHero } from "@/components/sections/page-hero";
import { Steps } from "@/components/sections/steps";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { snapCardSm, snapRowSm } from "@/components/ui/snap-row";
import { offeringBySlug } from "@/content/offerings";
import { partnersPage } from "@/content/partners";
import { cx } from "@/lib/cx";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ ...partnersPage.meta, path: "/partners" });

export default function PartnersPage() {
  const { hero, problems, steps, audience, products, faq, nextSteps } = partnersPage;

  return (
    <main id="main">
      <PageHero {...hero} />
      <ProblemGrid problems={problems} />

      <Section id="how" aria-labelledby="how-heading">
        <Container>
          <SectionHeader id="how-heading" eyebrow={steps.eyebrow} title={steps.heading} lede={steps.lede} />
          <Steps items={steps.items} />
          <p className="mt-8 text-small text-muted sm:mt-10">{steps.footnote}</p>
        </Container>
      </Section>

      <Section id="who" divider aria-labelledby="who-heading">
        <Container className="grid gap-2 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start lg:gap-16">
          <SectionHeader id="who-heading" eyebrow={audience.eyebrow} title={audience.heading} lede={audience.lede} className="lg:mb-0" />
          <Checklist items={audience.items} />
        </Container>
      </Section>

      <Section id="client" tone="tint" aria-labelledby="client-heading">
        <Container>
          <SectionHeader id="client-heading" eyebrow={products.eyebrow} title={products.heading} lede={products.lede} />
          {/* On phones the products scroll sideways in one row, as they sit side by side on desktop. */}
          <Reveal as="ul" stagger={90} className={cx("grid gap-4 sm:grid-cols-2", snapRowSm)}>
            {products.items.map(({ slug, body }) => (
              <li key={slug} className={snapCardSm}>
                <OfferingCard offering={{ ...offeringBySlug(slug), short: body }} />
              </li>
            ))}
          </Reveal>
        </Container>
      </Section>

      <Faq {...faq} />
      <NextSteps {...nextSteps} />
    </main>
  );
}
