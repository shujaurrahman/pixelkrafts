import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { trust } from "@/content/trust";

/** The standards our work follows, as four plain cards, with a line that says they are not certificates. */
export function TrustStandards() {
  return (
    <Section id="standards" tone="tint" aria-labelledby="standards-heading">
      <Container>
        <SectionHeader id="standards-heading" title={trust.heading} />
        <Reveal as="ul" stagger={80} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {trust.items.map((standard) => (
            <li key={standard.code} className="rounded-[12px] bg-paper p-6 text-ink sm:p-8">
              <span aria-hidden="true" className="grid size-11 place-items-center rounded-full bg-brand-soft text-brand">
                <Icon name={standard.icon} className="size-5" />
              </span>
              <h3 className="mt-6 text-title sm:mt-10">{standard.code}</h3>
              <p className="text-small text-slate">{standard.name}</p>
              <p className="mt-3 text-pretty text-slate">{standard.inPractice}</p>
            </li>
          ))}
        </Reveal>
        <p className="mt-6 text-small text-muted">{trust.note}</p>
      </Container>
    </Section>
  );
}
