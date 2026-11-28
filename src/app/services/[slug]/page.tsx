import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AiSearchView } from "@/components/offering/ai-search/ai-search-view";
import { ServiceView } from "@/components/offering/service/service-view";
import { services } from "@/content/services";
import { pageMetadata } from "@/lib/metadata";

type Props = PageProps<"/services/[slug]">;

async function findService(params: Props["params"]) {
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

// AI search visibility, the first offering, has its own fuller page.
export default async function ServicePage({ params }: Props) {
  const service = await findService(params);
  return service.slug === "ai-search-visibility" ? <AiSearchView service={service} /> : <ServiceView service={service} />;
}
