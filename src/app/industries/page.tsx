import { Reveal } from "@/components/motion/reveal";
import { IndustryCard } from "@/components/industry/industry-card";
import { TeamCard } from "@/components/industry/team-card";
import { NextSteps } from "@/components/sections/next-steps";
import { PageHero } from "@/components/sections/page-hero";
import { Container } from "@/components/ui/container";
import { JsonLd } from "@/components/ui/json-ld";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { snapCardSm, snapRowSm } from "@/components/ui/snap-row";
import { nextSteps } from "@/content/global";
import { industries, industriesHub, industryHref, teams } from "@/content/industries";
import { workPage } from "@/content/work";
import { cx } from "@/lib/cx";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata = pageMetadata({ ...industriesHub.meta, path: "/industries" });

// Each card keeps the id its old Solutions anchor had, so /solutions#retail lands here on Retail.
const anchor = "scroll-mt-[calc(var(--header-h)+1.5rem)]";

export default function IndustriesPage() {
  const { hero, byIndustry, byTeam } = industriesHub;
  const list = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: industriesHub.meta.title,
    itemListElement: industries.map((industry, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: industry.label,
      url: new URL(industryHref(industry.slug), site.url).href,
    })),
  };

  return (
    <main id="main">
      <JsonLd data={list} />
      <PageHero {...hero} />

      <Section id={byIndustry.id} tone="tint" aria-labelledby={`${byIndustry.id}-heading`} className={anchor}>
        <Container>
          <SectionHeader
            id={`${byIndustry.id}-heading`}
            eyebrow={byIndustry.eyebrow}
            title={byIndustry.heading}
            lede={byIndustry.lede}
          />
          {/* On phones the industries, and the teams below, each scroll sideways in one row of cards. */}
          <Reveal as="ul" stagger={90} className={cx("grid gap-5 sm:grid-cols-2 lg:grid-cols-3", snapRowSm)}>
            {industries.map((industry) => (
              <li key={industry.slug} id={industry.slug} className={cx(anchor, snapCardSm)}>
                <IndustryCard industry={industry} />
              </li>
            ))}
          </Reveal>
        </Container>
      </Section>

      <Section id={byTeam.id} aria-labelledby={`${byTeam.id}-heading`} className={anchor}>
        <Container>
          <SectionHeader id={`${byTeam.id}-heading`} eyebrow={byTeam.eyebrow} title={byTeam.heading} lede={byTeam.lede} />
          <Reveal as="ul" stagger={90} className={cx("grid gap-5 lg:grid-cols-2", snapRowSm)}>
            {teams.map((team) => (
              <li key={team.id} id={team.id} className={cx(anchor, snapCardSm)}>
                <TeamCard
                  team={team}
                  cases={team.cases.flatMap((slug) => workPage.explorer.items.filter((card) => card.slug === slug))}
                />
              </li>
            ))}
          </Reveal>
        </Container>
      </Section>

      <NextSteps {...nextSteps} />
    </main>
  );
}
