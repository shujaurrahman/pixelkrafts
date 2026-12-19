import { Reveal } from "@/components/motion/reveal";
import { OfferingTile } from "@/components/offering/offering-tile";
import { ContactBand } from "@/components/sections/contact-band";
import { PageHero } from "@/components/sections/page-hero";
import { Container } from "@/components/ui/container";
import { products, productsHub } from "@/content/products";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ ...productsHub.meta, path: "/products" });

export default function ProductsPage() {
  return (
    <main id="main">
      <PageHero {...productsHub.hero} />
      <section aria-label="Products" className="pb-section">
        <Container>
          <ul className="grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-2 lg:gap-x-8 lg:gap-y-16">
            {products.map((product, index) => (
              <Reveal as="li" key={product.slug} className={index === 0 ? "md:col-span-2" : undefined}>
                <OfferingTile offering={product} as="h2" />
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>
      <ContactBand />
    </main>
  );
}
