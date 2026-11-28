import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductView } from "@/components/product/product-view";
import { products } from "@/content/products";
import { pageMetadata } from "@/lib/metadata";

type Props = PageProps<"/products/[slug]">;

async function findProduct(params: Props["params"]) {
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
  return <ProductView product={await findProduct(params)} />;
}
