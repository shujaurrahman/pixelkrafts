import { Container } from "@/components/ui/container";
import { Rail } from "@/components/ui/rail";
import { SectionHeader } from "@/components/ui/section-header";
import { snapCardSm, snapRowSm } from "@/components/ui/snap-row";
import { TextLink } from "@/components/ui/text-link";
import { WorkTile } from "@/components/work/tile";
import type { homePage } from "@/content/home";
import { casesBySlug, isShown, workBand } from "@/content/work";
import { cx } from "@/lib/cx";

/** Selected work, right after the figures: full-row films between pairs, then a row of small cards. */
export function HomeWork({ heading, rows, more }: (typeof homePage)["work"]) {
  return (
    <section id="work" aria-labelledby="work-heading" className="overflow-x-clip pt-section-tight pb-section">
      <Container>
        <SectionHeader id="work-heading" title={heading} action={<TextLink href={workBand.link.href}>{workBand.link.label}</TextLink>} />
        <div className="grid grid-cols-1 gap-4 lg:gap-6">
          {rows.map((slugs) => {
            const items = casesBySlug(slugs).filter(isShown);
            return items.length === 1 ? (
              <WorkTile key={items[0].slug} item={items[0]} shape="wide" />
            ) : (
              <div key={items[0].slug} className={cx("grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-6", snapRowSm)}>
                {items.map((item) => (
                  <div key={item.slug} className={snapCardSm}>
                    <WorkTile item={item} />
                  </div>
                ))}
              </div>
            );
          })}
        </div>

        <div className="mt-14 sm:mt-20">
          <Rail labels={more.rail} header={<h3 className="text-heading text-balance">{more.heading}</h3>}>
            {casesBySlug(more.slugs)
              .filter(isShown)
              .map((item) => (
                <li key={item.slug} className="w-[15.5rem] sm:w-[18.5rem]">
                  <WorkTile item={item} shape="mini" as="h4" />
                </li>
              ))}
          </Rail>
        </div>
      </Container>
    </section>
  );
}
