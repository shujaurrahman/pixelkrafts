import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { TextLink } from "@/components/ui/text-link";
import type { Cta, Section as SectionData } from "@/content/types";
import type { Industry } from "@/content/white-label";
import { keepCompounds } from "./keep-compounds";

type IndustryListProps = SectionData<Industry> & { id?: string; link: Cta };

/**
 * A ruled two-column list: each industry, numbered in content order (most
 * shipped work first), then what we built in it. It names no clients; the link
 * under it leads to the case studies we can name.
 */
export function IndustryList({ id = "industries", heading, lede, items, link }: IndustryListProps) {
  const headingId = `${id}-heading`;

  return (
    <Section id={id} aria-labelledby={headingId}>
      <Container>
        <SectionHeader id={headingId} title={keepCompounds(heading)} lede={lede} />
        <dl className="border-b border-divider">
          {items.map((item, index) => (
            <div
              key={item.name}
              className="grid gap-1 border-t border-divider py-3.5 sm:py-4 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-10 md:py-5"
            >
              <dt className="flex items-baseline gap-4 text-body leading-snug font-medium text-balance">
                <span aria-hidden="true" className="w-5 flex-none font-mono text-micro text-accent tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {item.name}
              </dt>
              <dd className="leading-normal text-pretty text-copy max-md:pl-9">{item.detail}</dd>
            </div>
          ))}
        </dl>
        <TextLink href={link.href} arrow className="mt-5">
          {link.label}
        </TextLink>
      </Container>
    </Section>
  );
}
