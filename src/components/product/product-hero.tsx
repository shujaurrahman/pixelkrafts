import { HeroSphere } from "@/components/home/hero-sphere";
import { PlayGate } from "@/components/motion/play-gate";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { JsonLd } from "@/components/ui/json-ld";
import { SmartLink } from "@/components/ui/smart-link";
import { productStory } from "@/content/products/story-shared";
import type { Cta, Product } from "@/content/types";
import { cx } from "@/lib/cx";
import { site } from "@/lib/site";
import styles from "./hero.module.css";
import { ToneHeading } from "./tone-heading";

type ProductHeroProps = { product: Product; crumbs: readonly Cta[] };

/**
 * The opening, after Antino's: the heading in three lines beside a turning
 * sphere of dots, then the client it was first built for and its numbers.
 */
export function ProductHero({ product, crumbs }: ProductHeroProps) {
  const { story, hero, numbers } = product;
  return (
    <header className="relative isolate overflow-x-clip pt-8 sm:pt-10">
      <div
        aria-hidden="true"
        className="dot-grid absolute inset-x-0 top-0 -z-10 h-[42rem] mask-b-from-40% mask-b-to-100%"
      />
      <Container>
        <Breadcrumb items={crumbs} />

        <div className="mt-10 grid items-center gap-y-6 sm:mt-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-x-10">
          <div>
            <Eyebrow className="mb-6">{story.hero.eyebrow}</Eyebrow>
            <ToneHeading as="h1" runs={story.hero.heading} stacked className="text-page leading-[1.04]" />
            <p className="mt-7 max-w-[36em] text-lede text-pretty text-copy">{hero.lede}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href={productStory.cta.href}>{productStory.cta.label}</ButtonLink>
              <ButtonLink href={productStory.secondaryCta.href} variant="dark">
                {productStory.secondaryCta.label}
              </ButtonLink>
            </div>
          </div>

          <PlayGate className={cx(styles.stage, "mx-auto w-full max-w-[19rem] sm:max-w-[26rem] lg:max-w-[30rem]")}>
            <div aria-hidden="true" className={styles.plus} />
            <div aria-hidden="true" className={styles.glow} />
            <HeroSphere className="block size-full" />
            <span
              aria-hidden="true"
              className="absolute bottom-[8%] left-0 inline-flex items-center gap-2 rounded-pill bg-paper py-1.5 ps-1.5 pe-3.5 text-caption font-medium shadow-float ring-1 ring-line play-running:animate-float sm:-left-[4%]"
            >
              <span className="grid size-7 place-items-center rounded-full bg-brand-soft text-brand">
                <Icon name={product.icon} className="size-4" />
              </span>
              {product.name}
            </span>
          </PlayGate>
        </div>

        <section
          aria-label={productStory.numbers.label}
          className="mt-14 border-t border-line pt-8 pb-section-tight sm:mt-16"
        >
          <p className="text-center font-mono text-micro text-muted uppercase">{story.origin}</p>
          {numbers?.length ? (
            <dl className="mt-8 grid gap-6 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-line">
              {numbers.map((item) => (
                // A dl group holds only its dt and dd. The icon sits in the dd, drawn into
                // the empty first column and centred on the seam between value and label.
                <div
                  key={item.label}
                  className="grid grid-cols-[2.75rem_auto] items-center gap-x-4 sm:justify-center sm:px-6"
                >
                  <dd className="relative col-start-2 row-start-1 font-display text-heading tabular-nums">
                    <span
                      aria-hidden="true"
                      className="absolute top-full -left-15 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-brand-soft text-brand"
                    >
                      <Icon name={item.icon} className="size-5" />
                    </span>
                    {item.value}
                  </dd>
                  <dt className="col-start-2 row-start-2 text-small text-pretty text-copy">
                    {item.label}
                    {item.selfReported ? (
                      <span className="ms-2 font-mono text-micro text-faint uppercase">
                        {productStory.numbers.selfReported}
                      </span>
                    ) : null}
                  </dt>
                </div>
              ))}
            </dl>
          ) : null}
        </section>
      </Container>
    </header>
  );
}

/** Home / Products / the product, with the matching BreadcrumbList for search engines. */
function Breadcrumb({ items }: { items: readonly Cta[] }) {
  const last = items.length - 1;
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: new URL(item.href, site.url).href,
    })),
  };

  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-2 font-mono text-micro text-muted uppercase">
        {items.map((item, index) => (
          <li key={item.href} className="flex min-w-0 items-center gap-x-2">
            {index > 0 ? (
              <span aria-hidden="true" className="opacity-50">
                /
              </span>
            ) : null}
            <SmartLink
              href={item.href}
              current={index === last}
              className={cx(
                "relative inline-flex min-h-hit min-w-0 items-center after:absolute after:inset-y-0 after:-inset-x-1.5 hover:text-ink",
                index === last && "text-ink",
              )}
            >
              <span className={index === last ? "line-clamp-1" : undefined}>{item.label}</span>
            </SmartLink>
          </li>
        ))}
      </ol>
      <JsonLd data={schema} />
    </nav>
  );
}
