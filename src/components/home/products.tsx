import { Reveal } from "@/components/motion/reveal";
import { ArrowSwap } from "@/components/ui/button-link";
import { OfferingScreen } from "@/components/offering/screens";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Section } from "@/components/ui/section";
import { SmartLink } from "@/components/ui/smart-link";
import { TextLink } from "@/components/ui/text-link";
import type { homePage } from "@/content/home";
import { offeringBySlug, offeringHref } from "@/content/offerings";
import { products as productPages } from "@/content/products";
import { ProductTabs } from "./product-tabs";

type HomeProductsProps = (typeof homePage)["products"];

/**
 * The products, after Antino's "One brain" band: tabs in a grey pill, then a
 * large grey panel washed with violet, the product's story on the left and
 * its screen at work on the right, running off the panel's edge.
 */
export function HomeProducts({ eyebrow, heading, note, link, items }: HomeProductsProps) {
  const products = items.map((item) => ({
    ...item,
    product: offeringBySlug(item.slug),
    // The plain words for what it is, shown beside the product's name.
    descriptor: productPages.find((page) => page.slug === item.slug)?.descriptor,
  }));

  return (
    <Section id="products" aria-labelledby="home-products-heading">
      <Container>
        <Reveal stagger={90} className="mb-[clamp(1.5rem,2.6vw,2rem)] flex flex-col gap-3 sm:gap-5">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 id="home-products-heading" className="max-w-[62.5rem] text-display text-balance">
            {heading}
          </h2>
        </Reveal>

        <ProductTabs
          label={eyebrow}
          tabs={products.map(({ slug, product }) => ({ id: slug, name: product.name }))}
          panels={products.map(({ slug, subtitle, body, points, product, descriptor }) => (
            <article
              key={slug}
              className="overflow-hidden rounded-panel bg-panel-2 bg-[radial-gradient(55%_90%_at_100%_0%,rgb(123_47_247/0.3),transparent_70%),radial-gradient(50%_80%_at_70%_110%,rgb(167_139_250/0.42),transparent_70%),radial-gradient(40%_60%_at_0%_100%,rgb(196_165_255/0.22),transparent_70%)]"
            >
              <div className="grid items-center gap-[clamp(1.5rem,3.4vw,3.5rem)] p-[clamp(1.75rem,3.6vw,3.5rem)] max-sm:p-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:pe-0">
                <div className="flex flex-col items-start gap-4">
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-display text-heading">
                      {product.name}
                      {descriptor ? (
                        <span className="mt-1 block font-mono text-micro font-normal tracking-normal text-slate uppercase">
                          {descriptor}
                        </span>
                      ) : null}
                    </h3>
                    <p className="text-body font-medium text-brand-vivid">{subtitle}</p>
                  </div>
                  <p className="max-w-[32.5rem] text-body leading-[1.6] text-copy sm:text-[1.0625rem]">{body}</p>
                  <ul className="flex w-full flex-col gap-3 border-y border-line-strong/60 py-4">
                    {points.map((point) => (
                      <li key={point.title} className="flex flex-col gap-0.5">
                        <span className="inline-flex items-center gap-2 text-body font-medium text-ink">
                          <span aria-hidden="true" className="size-1.5 flex-none rounded-full bg-brand-vivid" />
                          {point.title}
                        </span>
                        <span className="ps-3.5 text-small text-copy">{point.body}</span>
                      </li>
                    ))}
                  </ul>
                  <SmartLink
                    href={offeringHref(product)}
                    className="group/link inline-flex items-center gap-1.5 text-body font-medium whitespace-nowrap text-ink transition-colors duration-200 hover:text-brand-vivid"
                  >
                    <span className="sweep">Explore {product.name}</span>
                    <ArrowSwap external={false} group="link" />
                  </SmartLink>
                </div>
                {/* On wide screens the window runs off the panel's right edge, as on Antino's. */}
                <div className="pt-2 lg:[&_figure>div:first-child]:rounded-e-none lg:[&_figure>div:first-child]:border-e-0 [&_figure>div:first-child]:shadow-[0_30px_60px_-30px_rgb(31_32_34/0.4),0_8px_20px_-12px_rgb(31_32_34/0.18)]">
                  <OfferingScreen screen={product.screen} />
                </div>
              </div>
            </article>
          ))}
        />

        <div className="mt-[clamp(1.5rem,2.6vw,2rem)] flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
          <p className="text-body text-copy">{note}</p>
          <TextLink href={link.href}>{link.label}</TextLink>
        </div>
      </Container>
    </Section>
  );
}
