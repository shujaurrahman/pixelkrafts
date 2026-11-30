import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { TextLink } from "@/components/ui/text-link";
import type { Section as SectionData, TitledItem } from "@/content/types";
import { cx } from "@/lib/cx";
import { keepCompounds } from "./keep-compounds";

type RuleGridProps = SectionData<TitledItem> & { id?: string };

/**
 * How we protect the agency's client, on ink: the rules numbered in one raised
 * panel, two across from 760px and three from 1080px. The last rule closes the
 * panel full width with its link on the right. The list is negatively margined
 * so the panel clips the outer hairlines.
 */
export function RuleGrid({ id = "rules", heading, lede, items }: RuleGridProps) {
  const headingId = `${id}-heading`;
  const last = items.length - 1;

  return (
    <Section id={id} tone="ink" aria-labelledby={headingId} className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 ink-grid mask-radial-at-top-right mask-radial-from-0% mask-radial-to-60%"
      />
      <Container className="relative">
        <SectionHeader id={headingId} title={keepCompounds(heading)} lede={lede} />
        <div className="ink-raised overflow-hidden">
          <Reveal as="ol" stagger={80} className="-mr-px -mb-px grid md:grid-cols-2 lg:grid-cols-3">
            {items.map((rule, index) => (
              <li
                key={rule.title}
                className={cx(
                  "border-r border-b border-on-ink-line-soft p-5 sm:p-7 lg:p-8",
                  index === last && "md:col-span-full md:flex md:items-end md:justify-between md:gap-10",
                )}
              >
                <div>
                  <span aria-hidden="true" className="block font-mono text-micro text-accent tabular-nums">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-title text-balance sm:mt-5">{rule.title}</h3>
                  {rule.body ? (
                    <p className="mt-2 max-w-[52ch] text-small text-pretty text-copy">{rule.body}</p>
                  ) : null}
                </div>
                {rule.link ? (
                  <TextLink href={rule.link.href} arrow className="mt-2 text-small md:mt-0 md:flex-none">
                    {rule.link.label}
                  </TextLink>
                ) : null}
              </li>
            ))}
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
