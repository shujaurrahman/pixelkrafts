import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LocationView } from "@/components/location/location-view";
import { locations } from "@/content/locations";
import { pageMetadata } from "@/lib/metadata";

type Props = PageProps<"/locations/[slug]">;

async function findLocation(params: Props["params"]) {
  const { slug } = await params;
  return locations.find((location) => location.slug === slug) ?? notFound();
}

// Params are read at the top level, not inside Suspense, so each prerendered page ships
// its content inline and reads without JavaScript. This opts the route out of the instant shell.
export const instant = false;

export function generateStaticParams() {
  return locations.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, meta } = await findLocation(params);
  return pageMetadata({ ...meta, path: `/locations/${slug}` });
}

export default async function LocationPage({ params }: Props) {
  return <LocationView location={await findLocation(params)} />;
}
