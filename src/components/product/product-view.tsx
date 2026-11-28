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
import type { Product } from "@/content/types";
import { site } from "@/lib/site";
import { ClosingCta, ProofSection, PromiseBand, RunsSection, SafetySection } from "./closing";
import { Demos } from "./demos";
import { MemoryBand } from "./memory-band";
import { PartsStack } from "./parts-stack";
import { ProductHero } from "./product-hero";
import { Stepper } from "./stepper";
import { ToneHeading, ToneText } from "./tone-heading";
import styles from "./view.module.css";

/**
 * A product page, after Antino's Company Brain: the problem, what the
 * product is like, the parts it is built from, what you can watch it do,
 * how we start, how it stays safe and runs, proof, questions and the call.
 */
export function ProductView({ product }: { product: Product }) {
  const { story, problem, plain, ships, faq } = product;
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

      <Section id="problem" tone="tint" aria-labelledby="problem-heading">
        <Container>
          <SectionHeader
            id="problem-heading"
            eyebrow={productStory.problem.eyebrow}
            title={problem.heading}
            lede={problem.lede}
          />
          <ol className="grid gap-4 md:grid-cols-3">
            {problem.items.map((item, index) => (
              <Reveal
                as="li"
                key={item.title}
                delay={index * 80}
                className="flex flex-col rounded-panel border border-line bg-paper p-6 sm:p-7"
              >
                <span aria-hidden="true" className="font-mono text-micro text-brand tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 font-display text-title text-balance">{item.title}</h3>
                <p className="mt-2 text-small text-pretty text-copy">{item.body}</p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </Section>

      <Section id="think" aria-labelledby="think-heading">
        <Container>
          <Reveal stagger={110} className="mb-head grid gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-16">
            <ToneHeading id="think-heading" runs={story.think.heading} className="text-display" />
            <p className="border-s-2 border-brand ps-5 text-lede text-pretty text-copy">{story.think.aside}</p>
          </Reveal>
          <MemoryBand label={story.think.label} rows={story.think.rows} />
          <p className="mt-3 text-end font-mono text-micro text-faint uppercase">{productStory.sample}</p>
        </Container>
      </Section>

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
            className="mt-[clamp(3rem,6vw,5rem)] max-w-[30ch] font-display text-[clamp(1.625rem,3.2vw,2.625rem)] leading-[1.15]"
          />
        </Container>
      </Section>

      <Section id="plain" aria-labelledby="plain-heading">
        <Container className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-16">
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

      <Section id="blocks" tone="tint" aria-labelledby="blocks-heading">
        <Container>
          <SectionHeader
            id="blocks-heading"
            eyebrow={productStory.blocks.eyebrow}
            title={<ToneText runs={story.blocks.heading} />}
            lede={story.blocks.lede}
          />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ships.items.map((item, index) => (
              <Reveal
                as="li"
                key={item.title}
                delay={(index % 3) * 80}
                className="rounded-panel border border-line bg-paper p-6 sm:p-7"
              >
                <span aria-hidden="true" className="signal-dot" />
                <h3 className="mt-5 font-display text-title text-balance">{item.title}</h3>
                <p className="mt-2 text-small text-pretty text-copy">{item.body}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>

      <Section id="watch" aria-labelledby="watch-heading">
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

      <Section id="how-we-start" tone="tint" aria-labelledby="how-heading">
        <Container>
          <SectionHeader
            id="how-heading"
            eyebrow={productStory.start.eyebrow}
            title={<ToneText runs={story.start.heading} />}
          />
          <Stepper start={story.start} />
          <p className="mt-6 font-mono text-micro text-faint uppercase">{productStory.start.note}</p>
          <div className="mt-12 grid gap-6 rounded-panel border border-line bg-paper p-6 sm:p-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:items-center">
            <p className="font-mono text-eyebrow text-brand uppercase">{productStory.start.rules.label}</p>
            <Reveal as="ol" stagger={80} className="grid gap-5 sm:grid-cols-2">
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
      <RunsSection />
      <ProofSection product={product} />
      <Faq eyebrow={productStory.faq.eyebrow} heading={productStory.faq.heading} items={faq} divider />
      <PromiseBand {...story.promise} />
      <ClosingCta product={product} />

      <JsonLd data={schema} />
    </main>
  );
}
