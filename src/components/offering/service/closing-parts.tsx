import { Reveal } from "@/components/motion/reveal";
import { OfferingCard } from "@/components/offering/offering-card";
import { CaseCard } from "@/components/sections/case-card";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { snapCardSm, snapRowSm } from "@/components/ui/snap-row";
import { TextLink } from "@/components/ui/text-link";
import { offeringBySlug, offeringLabels } from "@/content/offerings";
import type { Service } from "@/content/services";
import { serviceLabels } from "@/content/services/labels";
import { workPage } from "@/content/work";
import { cx } from "@/lib/cx";

/** Delivered work that shows the service, when there is some; on a phone the cases scroll sideways in a row. */
export function Proof({ service, tone = "paper" }: { service: Service; tone?: "paper" | "tint" }) {
  const cards = service.proof
    .map((slug) => workPage.explorer.items.find((card) => card.slug === slug))
    .filter((card) => card !== undefined);
  if (!cards.length) return null;

  return (
    <Section id="proof" tone={tone} aria-labelledby="proof-heading">
      <Container>
        <SectionHeader
          id="proof-heading"
          eyebrow={serviceLabels.proof}
          title={offeringLabels.proof.heading}
          action={<TextLink href={offeringLabels.proof.link.href}>{offeringLabels.proof.link.label}</TextLink>}
        />
        <Reveal as="ul" stagger={90} className={cards.length === 1 ? "grid" : cx("grid gap-5 md:grid-cols-2 lg:grid-cols-3", snapRowSm)}>
          {cards.map((card) => (
            <li key={card.slug} className={cards.length === 1 ? undefined : snapCardSm}>
              <CaseCard card={card} lead={cards.length === 1} row={cards.length > 1} sizes="(min-width: 1080px) 33vw, (min-width: 760px) 50vw, 100vw" />
            </li>
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}

/** Other offerings that go well with this one; on a phone they scroll sideways in a row. */
export function Related({ service, tone = "tint" }: { service: Service; tone?: "paper" | "tint" }) {
  const related = service.related.map(offeringBySlug);
  return (
    <Section id="related" tone={tone} aria-labelledby="related-heading">
      <Container>
        <SectionHeader id="related-heading" eyebrow={serviceLabels.related} title={offeringLabels.related.heading} />
        <Reveal as="ul" stagger={90} className={cx("grid gap-4 md:grid-cols-3", snapRowSm)}>
          {related.map((item) => (
            <li key={item.slug} className={snapCardSm}>
              <OfferingCard offering={item} showKind />
            </li>
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}
