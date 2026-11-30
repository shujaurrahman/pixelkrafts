import { LogoMark } from "@/components/brand/logo";
import { PlayGate } from "@/components/motion/play-gate";
import { Reveal } from "@/components/motion/reveal";
import { CaseCard } from "@/components/sections/case-card";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { SmartLink } from "@/components/ui/smart-link";
import { TextLink } from "@/components/ui/text-link";
import { offeringBySlug, offeringHref } from "@/content/offerings";
import { productStory } from "@/content/products/story-shared";
import type { Product } from "@/content/types";
import { workPage } from "@/content/work";
import { cx } from "@/lib/cx";
import { ToneHeading, ToneText } from "./tone-heading";

const { safety, runs, proof: proofLabels, promise, related } = productStory;

/** What keeps it safe, as three cards, and what the client owns from the start. */
export function SafetySection({ items }: { items: Product["story"]["safety"] }) {
  return (
    <Section id="safety" aria-labelledby="safety-heading">
      <Container>
        <SectionHeader id="safety-heading" eyebrow={safety.eyebrow} title={<ToneText runs={safety.heading} />} />
        {/* On a phone each card puts its icon beside its title, so the three stack shorter. */}
        <ul className="grid gap-3 sm:gap-4 md:grid-cols-3">
          {items.map((item, index) => (
            <Reveal as="li" key={item.title} delay={index * 80} className="rounded-panel border border-line bg-paper p-5 sm:p-7">
              <div className="max-sm:flex max-sm:items-center max-sm:gap-3">
                <span className="grid size-11 flex-none place-items-center rounded-card bg-brand-soft text-brand">
                  <Icon name={item.icon} className="size-5" />
                </span>
                <h3 className="mt-6 font-display text-title text-balance max-sm:mt-0">{item.title}</h3>
              </div>
              <p className="mt-2 text-small text-pretty text-copy">{item.body}</p>
            </Reveal>
          ))}
        </ul>
        <div className="mt-4 flex flex-col gap-4 rounded-panel bg-panel p-5 sm:p-6 lg:flex-row lg:items-center lg:gap-8">
          <p className="flex-none font-mono text-micro text-brand uppercase">{safety.own.label}</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2.5">
            {safety.own.items.map((item) => (
              <li key={item} className="flex items-center gap-2 text-small text-ink">
                <Icon name="check" className="size-4 flex-none text-brand" stroke={2.25} />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}

type RunArt = (typeof runs.items)[number]["art"];

/** Three ways to run it after launch, each over a small drawing of who does the work. */
export function RunsSection() {
  return (
    <Section id="after-launch" tone="tint" aria-labelledby="after-launch-heading">
      <Container>
        <SectionHeader
          id="after-launch-heading"
          eyebrow={runs.eyebrow}
          title={<ToneText runs={runs.heading} />}
          lede={runs.lede}
        />
        <PlayGate>
          <Reveal stagger={100} className="grid gap-4 md:grid-cols-3">
          {runs.items.map((item) => (
            <article key={item.title} className="overflow-hidden rounded-panel border border-line bg-paper">
              <div className="dot-grid relative grid h-44 place-items-center border-b border-line">
                <p className="absolute top-4 left-5 font-mono text-micro text-brand uppercase">{item.label}</p>
                <RunDrawing art={item.art} />
              </div>
              <div className="p-6 sm:p-7">
                <h3 className="font-display text-title text-balance">{item.title}</h3>
                <p className="mt-2 text-small text-pretty text-copy">{item.body}</p>
                <p className="mt-3 text-small font-medium text-ink">{item.strong}</p>
              </div>
            </article>
          ))}
          </Reveal>
        </PlayGate>
      </Container>
    </Section>
  );
}

const tile = "grid size-14 place-items-center rounded-panel border border-line bg-paper shadow-card";

/** A dashed violet arrow that flows while the drawings play. */
function Arrow() {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 12" className="w-10 flex-none text-brand">
      <path d="M2 6 H31" fill="none" stroke="currentColor" strokeWidth={1.6} strokeDasharray="3 4" className="animate-dash" />
      <path d="M30 2 L36 6 L30 10" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function RunDrawing({ art }: { art: RunArt }) {
  const icons = productStory.runIcons;

  if (art === "care") {
    return (
      <div aria-hidden="true" className="relative">
        <span className={cx(tile, "size-16")}>
          <LogoMark className="size-7" />
        </span>
        <span className="absolute -top-2.5 -right-2.5 grid size-8 place-items-center rounded-full bg-brand text-paper ring-4 ring-paper">
          <span className="absolute inset-0 rounded-full border border-brand-vivid opacity-0 animate-ring" />
          <Icon name={icons.care} className="size-4" />
        </span>
      </div>
    );
  }

  if (art === "grow") {
    const steps = ["bg-paper text-slate", "bg-brand-soft text-brand", "bg-brand text-paper border-brand"];
    return (
      <div aria-hidden="true" className="flex items-center gap-1.5">
        {steps.map((tone, index) => (
          <div key={tone} className="flex items-center gap-1.5">
            {index > 0 ? <Arrow /> : null}
            <span className={cx(tile, "size-12 font-mono text-caption", tone)}>v{index + 1}</span>
          </div>
        ))}
        <Icon name={icons.grow} className="ms-1 size-5 text-brand animate-spin-slow" />
      </div>
    );
  }

  return (
    <div aria-hidden="true" className="flex items-center gap-3">
      <span className={tile}>
        <LogoMark className="size-6" />
      </span>
      <Arrow />
      <span className={cx(tile, "relative w-auto gap-2 px-3.5 [grid-auto-flow:column]")}>
        <Icon name={icons.handover} className="size-5 text-brand" />
        <Icon name={icons.team} className="size-5 text-ink" />
      </span>
    </div>
  );
}

/** The delivered work the product grew out of. */
export function ProofSection({ product }: { product: Product }) {
  const cards = product.proof
    .map((slug) => workPage.explorer.items.find((card) => card.slug === slug))
    .filter((card) => card !== undefined);
  if (cards.length === 0) return null;

  return (
    <Section id="proof" aria-labelledby="proof-heading">
      <Container>
        <SectionHeader
          id="proof-heading"
          eyebrow={proofLabels.eyebrow}
          eyebrowDetail={cards.length === 1 ? proofLabels.detail.one : proofLabels.detail.many}
          title={<ToneText runs={proofLabels.heading} />}
          action={<TextLink href={proofLabels.link.href}>{proofLabels.link.label}</TextLink>}
        />
        <div className={cards.length === 1 ? "grid" : "grid gap-5 md:grid-cols-2 lg:grid-cols-3"}>
          {cards.map((card) => (
            <CaseCard
              key={card.slug}
              card={card}
              lead={cards.length === 1}
              sizes="(min-width: 1080px) 33vw, (min-width: 760px) 50vw, 100vw"
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}

/** The one promise the product keeps, on a contained violet band. Not a testimonial. */
export function PromiseBand({ text, note }: Product["story"]["promise"]) {
  return (
    <section aria-label={promise.label} className="pb-section-tight">
      <Container>
        <Reveal className="tone-brand relative isolate overflow-hidden rounded-panel bg-linear-120 from-brand-deep via-brand to-brand-vivid px-6 py-9 sm:px-12 sm:py-16 lg:px-16">
          <div
            aria-hidden="true"
            className="absolute -top-1/2 -right-[12%] -z-10 aspect-square w-[34rem] rounded-full border border-on-brand-line"
          />
          <div
            aria-hidden="true"
            className="absolute -top-[20%] -right-[2%] -z-10 aspect-square w-[22rem] rounded-full border border-on-brand-line"
          />
          <Eyebrow className="mb-5 text-paper sm:mb-8">{promise.label}</Eyebrow>
          <p className="max-w-[30ch] font-display text-[clamp(1.625rem,3.2vw,2.5rem)] leading-[1.18] text-balance text-paper">
            {text}
          </p>
          <p className="mt-5 font-mono text-micro text-muted uppercase sm:mt-8">{note}</p>
        </Reveal>
      </Container>
    </section>
  );
}

/** The last word: the call to start, with the offerings that go well with this one. */
export function ClosingCta({ product }: { product: Product }) {
  const { cta } = product.story;
  const links = product.related.map(offeringBySlug);

  return (
    <section aria-labelledby="start-heading" className="pb-section">
      <Container>
        <div className="wash-corner grid gap-8 rounded-panel px-6 py-9 sm:gap-12 sm:px-12 sm:py-16 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:items-end lg:gap-16 lg:px-16">
          <div>
            <ToneHeading id="start-heading" runs={cta.heading} className="text-display" />
            <p className="mt-5 max-w-[36em] text-lede text-pretty text-copy">{cta.lede}</p>
            <div className="mt-7 flex flex-wrap gap-3 sm:mt-9">
              <ButtonLink href={productStory.cta.href}>{productStory.cta.label}</ButtonLink>
              <ButtonLink href={productStory.secondaryCta.href} variant="secondary">
                {productStory.secondaryCta.label}
              </ButtonLink>
            </div>
          </div>
          {links.length ? (
            <nav aria-labelledby="related-label">
              <p id="related-label" className="mb-3 font-mono text-micro text-muted uppercase">
                {related.label}
              </p>
              <ul className="divide-y divide-line border-y border-line">
                {links.map((offering) => (
                  <li key={offering.slug}>
                    <SmartLink
                      href={offeringHref(offering)}
                      className="group flex min-h-hit items-center gap-3 py-3.5 text-small font-medium transition-colors duration-(--duration-fast) hover:text-brand focus-visible:text-brand"
                    >
                      <span className="grid size-8 flex-none place-items-center rounded-card bg-paper text-brand ring-1 ring-line transition-colors duration-(--duration-base) group-hover:bg-brand group-hover:text-paper group-focus-visible:bg-brand group-focus-visible:text-paper">
                        <Icon name={offering.icon} className="size-4" />
                      </span>
                      <span className="flex-1 transition-transform duration-(--duration-base) ease-out group-hover:translate-x-1 group-focus-visible:translate-x-1 motion-reduce:transition-none">
                        {offering.name}
                      </span>
                      <Icon
                        name="arrow"
                        className="size-4 text-faint transition-[translate,color] duration-(--duration-base) ease-out group-hover:translate-x-1 group-hover:text-brand group-focus-visible:translate-x-1 group-focus-visible:text-brand motion-reduce:transition-none"
                      />
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </nav>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
