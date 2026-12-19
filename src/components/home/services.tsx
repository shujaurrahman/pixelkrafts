import { OfferingList } from "@/components/offering/offering-list";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import type { homePage } from "@/content/home";
import { offeringBySlug } from "@/content/offerings";

/** What we do: the services by name, each with its screen. */
export function HomeServices({ heading, order }: (typeof homePage)["services"]) {
  return (
    <Section id="services" aria-labelledby="services-heading">
      <Container>
        <SectionHeader id="services-heading" title={heading} />
        <OfferingList items={order.map((slug) => ({ offering: offeringBySlug(slug) }))} />
      </Container>
    </Section>
  );
}
