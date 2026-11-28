import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyView } from "@/components/work/case-study-view";
import { cases } from "@/content/work";
import { pageMetadata } from "@/lib/metadata";

type Props = PageProps<"/work/[slug]">;

async function findCase(params: Props["params"]) {
  const { slug } = await params;
  return cases.find((item) => item.slug === slug) ?? notFound();
}

// Params are read at the top level, not inside Suspense, so each prerendered page ships
// its content inline and reads without JavaScript. This opts the route out of the instant shell.
export const instant = false;

export function generateStaticParams() {
  return cases.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, meta } = await findCase(params);
  return pageMetadata({ ...meta, path: `/work/${slug}` });
}

export default async function CasePage({ params }: Props) {
  const study = await findCase(params);
  return (
    <main id="main">
      <CaseStudyView study={study} />
    </main>
  );
}
