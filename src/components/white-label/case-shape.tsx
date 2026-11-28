import { Chip } from "@/components/ui/chip";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import type { Section as SectionData, TitledItem } from "@/content/types";
import { keepCompounds } from "./keep-compounds";

type CaseShapeProps = SectionData<TitledItem> & { id?: string; label: string };

/**
 * The shape of a typical white-label project as a spec sheet: the label in the
 * sheet's header bar, so no one reads it as a client story, then each step as
 * a mono key beside what happens. No names, logos or figures.
 */
export function CaseShape({ id = "pattern", label, heading, lede, items }: CaseShapeProps) {
  const headingId = `${id}-heading`;

  return (
    <Section id={id} tone="tint" aria-labelledby={headingId}>
      <Container className="grid items-start lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <SectionHeader
          id={headingId}
          title={keepCompounds(heading)}
          lede={lede}
          className="lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:mb-0"
        />
        <div className="overflow-hidden rounded-panel border border-line bg-paper shadow-card">
          <div className="flex h-12 items-center border-b border-divider bg-tint px-5 sm:px-7">
            <Chip>{label}</Chip>
          </div>
          <dl className="px-5 sm:px-7">
            {items.map((item) => (
              <div
                key={item.title}
                className="grid gap-1.5 border-t border-divider py-4.5 first:border-t-0 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-6"
              >
                <dt className="font-mono text-micro text-muted uppercase sm:pt-1.5">{item.title}</dt>
                <dd className="text-pretty">{item.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </Section>
  );
}
