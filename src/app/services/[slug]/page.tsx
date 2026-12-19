import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AiSearchHero } from "@/components/offering/ai-search/hero";
import { OfferingStage } from "@/components/offering/offering-tile";
import { OfferingView } from "@/components/offering/offering-view";
import { ContactBand } from "@/components/sections/contact-band";
import { offeringHref } from "@/content/offerings";
import { aiSearchStory, services, servicesHub } from "@/content/services";
import type { Service } from "@/content/types";
import { casesForService } from "@/content/work";
import { pageMetadata } from "@/lib/metadata";

type Props = PageProps<"/services/[slug]">;

async function findService(params: Props["params"]): Promise<Service> {
  const { slug } = await params;
  return services.find((service) => service.slug === slug) ?? notFound();
}

// Params are read at the top level, not inside Suspense, so each prerendered page ships
// its content inline and reads without JavaScript. This opts the route out of the instant shell.
export const instant = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, meta } = await findService(params);
  return pageMetadata({ ...meta, path: `/services/${slug}` });
}

export default async function ServicePage({ params }: Props) {
  const service = await findService(params);
  const parent = servicesHub.hero.breadcrumb[1];
  const work = casesForService(service.slug);

  // AI search visibility opens with its own demo and closes with the free check.
  if (service.slug === "ai-search-visibility") {
    return (
      <OfferingView
        offering={service}
        parent={parent}
        work={work}
        hero={<AiSearchHero breadcrumb={[parent, { label: service.name, href: offeringHref(service) }]} hero={service.hero} />}
        closing={<ContactBand {...aiSearchStory.closing} />}
      />
    );
  }

  return (
    <OfferingView
      offering={service}
      parent={parent}
      work={work}
      media={<OfferingStage screen={service.screen} className="sm:px-16 lg:px-32" />}
    />
  );
}
