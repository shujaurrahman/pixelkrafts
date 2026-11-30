import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { workPage } from "@/content/work/work-page";

const headingId = "reach-heading";

// Counts as two digits, as an index would print them: 06, 12.
const pad = (count: number) => String(count).padStart(2, "0");

/**
 * The industries and countries the case studies cover, counted from the cards, so the strip
 * can never claim more than the grid below shows: countries as a short ledger beside a
 * hairline grid of industries.
 */
export function SectorStrip() {
  const { reach } = workPage;
  return (
    <Section id="reach" tone="tint" spacing="compact" divider aria-labelledby={headingId}>
      <Container className="grid gap-x-16 gap-y-8 sm:gap-y-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div>
          <SectionHeader id={headingId} eyebrow={reach.eyebrow} title={reach.heading} accent={reach.accent} className="mb-10 max-sm:mb-6" />
          <h3 className="font-mono text-micro text-muted uppercase">{reach.marketsLabel}</h3>
          {/* Two countries to a row on a phone; one ledger line each from 600px. */}
          <ul className="mt-3 grid grid-cols-2 gap-x-6 border-t border-divider sm:block">
            {reach.markets.map((market) => (
              <li key={market.name} className="flex items-baseline justify-between gap-6 border-b border-divider py-3 sm:py-3.5">
                <span className="font-display text-title">{market.name}</span>
                <span className="font-mono text-caption text-muted tabular-nums">
                  {pad(market.count)}
                  <span className="sr-only"> case studies</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:pt-2">
          <h3 className="font-mono text-micro text-muted uppercase">{reach.sectorsLabel}</h3>
          {/* Hairlines and fill come from the cells, so a short last row ends as a step, not an empty cell. */}
          <ul className="mt-3 grid grid-cols-2 border-t border-l border-divider sm:grid-cols-3">
            {reach.sectors.map((sector) => (
              // A row of name and count on a phone, so fourteen cells stay short; from 600px a
              // tile with the count above the name.
              <li
                key={sector.name}
                className="flex items-baseline justify-between gap-3 border-r border-b border-divider bg-paper px-4 py-3.5 sm:min-h-26 sm:flex-col-reverse sm:items-stretch sm:gap-4 sm:p-5"
              >
                <span className="text-small font-medium text-pretty">{sector.name}</span>
                <span className="font-mono text-caption text-accent tabular-nums">
                  {pad(sector.count)}
                  <span className="sr-only"> case studies</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
