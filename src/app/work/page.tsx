import { CaseCard } from "@/components/sections/case-card";
import { NextSteps } from "@/components/sections/next-steps";
import { PageHero } from "@/components/sections/page-hero";
import { Container } from "@/components/ui/container";
import { JsonLd } from "@/components/ui/json-ld";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { TextLink } from "@/components/ui/text-link";
import { CaseExplorer } from "@/components/work/case-explorer";
import { FlagshipCases } from "@/components/work/flagship-cases";
import { GridCloser } from "@/components/work/grid-closer";
import { ScreenWall } from "@/components/work/screen-wall";
import { SectorStrip } from "@/components/work/sector-strip";
import { workPage, type WorkCard } from "@/content/work";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata = pageMetadata({ ...workPage.meta, path: "/work" });

// Three cards to a row from 1080px, in a 1320px container with 24px gaps.
const cardSizes = "(min-width: 1080px) 424px, (min-width: 760px) 50vw, 100vw";

/**
 * The work page: the hero over a wall of real screens, the flagship cases, the industries
 * and countries the work covers, then every case in a grid that filters by service.
 */
export default function WorkPage() {
  const { hero, explorer, whiteLabelNote, nextSteps } = workPage;
  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: explorer.eyebrow,
    numberOfItems: explorer.items.length,
    itemListElement: explorer.items.map((card, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: `${card.name}: ${card.title}`,
      url: new URL(card.href, site.url).href,
    })),
  };

  return (
    <main id="main">
      <PageHero {...hero} media={<ScreenWall />} />
      <FlagshipCases />
      <SectorStrip />
      <Section id="cases" divider aria-labelledby="cases-heading">
        <Container>
          <SectionHeader
            id="cases-heading"
            eyebrow={explorer.eyebrow}
            title={explorer.heading}
            accent={explorer.accent}
            lede={explorer.lede}
          />
          <CaseExplorer
            filters={explorer.filters}
            items={explorer.items.map((card: WorkCard, index) => ({
              slug: card.slug,
              filters: card.filters,
              // The explorer lays the cards in a sideways row on phones.
              card: <CaseCard card={card} index={index + 1} sizes={cardSizes} row />,
            }))}
            closer={<GridCloser />}
          />
          {/* The grid ends on a line, not a second banner, so the page closes once, on the next steps. */}
          <p
            id="white-label-note"
            className="mt-12 flex flex-wrap items-baseline gap-x-3 gap-y-2 border-t border-divider pt-6 text-small"
          >
            <span>
              <span className="font-medium">{whiteLabelNote.heading}.</span>{" "}
              <span className="text-muted">{whiteLabelNote.lede}</span>
            </span>
            <TextLink href={whiteLabelNote.link.href} arrow>
              {whiteLabelNote.link.label}
            </TextLink>
          </p>
        </Container>
      </Section>
      <NextSteps {...nextSteps} />
      <JsonLd data={schema} />
    </main>
  );
}
