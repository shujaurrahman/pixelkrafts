import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import type { ProcessPage } from "@/content/process";

type BringListProps = ProcessPage["bring"] & { id?: string };

/**
 * What to have ready for the kickoff: the heading on the left and, beside it
 * from 1080px, one white sheet with a ticked row per item. The heading stays
 * in view while the sheet scrolls past.
 */
export function BringList({ id = "bring", heading, lede, items }: BringListProps) {
  const headingId = `${id}-heading`;
  return (
    <Section id={id} tone="tint" aria-labelledby={headingId}>
      <Container className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start lg:gap-x-16">
        <SectionHeader
          id={headingId}
          title={heading}
          lede={lede}
          className="lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:mb-0"
        />
        <ul className="rounded-panel border border-line bg-paper px-5 shadow-card sm:px-7">
          {items.map((item) => (
            <li key={item.title} className="flex gap-3.5 border-t border-line py-3 text-small first:border-t-0 sm:py-4">
              <svg
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
                className="mt-px size-[18px] flex-none text-accent"
              >
                <circle cx="8" cy="8" r="6.5" />
                <path d="M5.2 8.2 7.1 10l3.7-3.9" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>
                <span className="font-medium">{item.title}</span>
                {item.body ? <span className="mt-0.5 block text-copy">{item.body}</span> : null}
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
