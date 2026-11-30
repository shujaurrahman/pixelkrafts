import type { CSSProperties } from "react";
import { Reveal } from "@/components/motion/reveal";
import { Steps } from "@/components/sections/steps";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import type { Section as SectionData, Step } from "@/content/types";

type WeeklyCycleProps = SectionData<Pick<Step, "title" | "body">> & { id?: string };

/**
 * How larger systems ship: the same five steps every week, then the closing
 * note. Where the steps run left to right (from 1080px) the note rides a dashed
 * path from the last step's marker back to the first, in the steps' own grey
 * line colour, so the note's icon stays the one accent. The path fades in with
 * the note, so under reduced motion it is simply there.
 */
export function WeeklyCycle({ id = "weekly", heading, lede, items, footnote }: WeeklyCycleProps) {
  const headingId = `${id}-heading`;
  return (
    <Section id={id} tone="tint" aria-labelledby={headingId}>
      <Container>
        <SectionHeader id={headingId} title={heading} lede={lede} />
        <Steps items={items} />
        {footnote ? (
          // One column per step, 28px apart, as in the steps' own row.
          <div
            className="lg:grid lg:grid-cols-(--steps) lg:gap-x-7"
            style={{ "--steps": `repeat(${items.length}, minmax(0, 1fr))` } as CSSProperties}
          >
            {/* From 1080px the note waits for the steps' line to draw; stacked, it shows with its row. */}
            <Reveal
              className="mt-6 sm:mt-8 lg:relative lg:col-[1/-2] lg:mt-6 lg:[--reveal-delay:900ms] lg:mr-[-43px] lg:ml-[13px] lg:h-13 lg:rounded-b-[18px] lg:border-[1.5px] lg:border-t-0 lg:border-dashed lg:border-line-strong"
            >
              {/* The arrowhead points back up at the first step; the dot marks where the path leaves the last. */}
              <span
                aria-hidden="true"
                className="absolute -top-[3px] -left-1.5 hidden size-2.5 rotate-45 border-t-[1.5px] border-l-[1.5px] border-line-strong lg:block"
              />
              <span
                aria-hidden="true"
                className="absolute -top-1 -right-[5px] hidden size-2 rounded-full bg-line-strong lg:block"
              />
              <p className="tone-paper inline-flex items-center gap-2.5 rounded-pill border border-line px-4 py-2.5 text-small font-medium lg:absolute lg:bottom-0 lg:left-1/2 lg:-translate-x-1/2 lg:translate-y-1/2 lg:whitespace-nowrap">
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  aria-hidden="true"
                  className="size-4.5 flex-none text-accent"
                >
                  <path d="M15.5 8.5A6 6 0 0 0 4.6 6.2M4.5 11.5a6 6 0 0 0 10.9 2.3" strokeLinecap="round" />
                  <path d="M4.2 2.8v3.6h3.6M15.8 17.2v-3.6h-3.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {footnote}
              </p>
            </Reveal>
          </div>
        ) : null}
      </Container>
    </Section>
  );
}
