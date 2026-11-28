import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { IndustryView } from "@/components/industry/industry-view";
import { industries, industryBySlug, industryHref } from "@/content/industries";
import { pageMetadata } from "@/lib/metadata";

type Props = PageProps<"/industries/[slug]">;

async function findIndustry(params: Props["params"]) {
  const { slug } = await params;
  return industryBySlug(slug) ?? notFound();
}

export const instant = false;

export function generateStaticParams() {
  return industries.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, meta } = await findIndustry(params);
  return pageMetadata({ ...meta, path: industryHref(slug) });
}

export default async function IndustryPage({ params }: Props) {
  return <IndustryView industry={await findIndustry(params)} />;
}
