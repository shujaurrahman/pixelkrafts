import { ReachMap } from "@/components/about/reach-map";
import { ContactBand } from "@/components/sections/contact-band";
import { Offices } from "@/components/sections/offices";
import { PageHero } from "@/components/sections/page-hero";
import { WorkBand } from "@/components/sections/work-band";
import { JsonLd } from "@/components/ui/json-ld";
import { aboutPage } from "@/content/about";
import { locationHref, locations, locationsHub } from "@/content/locations";
import { casesBySlug } from "@/content/work";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

const { meta, hero, work } = locationsHub;

export const metadata = pageMetadata({ ...meta, path: "/locations" });

export default function LocationsPage() {
  const list = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: meta.title,
    itemListElement: locations.map((location, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: location.schema.name,
      url: new URL(locationHref(location.slug), site.url).href,
    })),
  };

  return (
    <main id="main">
      <PageHero {...hero} media={<ReachMap {...aboutPage.reach} />} />
      <Offices />
      <WorkBand heading={work.heading} items={casesBySlug(work.slugs)} />
      <ContactBand />
      <JsonLd data={list} />
    </main>
  );
}
