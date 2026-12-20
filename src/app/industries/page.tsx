import { IndustryTile } from "@/components/industry/industry-tile";
import { Reveal } from "@/components/motion/reveal";
import { ContactBand } from "@/components/sections/contact-band";
import { PageHero } from "@/components/sections/page-hero";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { JsonLd } from "@/components/ui/json-ld";
import { SectionHeader } from "@/components/ui/section-header";
import { SmartLink } from "@/components/ui/smart-link";
import { industries, industriesHub, industryHref, teams } from "@/content/industries";
import { offeringBySlug, offeringHref } from "@/content/offerings";
import { cx } from "@/lib/cx";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

const { meta, hero, industries: industriesHeading, teams: teamsHeading } = industriesHub;

export const metadata = pageMetadata({ ...meta, path: "/industries" });

// Tiles and teams keep the ids the old Solutions page had, so /solutions#retail still lands on Retail.
const anchor = "scroll-mt-[calc(var(--header-h)+1.5rem)]";

export default function IndustriesPage() {
  const list = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: meta.title,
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

      <section aria-label={industriesHeading} className="pb-section">
        <Container>
          {/* The first takes two columns, so seven fill the grid with no gap. */}
          <Reveal as="ul" stagger={80} className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {industries.map((industry, index) => (
              <li key={industry.slug} id={industry.slug} className={cx(anchor, index === 0 && "col-span-2")}>
                <IndustryTile industry={industry} wide={index === 0} />
              </li>
            ))}
          </Reveal>
        </Container>
      </section>

      <section id="teams" aria-labelledby="teams-heading" className="pb-section">
        <Container>
          <SectionHeader id="teams-heading" title={teamsHeading} />
          <ul className="border-b border-divider">
            {teams.map((team) => (
              <li
                key={team.id}
                id={team.id}
                className={`${anchor} grid gap-x-8 gap-y-2 border-t border-divider py-5 sm:py-7 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:items-center`}
              >
                <h3 className="flex items-center gap-4 text-title sm:text-heading">
                  <Icon name={team.icon} className="size-6 text-brand" />
                  {team.label}
                </h3>
                <ul className="flex flex-wrap gap-x-8">
                  {team.offerings.map(offeringBySlug).map((offering) => (
                    <li key={offering.slug}>
                      <SmartLink href={offeringHref(offering)} className="inline-flex min-h-hit items-center text-copy hover:text-brand">
                        <span className="sweep">{offering.name}</span>
                      </SmartLink>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <ContactBand />
    </main>
  );
}
