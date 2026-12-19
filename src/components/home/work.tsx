import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { TextLink } from "@/components/ui/text-link";
import { WorkTile } from "@/components/work/tile";
import type { homePage } from "@/content/home";
import { shownCases, workBand } from "@/content/work";
import { cx } from "@/lib/cx";

/** Selected work, right after the figures: a project across the full row, then pairs. */
export function HomeWork({ heading, items }: (typeof homePage)["work"]) {
  return (
    <section id="work" aria-labelledby="work-heading" className="pt-section-tight pb-section">
      <Container>
        <SectionHeader id="work-heading" title={heading} action={<TextLink href={workBand.link.href}>{workBand.link.label}</TextLink>} />
        <ul className="grid grid-cols-1 gap-x-6 gap-y-10 sm:gap-y-14 md:grid-cols-2 lg:gap-x-8 lg:gap-y-20">
          {items.map(({ slug, wide }) => {
            const item = shownCases.find((shown) => shown.slug === slug);
            return item ? (
              <li key={slug} className={cx(wide && "md:col-span-2")}>
                <WorkTile item={item} shape={wide ? "wide" : "half"} />
              </li>
            ) : null;
          })}
        </ul>
      </Container>
    </section>
  );
}
