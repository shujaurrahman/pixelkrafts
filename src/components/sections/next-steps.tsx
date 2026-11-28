import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Section } from "@/components/ui/section";
import type { NextSteps as NextStepsData } from "@/content/types";

type NextStepsProps = NextStepsData & { id?: string };

/**
 * The closing panel on every page: what happens after someone gets in touch,
 * as three numbered cards on the warm wash, with the actions beside the heading.
 */
export function NextSteps({ id = "next-steps", eyebrow, heading, lede, items, cta, secondaryCta }: NextStepsProps) {
  const headingId = `${id}-heading`;

  return (
    <Section id={id} aria-labelledby={headingId}>
      <Container>
        <div className="wash-panel rounded-panel px-5 py-10 sm:p-10 lg:p-14">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
            <div className="flex flex-col">
              {eyebrow ? <Eyebrow className="mb-5">{eyebrow}</Eyebrow> : null}
              <h2 id={headingId} className="text-display text-balance">
                {heading}
              </h2>
              {lede ? <p className="mt-5 max-w-[30em] text-lede text-pretty text-copy">{lede}</p> : null}
              {cta || secondaryCta ? (
                <div className="mt-8 flex flex-wrap gap-3 lg:mt-auto lg:pt-10">
                  {cta ? <ButtonLink href={cta.href}>{cta.label}</ButtonLink> : null}
                  {secondaryCta ? (
                    <ButtonLink href={secondaryCta.href} variant="dark">
                      {secondaryCta.label}
                    </ButtonLink>
                  ) : null}
                </div>
              ) : null}
            </div>

            <Reveal as="ol" stagger={120} className="grid gap-3">
              {items.map((step, index) => (
                <li
                  key={step.title}
                  className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-start gap-4 rounded-card border border-line bg-paper/90 p-5 shadow-lift sm:gap-5 sm:p-6"
                >
                  {/* The list is ordered already, so the number is decoration. */}
                  <span
                    aria-hidden="true"
                    className="grid size-10 place-items-center rounded-full bg-ink font-mono text-small text-paper tabular-nums first:bg-brand"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="font-mono text-micro text-brand uppercase">{step.when}</p>
                    <h3 className="mt-2 font-display text-title">{step.title}</h3>
                    <p className="mt-1 text-small text-pretty text-copy">{step.body}</p>
                  </div>
                </li>
              ))}
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}
