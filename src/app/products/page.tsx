import { AiEngineMark, aiEngines } from "@/components/brand/ai-engines";
import { PlayGate } from "@/components/motion/play-gate";
import { Reveal } from "@/components/motion/reveal";
import { OfferingScreen } from "@/components/offering/screens";
import { BlockArt } from "@/components/product/block-art";
import { Rail } from "@/components/product/rail";
import { railItem, railList } from "@/components/product/rail-classes";
import { NextSteps } from "@/components/sections/next-steps";
import { PageHero } from "@/components/sections/page-hero";
import { ArrowSwap, ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { SmartLink } from "@/components/ui/smart-link";
import { TextLink } from "@/components/ui/text-link";
import { nextSteps } from "@/content/global";
import { offeringHref } from "@/content/offerings";
import { products, productsHub } from "@/content/products";
import { cx } from "@/lib/cx";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ ...productsHub.meta, path: "/products" });

/**
 * The product family, after the OS overview on Antino's: the newest product
 * large, with its screen at work, then the rest as cards, each over a small
 * moving picture of what it does. Then product or service, and next steps.
 */
export default function ProductsPage() {
  const { hero, list, compare } = productsHub;
  const [featured, ...rest] = products;
  const engines = featured.detail.flow.engines ?? [];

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

          <Reveal
            as="article"
            id={featured.slug}
            aria-labelledby={`${featured.slug}-name`}
            className="scroll-mt-[calc(var(--header-h)+1.5rem)] overflow-hidden rounded-panel bg-panel-2 bg-[radial-gradient(55%_90%_at_100%_0%,rgb(123_47_247/0.28),transparent_70%),radial-gradient(50%_80%_at_70%_110%,rgb(167_139_250/0.38),transparent_70%),radial-gradient(40%_60%_at_0%_100%,rgb(196_165_255/0.2),transparent_70%)] ring-1 ring-line"
          >
            <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-8 p-[clamp(1.5rem,3.6vw,3.5rem)] sm:gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
              <div className="flex flex-col items-start">
                <span className="inline-flex items-center gap-2 rounded-pill bg-ink px-3 py-1 font-mono text-micro text-paper uppercase">
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-brand-bright animate-pulse-dot" />
                  {list.featured}
                </span>
                <div className="mt-6 flex items-center gap-3">
                  <span className="grid size-12 flex-none place-items-center rounded-card bg-brand text-paper">
                    <Icon name={featured.icon} className="size-6" />
                  </span>
                  <h3 id={`${featured.slug}-name`} className="font-display text-heading">
                    {featured.name}
                    <span className="mt-1 block font-mono text-micro font-normal text-slate uppercase">{featured.descriptor}</span>
                  </h3>
                </div>
                <p className="mt-6 font-display text-title text-balance">
                  {featured.hero.heading} <span className="text-brand-vivid">{featured.hero.accent}</span>
                </p>
                <p className="mt-4 text-pretty text-copy">{featured.short}</p>

                <p className="mt-6 font-mono text-micro text-slate uppercase">{list.asks}</p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {engines.map((id) => {
                    const name = aiEngines.find((engine) => engine.id === id)?.name ?? id;
                    return (
                      <li
                        key={id}
                        className="inline-flex items-center gap-1.5 rounded-pill border border-line bg-paper px-2.5 py-1 text-caption text-ink"
                      >
                        <AiEngineMark id={id} className="size-3.5" />
                        {name}
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                  <ButtonLink href={offeringHref(featured)} variant="dark">
                    {`${list.see} ${featured.name}`}
                  </ButtonLink>
                  <TextLink href={list.service.href}>{list.service.label}</TextLink>
                </div>
              </div>
              <div className="[&_figure>div:first-child]:shadow-[0_30px_60px_-30px_rgb(31_32_34/0.4),0_8px_20px_-12px_rgb(31_32_34/0.18)]">
                <OfferingScreen screen={featured.screen} />
              </div>
            </div>
          </Reveal>

          {/* On a phone the other products run in a row that scrolls, so the
              list is one card tall; the chips above still jump to each. */}
          <PlayGate threshold={0.1} className="mt-6">
            <Rail label={list.heading}>
              <ul className={cx("grid gap-4 sm:grid-cols-2 lg:grid-cols-3", railList)}>
                {rest.map((product, index) => {
                  const visual = product.story.blocks.visuals[0];
                  return (
                    <Reveal as="li" key={product.slug} id={product.slug} delay={(index % 3) * 80} className={cx("scroll-mt-[calc(var(--header-h)+1.5rem)]", railItem)}>
                      <SmartLink
                        href={offeringHref(product)}
                        className="group group/link flex h-full flex-col overflow-hidden rounded-panel border border-line bg-paper transition-[border-color,translate,box-shadow] duration-(--duration-base) hover:-translate-y-1 hover:border-brand/40 hover:shadow-card focus-visible:border-brand motion-reduce:transition-none"
                      >
                        <BlockArt visual={visual} />
                        <span className="flex flex-1 flex-col p-5 sm:p-6">
                          <span className="flex items-center gap-3">
                            <span className="grid size-10 flex-none place-items-center rounded-card bg-brand-soft text-brand transition-colors duration-(--duration-base) group-hover:bg-brand group-hover:text-paper">
                              <Icon name={product.icon} className="size-5" />
                            </span>
                            <span className="min-w-0">
                              <span className="block font-display text-title">{product.name}</span>
                              <span className="block font-mono text-micro text-slate uppercase">{product.descriptor}</span>
                            </span>
                          </span>
                          <span className="mt-4 block flex-1 text-small text-pretty text-copy">{product.short}</span>
                          <span className="mt-5 flex flex-wrap gap-1.5">
                            {product.ships.items.slice(0, 3).map((item) => (
                              <span key={item.title} className="rounded-pill bg-panel px-2.5 py-1 text-micro text-ink">
                                {item.title}
                              </span>
                            ))}
                          </span>
                          <span className="mt-6 inline-flex items-center gap-1.5 text-small font-medium text-ink group-hover:text-brand">
                            {`${list.see} ${product.name}`}
                            <ArrowSwap external={false} group="link" />
                          </span>
                        </span>
                      </SmartLink>
                    </Reveal>
                  );
                })}
              </ul>
            </Rail>
          </PlayGate>
        </Container>
      </Section>

      <Section id="compare" aria-labelledby="compare-heading">
        <Container>
          <SectionHeader id="compare-heading" eyebrow={compare.eyebrow} title={compare.heading} align="center" />
          <Reveal as="ul" stagger={120} className="mx-auto grid max-w-[64rem] gap-4 sm:gap-5 md:grid-cols-2">
            {compare.items.map((item, index) => (
              <li
                key={item.title}
                className={index === 0 ? "tone-ink flex flex-col rounded-panel p-6 sm:p-9" : "tone-paper flex flex-col rounded-panel p-6 ring-1 ring-line sm:p-9"}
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
