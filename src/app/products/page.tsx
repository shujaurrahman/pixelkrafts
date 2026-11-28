import { Reveal } from "@/components/motion/reveal";
import { OfferingScreen } from "@/components/offering/screens";
import { NextSteps } from "@/components/sections/next-steps";
import { PageHero } from "@/components/sections/page-hero";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { TextLink } from "@/components/ui/text-link";
import { nextSteps } from "@/content/global";
import { offeringHref, offeringLabels } from "@/content/offerings";
import { products, productsHub } from "@/content/products";
import { cx } from "@/lib/cx";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ ...productsHub.meta, path: "/products" });

export default function ProductsPage() {
  const { hero, list, compare } = productsHub;
  return (
    <main id="main">
      <PageHero {...hero}>
        <ul aria-label={list.heading} className="flex flex-wrap justify-center gap-2">
          {products.map((product) => (
            <li key={product.slug}>
              <a
                href={`#${product.slug}`}
                className="inline-flex min-h-hit items-center gap-2 rounded-pill border border-line bg-paper px-4 text-small transition-colors duration-(--duration-fast) hover:border-ink"
              >
                <Icon name={product.icon} className="size-4 text-brand" />
                {product.name}
              </a>
            </li>
          ))}
        </ul>
      </PageHero>

      <Section id="products" tone="tint" aria-labelledby="products-heading">
        <Container>
          <SectionHeader id="products-heading" eyebrow={list.eyebrow} title={list.heading} lede={list.lede} />
          <ol className="grid grid-cols-[minmax(0,1fr)] gap-6">
            {products.map((product, index) => (
              <Reveal
                as="li"
                key={product.slug}
                id={product.slug}
                className="scroll-mt-[calc(var(--header-h)+1.5rem)] rounded-panel bg-paper p-4 ring-1 ring-line sm:p-6 lg:p-8"
              >
                <article className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-2 lg:items-center lg:gap-12">
                  <div className={cx("px-2 sm:px-0", index % 2 === 1 && "lg:order-2")}>
                    <div className="flex items-center gap-3">
                      <span className="grid size-11 place-items-center rounded-sm bg-panel-2 text-brand">
                        <Icon name={product.icon} className="size-6" />
                      </span>
                      <Eyebrow dot={false} detail={String(index + 1).padStart(2, "0")}>
                        {offeringLabels.product}
                      </Eyebrow>
                    </div>
                    <h3 className="mt-6 font-display text-heading text-balance">{product.name}</h3>
                    <p className="mt-3 font-display text-title text-balance">
                      {product.hero.heading} <span className="text-brand-vivid">{product.hero.accent}</span>
                    </p>
                    <p className="mt-4 max-w-[34em] text-pretty text-copy">{product.hero.lede}</p>
                    <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                      {product.problem.items.map((item) => (
                        <li key={item.title} className="flex gap-2.5 text-small">
                          <Icon name="check" className="mt-0.5 size-4 text-brand" stroke={2} />
                          {item.title}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                      <ButtonLink href={offeringHref(product)} variant="dark" size="small">
                        {`See ${product.name}`}
                      </ButtonLink>
                    </div>
                  </div>
                  <div className={cx("wash-panel rounded-panel p-3 sm:p-5", index % 2 === 1 && "lg:order-1")}>
                    <OfferingScreen screen={product.screen} />
                  </div>
                </article>
              </Reveal>
            ))}
          </ol>
        </Container>
      </Section>

      <Section id="compare" aria-labelledby="compare-heading">
        <Container>
          <SectionHeader id="compare-heading" eyebrow={compare.eyebrow} title={compare.heading} align="center" />
          <Reveal as="ul" stagger={120} className="mx-auto grid max-w-[64rem] gap-5 md:grid-cols-2">
            {compare.items.map((item, index) => (
              <li
                key={item.title}
                className={cx("flex flex-col rounded-panel p-7 sm:p-9", index === 0 ? "tone-ink" : "tone-paper ring-1 ring-line")}
              >
                <h3 className="font-display text-heading">{item.title}</h3>
                <p className="mt-3 text-pretty text-copy">{item.body}</p>
                <ul className="mt-6 grid gap-2.5">
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-2.5 text-small">
                      <Icon name="check" className="mt-0.5 size-4 text-accent" stroke={2} />
                      {point}
                    </li>
                  ))}
                </ul>
                {index === 1 ? (
                  <TextLink href={item.link.href} className="mt-auto pt-6">
                    {item.link.label}
                  </TextLink>
                ) : null}
              </li>
            ))}
          </Reveal>
        </Container>
      </Section>

      <NextSteps {...nextSteps} />
    </main>
  );
}
