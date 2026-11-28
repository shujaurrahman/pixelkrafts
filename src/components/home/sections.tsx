import { PlayGate } from "@/components/motion/play-gate";
import { Reveal } from "@/components/motion/reveal";
import { CaseCard } from "@/components/sections/case-card";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { SmartLink } from "@/components/ui/smart-link";
import { TextLink } from "@/components/ui/text-link";
import type { homePage } from "@/content/home";
import { workPage } from "@/content/work";
import processStyles from "./process.module.css";
import { StackLayers } from "./stack-layers";

type Home = typeof homePage;

/** The stack in six layers, after Antino's: heading left, one line right, then planes and an accordion. */
export function HomeStack({ heading, accent, sub, layers }: Home["stack"]) {
  return (
    <Section id="stack" aria-labelledby="stack-heading">
      <Container>
        <Reveal stagger={110} className="mb-[clamp(2.5rem,4.4vw,4rem)] grid items-end gap-x-24 gap-y-5 lg:grid-cols-2">
          <h2 id="stack-heading" className="max-w-[51rem] text-display text-balance">
            {heading} <span className="text-brand-vivid">{accent}</span>
          </h2>
          <p className="max-w-[32.5rem] text-body leading-[1.6] text-copy">{sub}</p>
        </Reveal>
        <StackLayers layers={layers} />
      </Container>
    </Section>
  );
}

/** Three delivered cases, strongest first. */
export function HomeWork({ eyebrow, eyebrowDetail, heading, link, slugs }: Home["work"]) {
  const cards = slugs.flatMap((slug) => workPage.explorer.items.filter((card) => card.slug === slug));
  return (
    <Section id="work" tone="tint" aria-labelledby="home-work-heading">
      <Container>
        <SectionHeader
          id="home-work-heading"
          eyebrow={eyebrow}
          eyebrowDetail={eyebrowDetail}
          title={heading}
          action={<TextLink href={link.href}>{link.label}</TextLink>}
        />
        <Reveal as="ul" stagger={110} className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {cards.map((card) => (
            <li key={card.slug}>
              <CaseCard card={card} sizes="(min-width: 1080px) 33vw, (min-width: 760px) 50vw, 100vw" />
            </li>
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}

/** Every industry and team we serve, each linking to its problem and first build on Solutions. */
export function HomeIndustries({ eyebrow, heading, accent, lede, link, items }: Home["industries"]) {
  return (
    <Section id="industries" aria-labelledby="industries-heading">
      <Container>
        <SectionHeader
          id="industries-heading"
          eyebrow={eyebrow}
          title={heading}
          accent={accent}
          lede={lede}
          action={<TextLink href={link.href}>{link.label}</TextLink>}
        />
        {/* The grid rises as one: its cells share hairline gaps that would show grey if they rose apart. */}
        <Reveal as="ul" className="grid gap-px overflow-hidden rounded-panel bg-line ring-1 ring-line sm:grid-cols-2 lg:grid-cols-5">
          {items.map((item) => (
            <li key={item.id} className="bg-paper">
              <SmartLink
                href={`/solutions#${item.id}`}
                className="group/industry grid h-full grid-cols-[2.5rem_minmax(0,1fr)_auto] content-start items-center gap-x-4 p-5 transition-colors duration-(--duration-base) hover:bg-panel focus-visible:-outline-offset-2 sm:flex sm:flex-col sm:items-stretch sm:p-6"
              >
                {/* On phones the icon, name and arrow share a row, with the problem under the name. */}
                <span className="contents sm:flex sm:items-center sm:justify-between">
                  <span className="grid size-10 place-items-center rounded-sm bg-panel-2 text-brand transition-colors duration-(--duration-base) group-hover/industry:bg-brand group-hover/industry:text-paper group-focus-visible/industry:bg-brand group-focus-visible/industry:text-paper motion-safe:transition-[background-color,color,scale] motion-safe:group-hover/industry:scale-105">
                    <Icon name={item.icon} className="size-5" />
                  </span>
                  <span
                    aria-hidden="true"
                    className="col-start-3 row-start-1 text-faint transition-[translate,color] duration-(--duration-base) group-hover/industry:translate-x-1 group-hover/industry:text-brand group-focus-visible/industry:translate-x-1 group-focus-visible/industry:text-brand motion-reduce:transition-none"
                  >
                    →
                  </span>
                </span>
                <span className="col-start-2 row-start-1 font-display text-title sm:mt-6">{item.label}</span>
                <span className="col-span-2 col-start-2 mt-1 text-small text-pretty text-copy sm:mt-2">{item.problem}</span>
              </SmartLink>
            </li>
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}

/** How a project runs, in four steps a first-time buyer can follow. */
export function HomeProcess({ eyebrow, heading, accent, items, link }: Home["process"]) {
  return (
    <Section id="how-we-work" tone="tint" aria-labelledby="process-heading">
      <Container>
        <SectionHeader
          id="process-heading"
          eyebrow={eyebrow}
          title={heading}
          accent={accent}
          action={<TextLink href={link.href}>{link.label}</TextLink>}
        />
        <PlayGate threshold={0.4}>
          <Reveal as="ol" stagger={120} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((step, index) => (
              <li key={step.title} className="relative border-t-2 border-line-strong pt-6">
                <span aria-hidden="true" data-step={index} className={processStyles.line} />
                <span className="font-mono text-caption text-brand">{`Step ${String(index + 1).padStart(2, "0")}`}</span>
                <h3 className="mt-3 font-display text-title">{step.title}</h3>
                <p className="mt-2 text-small text-pretty text-copy">{step.body}</p>
              </li>
            ))}
          </Reveal>
        </PlayGate>
      </Container>
    </Section>
  );
}
