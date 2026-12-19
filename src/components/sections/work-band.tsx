import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { TextLink } from "@/components/ui/text-link";
import { WorkTile } from "@/components/work/tile";
import { WorkRows } from "@/components/work/work-rows";
import { isShown, workBand, type WorkCase } from "@/content/work";

type WorkBandProps = {
  heading?: string;
  /** Strongest first. The first two with something to show stand side by side; one alone takes the full row. */
  items: readonly WorkCase[];
};

/** The projects behind a page. When none of them has a picture, they are listed as rows. */
export function WorkBand({ heading = workBand.heading, items }: WorkBandProps) {
  const shown = items.filter(isShown).slice(0, 2);
  if (!items.length) return null;

  return (
    <section id="work" aria-labelledby="work-heading" className="py-section">
      <Container>
        <SectionHeader
          id="work-heading"
          title={heading}
          action={<TextLink href={workBand.link.href}>{workBand.link.label}</TextLink>}
        />
        {shown.length ? (
          <div className={shown.length === 1 ? undefined : "grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2 lg:gap-x-8"}>
            {shown.map((item) => (
              <WorkTile key={item.slug} item={item} shape={shown.length === 1 ? "wide" : "half"} />
            ))}
          </div>
        ) : (
          <WorkRows items={items} />
        )}
      </Container>
    </section>
  );
}
