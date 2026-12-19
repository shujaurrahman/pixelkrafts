import { ContactBand } from "@/components/sections/contact-band";
import { PageHero } from "@/components/sections/page-hero";
import { Container } from "@/components/ui/container";
import { JsonLd } from "@/components/ui/json-ld";
import { Section } from "@/components/ui/section";
import { WorkTile } from "@/components/work/tile";
import { WorkGrid } from "@/components/work/work-grid";
import { WorkRows } from "@/components/work/work-rows";
import { cases, earlierCases, shownCases, workPage } from "@/content/work";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata = pageMetadata({ ...workPage.meta, path: "/work" });

/** The work page: every project on its stage, filtered by what was built, then the older work as a list. */
export default function WorkPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: workPage.meta.title,
    numberOfItems: cases.length,
    itemListElement: cases.map(({ slug, name, line }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: `${name}: ${line}`,
      url: new URL(`/work/${slug}`, site.url).href,
    })),
  };

  return (
    <main id="main">
      <PageHero {...workPage.hero} />
      <section aria-label={workPage.hero.heading} className="pb-section">
        <Container>
          <WorkGrid
            label={workPage.filter}
            all={workPage.all}
            kinds={workPage.kinds}
            items={shownCases.map((item, index) => {
              const wide = workPage.wide.includes(item.slug);
              return {
                slug: item.slug,
                kinds: item.kinds,
                wide,
                tile: <WorkTile item={item} shape={wide ? "wide" : "half"} as="h2" preload={index === 0} />,
              };
            })}
          />
        </Container>
      </section>
      <Section divider spacing="compact" aria-labelledby="earlier-heading" className="pb-section">
        <Container>
          <h2 id="earlier-heading" className="text-heading">
            {workPage.earlier}
          </h2>
          <div className="mt-6 sm:mt-8">
            <WorkRows items={earlierCases} />
          </div>
        </Container>
      </Section>
      <ContactBand />
      <JsonLd data={schema} />
    </main>
  );
}
