import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { OfferingView } from "@/components/offering/offering-view";
import { Workspace } from "@/components/offering/workspace";
import { AppWindow } from "@/components/ui/app-window";
import { Illustrative } from "@/components/ui/illustrative";
import { products, productsHub } from "@/content/products";
import type { Product } from "@/content/types";
import { casesBySlug } from "@/content/work";
import { pageMetadata } from "@/lib/metadata";

type Props = PageProps<"/products/[slug]">;

async function findProduct(params: Props["params"]): Promise<Product> {
  const { slug } = await params;
  return products.find((product) => product.slug === slug) ?? notFound();
}

// Params are read at the top level, not inside Suspense, so each prerendered page ships
// its content inline and reads without JavaScript. This opts the route out of the instant shell.
export const instant = false;

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, meta } = await findProduct(params);
  return pageMetadata({ ...meta, path: `/products/${slug}` });
}

export default async function ProductPage({ params }: Props) {
  const product = await findProduct(params);
  const { name, icon, workspace, proof = [] } = product;

  return (
    <OfferingView
      offering={product}
      parent={productsHub.hero.breadcrumb[1]}
      work={casesBySlug(proof)}
      media={
        <div className="relative rounded-[12px] bg-panel-2 px-3 pt-11 pb-3 sm:px-8 sm:pt-14 sm:pb-8 lg:px-16 lg:pb-16">
          <Illustrative className="absolute top-4 right-4 sm:top-5 sm:right-5" />
          <AppWindow title={name}>
            <Workspace name={name} icon={icon} workspace={workspace} />
          </AppWindow>
        </div>
      }
    />
  );
}
