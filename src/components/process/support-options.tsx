import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import type { ProcessPage, SupportIcon } from "@/content/process";

type SupportOptionsProps = ProcessPage["support"] & { id?: string };

// Line icons on a 20px grid: a pulse for watching the launch, a shield for
// fixes and patches, a loop for weekly releases, and two people for your team.
const paths: Record<SupportIcon, string> = {
  watch: "M2.5 10.5h3.25l2-5 4 9 2-4h3.75",
  plan: "M10 2.75 4.25 5v4.6c0 3.5 2.45 6.4 5.75 7.65 3.3-1.25 5.75-4.15 5.75-7.65V5L10 2.75ZM7.6 10l1.6 1.6 3.2-3.4",
  releases: "M15.5 8.5A6 6 0 0 0 4.6 6.2M4.5 11.5a6 6 0 0 0 10.9 2.3M4.2 2.8v3.6h3.6M15.8 17.2v-3.6h-3.6",
  takeover:
    "M7.5 9.25a2.75 2.75 0 1 0 0-5.5 2.75 2.75 0 0 0 0 5.5ZM2.75 16.5c0-2.6 2.1-4.6 4.75-4.6s4.75 2 4.75 4.6M13 4a2.6 2.6 0 0 1 0 5.1M14.4 12.1c1.75.55 2.85 2.15 2.85 4.4",
};

/**
 * What can follow the handover: the options ruled into one white panel, each
 * under its icon, with no prices. Two across on phones and tablets, with tighter
 * cards on phones, and four from 1080px, so every row is full.
 */
export function SupportOptions({ id = "support", heading, lede, items }: SupportOptionsProps) {
  const headingId = `${id}-heading`;
  return (
    <Section id={id} aria-labelledby={headingId}>
      <Container>
        <SectionHeader id={headingId} title={heading} lede={lede} />
        <Reveal className="overflow-hidden rounded-panel border border-line bg-paper shadow-card">
          <Reveal as="ul" stagger={90} className="-mr-px -mb-px grid grid-cols-2 lg:grid-cols-4">
            {items.map((item) => (
              <li key={item.title} className="border-r border-b border-line p-4 sm:p-7">
                <span
                  aria-hidden="true"
                  className="grid size-9 place-items-center rounded-sm border border-line bg-paper text-accent sm:size-10"
                >
                  <svg
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.6}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="size-5"
                  >
                    <path d={paths[item.icon]} />
                  </svg>
                </span>
                <h3 className="mt-3 text-balance max-sm:text-[1.0625rem] max-sm:leading-snug sm:mt-6 sm:text-title">{item.title}</h3>
                {item.body ? <p className="mt-1.5 text-pretty text-copy max-sm:text-caption sm:mt-2.5">{item.body}</p> : null}
              </li>
            ))}
          </Reveal>
        </Reveal>
      </Container>
    </Section>
  );
}
