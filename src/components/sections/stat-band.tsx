import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { MetricValue } from "@/components/ui/metric-value";
import { Section, type Tone } from "@/components/ui/section";
import type { KeyFact } from "@/content/types";
import { cx } from "@/lib/cx";

type StatBandProps = {
  items: readonly KeyFact[];
  tone?: Tone;
  /** Read by screen readers only; the figures speak for themselves on screen. */
  heading?: string;
  id?: string;
};

/**
 * Figures in ink, each with a mono label for what it counts and a line on what
 * it means. Each figure counts up from 1 as the band scrolls into view, as
 * Antino's numbers do; figures of 1 or less and reduced motion stay still.
 */
export function StatBand({ items, tone = "paper", heading, id = "numbers" }: StatBandProps) {
  const headingId = `${id}-heading`;

  return (
    <Section
      id={id}
      tone={tone}
      spacing="compact"
      aria-labelledby={heading ? headingId : undefined}
      // On paper the band is solid white with a closing hairline, so the page grid stops behind the figures.
      className={tone === "paper" ? "border-b border-divider bg-paper" : undefined}
    >
      <Container>
        {heading ? (
          <h2 id={headingId} className="sr-only">
            {heading}
          </h2>
        ) : null}
        <Reveal as="ul" stagger={100} className="grid grid-cols-2 gap-y-9 nav:grid-cols-4">
          {items.map((item, index) => (
            // Each figure spans two rows of the list, so a label that wraps keeps the lines beside it level.
            <li key={item.label} className={cx("row-span-2 grid grid-rows-subgrid gap-y-0 border-divider", ruleFor(index))}>
              <p>
                <span className="block text-metric tabular-nums max-[559px]:text-5xl">
                  {item.prefix ? <span className="text-[0.4em] tracking-[-0.02em] text-muted">{item.prefix} </span> : null}
                  <MetricValue value={item.value} count />
                  {item.unit ? <span className="text-[0.4em] tracking-[-0.02em]"> {item.unit}</span> : null}
                </span>
                <span className="mt-4 block font-mono text-eyebrow uppercase">
                  {item.label}
                </span>
              </p>
              {item.meaning ? (
                <p className="mt-1.5 max-w-[26ch] text-small text-pretty text-muted">{item.meaning}</p>
              ) : null}
            </li>
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}

/** Two figures a row on phones, four from 900px; a hairline sits before every figure that is not first in its row. */
function ruleFor(index: number) {
  if (index === 0) return "pe-[18px] nav:pe-7";
  if (index % 2 === 1) return "border-s ps-[18px] pe-[18px] nav:px-7";
  return "pe-[18px] nav:border-s nav:px-7";
}
