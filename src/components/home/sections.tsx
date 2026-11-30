import { PlayGate } from "@/components/motion/play-gate";
import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { SmartLink } from "@/components/ui/smart-link";
import { TextLink } from "@/components/ui/text-link";
import type { homePage } from "@/content/home";
import { cx } from "@/lib/cx";
import processStyles from "./process.module.css";
import { snapRow } from "./snap-row";

type Home = typeof homePage;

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
        {/* The grid rises as one: its cells share hairline gaps that would show grey if they rose apart.
            On phones the cells become separate cards in one row that scrolls sideways, each as it is on desktop. */}
        <Reveal
          as="ul"
          className={cx(
            "grid gap-px overflow-hidden rounded-panel bg-line ring-1 ring-line sm:grid-cols-2 lg:grid-cols-5",
            snapRow,
            "max-sm:rounded-none max-sm:bg-transparent max-sm:ring-0",
          )}
        >
          {items.map((item) => (
            <li
              key={item.id}
              className="bg-paper max-sm:w-[68%] max-sm:flex-none max-sm:snap-start max-sm:overflow-hidden max-sm:rounded-card max-sm:ring-1 max-sm:ring-line"
            >
              <SmartLink
                href={item.href}
                className="group/industry flex h-full flex-col p-5 transition-colors duration-(--duration-base) hover:bg-panel focus-visible:-outline-offset-2 sm:p-6"
              >
                <span className="flex items-center justify-between">
                  <span className="grid size-10 place-items-center rounded-sm bg-panel-2 text-brand transition-colors duration-(--duration-base) group-hover/industry:bg-brand group-hover/industry:text-paper group-focus-visible/industry:bg-brand group-focus-visible/industry:text-paper motion-safe:transition-[background-color,color,scale] motion-safe:group-hover/industry:scale-105">
                    <Icon name={item.icon} className="size-5" />
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-faint transition-[translate,color] duration-(--duration-base) group-hover/industry:translate-x-1 group-hover/industry:text-brand group-focus-visible/industry:translate-x-1 group-focus-visible/industry:text-brand motion-reduce:transition-none"
                  >
                    →
                  </span>
                </span>
                <span className="mt-5 font-display text-title sm:mt-6">{item.label}</span>
                <span className="mt-2 text-small text-pretty text-copy">{item.problem}</span>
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
          {/* Two steps a row even on phones, as the wider layouts read across. */}
          <Reveal as="ol" stagger={120} className="grid grid-cols-2 gap-x-4 gap-y-7 sm:gap-5 lg:grid-cols-4">
            {items.map((step, index) => (
              <li key={step.title} className="relative border-t-2 border-line-strong pt-4 sm:pt-6">
                <span aria-hidden="true" data-step={index} className={processStyles.line} />
                <span className="font-mono text-caption text-brand">{`Step ${String(index + 1).padStart(2, "0")}`}</span>
                <h3 className="mt-2 font-display text-title text-balance sm:mt-3 sm:text-wrap">{step.title}</h3>
                <p className="mt-2 text-small text-pretty text-copy">{step.body}</p>
              </li>
            ))}
          </Reveal>
        </PlayGate>
      </Container>
    </Section>
  );
}
