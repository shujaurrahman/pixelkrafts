import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { JsonLd } from "@/components/ui/json-ld";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { TextLink } from "@/components/ui/text-link";
import type { FaqItem, Section as SectionData } from "@/content/types";
import styles from "./faq.module.css";

type FaqProps = SectionData<FaqItem> & {
  id?: string;
  eyebrow?: string;
  /** Draws a hairline above the section, for when it follows another paper section. */
  divider?: boolean;
};

/** Native details/summary: one answer open at a time, no client JavaScript. */
export function Faq({ id = "faq", eyebrow = "FAQ", heading, lede, items, footnote, cta, divider = false }: FaqProps) {
  const headingId = `${id}-heading`;
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <Section id={id} divider={divider} aria-labelledby={headingId}>
      <Container className="grid gap-2 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start lg:gap-16">
        <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
          <SectionHeader id={headingId} eyebrow={eyebrow} title={heading} lede={lede} className="lg:mb-0" />
          {cta ? (
            <TextLink href={cta.href} arrow className="-mt-4 mb-6 sm:mb-8 lg:mt-6 lg:mb-0">
              {cta.label}
            </TextLink>
          ) : null}
        </div>
        <div>
          <Reveal stagger={60} className={styles.list}>
            {items.map((item, index) => (
              <details key={item.q} name={id} open={index === 0} className="group border-t border-divider last:border-b">
                <summary className="group/q flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 font-display text-[1.125rem] leading-snug sm:min-h-17 sm:py-4 sm:text-title transition-colors duration-(--duration-base) hover:text-brand focus-visible:text-brand [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <span
                    aria-hidden="true"
                    className="relative size-[30px] flex-none rounded-full border border-divider transition-[color,background-color,border-color,rotate] duration-320 ease-out group-hover/q:border-brand group-hover/q:text-brand group-focus-visible/q:border-brand group-open:rotate-90 group-open:border-brand group-open:bg-brand group-open:text-paper motion-reduce:transition-none"
                  >
                    <span className="absolute inset-x-[8.5px] top-[13.2px] h-[1.6px] rounded-full bg-current" />
                    <span className="absolute inset-y-[8.5px] left-[13.2px] w-[1.6px] rounded-full bg-current transition-transform duration-320 ease-out group-open:scale-y-0 motion-reduce:transition-none" />
                  </span>
                </summary>
                <div className="max-w-[62ch] pe-6 pb-4 sm:pe-12 sm:pb-[22px]">
                  <p className="text-copy">{item.a}</p>
                  {item.link ? (
                    <TextLink href={item.link.href} arrow className="mt-1.5">
                      {item.link.label}
                    </TextLink>
                  ) : null}
                </div>
              </details>
            ))}
          </Reveal>
          {footnote ? <p className="mt-6 text-small text-muted">{footnote}</p> : null}
        </div>
      </Container>
      <JsonLd data={schema} />
    </Section>
  );
}
