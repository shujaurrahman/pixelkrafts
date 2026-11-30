import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { snapCardSm, snapRowSm } from "@/components/ui/snap-row";
import { industryLabels, type Industry } from "@/content/industries";
import { cx } from "@/lib/cx";

/**
 * The pains an industry knows well, each with its icon, a line, and the fix in
 * a line. On phones the cards scroll sideways in one row, as they sit side by
 * side on desktop.
 */
export function ProblemGrid({ problems }: { problems: Industry["problems"] }) {
  return (
    <Section id="problems" tone="tint" aria-labelledby="problems-heading">
      <Container>
        <SectionHeader id="problems-heading" eyebrow={industryLabels.problems.eyebrow} title={problems.heading} />
        <Reveal
          as="ol"
          stagger={90}
          rail="sm"
          aria-labelledby="problems-heading"
          className={cx("grid gap-4 sm:grid-cols-2 lg:grid-cols-4", snapRowSm)}
        >
          {problems.items.map((item, index) => (
            <li key={item.title} className={cx("flex flex-col rounded-card bg-paper p-5 ring-1 ring-line sm:p-6", snapCardSm)}>
              <div className="flex items-start justify-between gap-4">
                <span className="grid size-10 place-items-center rounded-sm bg-brand-soft text-brand sm:size-12">
                  <Icon name={item.icon} className="size-5 sm:size-6" />
                </span>
                <span aria-hidden="true" className="font-mono text-micro text-faint tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-4 font-display text-title text-balance sm:mt-6">{item.title}</h3>
              <p className="mt-2 text-small text-pretty text-copy">{item.body}</p>
              <div className="mt-auto pt-4 sm:pt-6">
                <p className="flex items-start gap-2.5 border-t border-line pt-4 text-small font-medium text-pretty text-ink">
                  <span className="mt-0.5 grid size-5 flex-none place-items-center rounded-full bg-brand text-paper">
                    <Icon name="check" className="size-3" stroke={2.25} />
                  </span>
                  <span>
                    <span className="sr-only">{industryLabels.problems.fix}: </span>
                    {item.fix}
                  </span>
                </p>
              </div>
            </li>
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}
