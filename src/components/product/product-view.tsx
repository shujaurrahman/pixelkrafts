import { Reveal } from "@/components/motion/reveal";
import { OfferingScreen } from "@/components/offering/screens";
import { Checklist } from "@/components/sections/checklist";
import { Faq } from "@/components/sections/faq";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { JsonLd } from "@/components/ui/json-ld";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { organizationRef } from "@/content/global";
import { offeringHref } from "@/content/offerings";
import { productStory } from "@/content/products/story-shared";
import type { ProductPage } from "@/content/products/detail-types";
import { site } from "@/lib/site";
import { ClosingCta, ProofSection, PromiseBand, SafetySection } from "./closing";
import { Demos } from "./demos";
import {
  BlocksSection,
  ChangesSection,
  ConnectSection,
  ExploreSection,
  HandoverSection,
  HowSection,
  IndustriesSection,
  ProblemSection,
  ReportSection,
} from "./detail-sections";
import { MemoryBand } from "./memory-band";
import { PartsStack } from "./parts-stack";
import { ProductHero } from "./product-hero";
import { Stepper } from "./stepper";
import { ToneHeading, ToneText } from "./tone-heading";
import styles from "./view.module.css";

/**
 * A product page, after Antino's OS pages: the promise and the product's
 * screen, the problem, how it works, what it is like, the blocks and parts
 * it is built from, how it connects, what you can watch it do, the report
 * you get, who it suits, before and after, how we start, how it stays safe,
 * what you own at handover, proof, questions, the family and the call.
 */
export function ProductView({ product }: { product: ProductPage }) {
  const { story, plain, faq } = product;
  const href = offeringHref(product);

  // A ready-made product is software we set up for each client. No price, rating or
  // review is given: we quote each setup, and we publish no ratings.
  const schema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: product.name,
    description: product.meta.description,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: new URL(href, site.url).href,
    creator: organizationRef,
    publisher: organizationRef,
  };

  return (
    <main id="main">
      <ProductHero
        product={product}
        crumbs={[{ label: "Home", href: "/" }, productStory.hub, { label: product.name, href }]}
      />

      <ProblemSection product={product} />
      <HowSection product={product} />

      <Section id="think" tone="tint" aria-labelledby="think-heading">
        <Container>
          <Reveal stagger={110} className="mb-head grid gap-5 sm:gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-16">
            <ToneHeading id="think-heading" runs={story.think.heading} className="text-display" />
            <p className="border-s-2 border-brand ps-5 text-lede text-pretty text-copy">{story.think.aside}</p>
          </Reveal>
          <MemoryBand label={story.think.label} rows={story.think.rows} />
          <p className="mt-3 text-end font-mono text-micro text-faint uppercase">{productStory.sample}</p>
        </Container>
      </Section>

      <Section id="plain" aria-labelledby="plain-heading">
        <Container className="grid grid-cols-[minmax(0,1fr)] gap-8 sm:gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-16">
          <div>
            <SectionHeader
              id="plain-heading"
              eyebrow={productStory.sees.eyebrow}
              title={<ToneText runs={story.sees.heading} />}
              lede={plain.body}
              className="mb-8"
            />
            <Checklist items={plain.points} />
          </div>
          {/* The screen's window carries its own "Illustrative" caption. */}
          <div className={styles.screen}>
            <OfferingScreen screen={product.screen} />
          </div>
        </Container>
      </Section>

      <BlocksSection product={product} />

      <Section id="parts" tone="ink" aria-labelledby="parts-heading" className="overflow-x-clip">
        <Container>
          <Reveal stagger={90} className="mb-head max-w-[52rem]">
            <Eyebrow className="mb-5">{story.parts.eyebrow}</Eyebrow>
            <ToneHeading id="parts-heading" runs={story.parts.heading} className="text-display" />
          </Reveal>
          <PartsStack items={story.parts.items} />
          <ToneHeading
            as="p"
            runs={story.parts.statement}
            className="mt-10 max-w-[30ch] sm:mt-[clamp(3rem,6vw,5rem)] font-display text-[clamp(1.625rem,3.2vw,2.625rem)] leading-[1.15]"
          />
        </Container>
      </Section>

      <ConnectSection product={product} />

      <Section id="watch" tone="tint" aria-labelledby="watch-heading">
        <Container>
          <SectionHeader
            id="watch-heading"
            eyebrow={productStory.watch.eyebrow}
            title={<ToneText runs={story.watch.heading} />}
          />
          <Demos watch={story.watch} />
          <p className="mt-4 font-mono text-micro text-faint uppercase">{productStory.watch.note}</p>
        </Container>
      </Section>

      <ReportSection product={product} />
      <IndustriesSection product={product} />
      <ChangesSection product={product} />

      <Section id="how-we-start" tone="tint" aria-labelledby="how-heading">
        <Container>
          <SectionHeader
            id="how-heading"
            eyebrow={productStory.start.eyebrow}
            title={<ToneText runs={story.start.heading} />}
          />
          <Stepper start={story.start} />
          <p className="mt-6 font-mono text-micro text-faint uppercase">{productStory.start.note}</p>
          <div className="mt-8 grid gap-4 rounded-panel border border-line bg-paper p-5 sm:mt-12 sm:gap-6 sm:p-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:items-center">
            <p className="font-mono text-eyebrow text-brand uppercase">{productStory.start.rules.label}</p>
            <Reveal as="ol" stagger={80} className="grid gap-4 sm:grid-cols-2 sm:gap-5">
              {productStory.start.rules.items.map((rule, index) => (
                <li key={rule} className="flex gap-4">
                  <span aria-hidden="true" className="font-mono text-caption text-brand tabular-nums">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-small text-pretty text-ink">{rule}</span>
                </li>
              ))}
            </Reveal>
          </div>
        </Container>
      </Section>

      <SafetySection items={story.safety} />
      <HandoverSection product={product} />
      <ProofSection product={product} />
      <Faq eyebrow={productStory.faq.eyebrow} heading={productStory.faq.heading} items={faq} divider />
      <ExploreSection product={product} />
      <PromiseBand {...story.promise} />
      <ClosingCta product={product} />

      <JsonLd data={schema} />
    </main>
  );
}
