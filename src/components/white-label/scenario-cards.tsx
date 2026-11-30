import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import type { Section as SectionData, TitledItem } from "@/content/types";
import { keepCompounds } from "./keep-compounds";

type ScenarioCardsProps = SectionData<TitledItem> & { id?: string };

// One line icon per scenario, in content order: a team at capacity, a missing
// capability, a product of your own, and advice that needs software built.
const icons: readonly ReactNode[] = [
  <>
    <path d="M4 16.5a8 8 0 0 1 16 0" />
    <path d="m12 16.5 5-4" />
    <circle cx="12" cy="16.5" r="1.25" />
  </>,
  <>
    <rect x="4" y="4" width="7" height="7" rx="1.5" />
    <rect x="13" y="4" width="7" height="7" rx="1.5" />
    <rect x="4" y="13" width="7" height="7" rx="1.5" />
    <rect x="13" y="13" width="7" height="7" rx="1.5" strokeDasharray="2 2" />
    <path d="M16.5 15.2v3.6M14.7 17h3.6" />
  </>,
  <>
    <rect x="3" y="4.5" width="18" height="15" rx="2" />
    <path d="M3 8.5h18M6 6.5h.01M8.5 6.5h.01M7 12.5h6M7 15.5h10" />
  </>,
  <>
    <rect x="3" y="4" width="18" height="12" rx="1.5" />
    <path d="M12 16v4M8.5 20h7M6.5 12.5l3-3 2.5 2 4.5-4.5" />
  </>,
];

/**
 * Who the service is for: four scenarios ruled into one white panel, each under
 * a line icon in an outlined tile. Two by two from 760px.
 */
export function ScenarioCards({ id = "scenarios", heading, lede, items }: ScenarioCardsProps) {
  const headingId = `${id}-heading`;

  return (
    <Section id={id} tone="tint" aria-labelledby={headingId}>
      <Container>
        <SectionHeader id={headingId} title={keepCompounds(heading)} lede={lede} />
        <Reveal className="overflow-hidden rounded-panel border border-line bg-paper shadow-card">
          <Reveal as="ul" stagger={90} className="-mr-px -mb-px grid md:grid-cols-2">
            {items.map((item, index) => (
              <li key={item.title} className="border-r border-b border-divider p-5 sm:p-8 lg:p-10">
                <span
                  aria-hidden="true"
                  className="grid size-9 place-items-center rounded-sm border sm:size-10 border-divider bg-paper text-accent"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="size-5.5"
                  >
                    {icons[index]}
                  </svg>
                </span>
                <h3 className="mt-4 text-title sm:mt-6">{item.title}</h3>
                {item.body ? <p className="mt-2 max-w-[46ch] text-pretty text-copy max-sm:text-small sm:mt-2.5">{item.body}</p> : null}
              </li>
            ))}
          </Reveal>
        </Reveal>
      </Container>
    </Section>
  );
}
