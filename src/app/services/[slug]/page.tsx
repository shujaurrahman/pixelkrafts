import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { OfferingView } from "@/components/offering/offering-view";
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

export default async function ServicePage({ params }: Props) {
  return <OfferingView offering={await findService(params)} />;
}
