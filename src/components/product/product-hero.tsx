import type { CSSProperties } from "react";
import { AiEngineMark, aiEngines } from "@/components/brand/ai-engines";
import { PlayGate } from "@/components/motion/play-gate";
import { AppWindow } from "@/components/ui/app-window";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { JsonLd } from "@/components/ui/json-ld";
import { SmartLink } from "@/components/ui/smart-link";
import type { ProductPage } from "@/content/products/detail-types";
import { productStory } from "@/content/products/story-shared";
import type { Cta } from "@/content/types";
import { cx } from "@/lib/cx";
import { site } from "@/lib/site";
import styles from "./hero.module.css";
import { ToneText } from "./tone-heading";
import view from "./view.module.css";
import { Workspace } from "./workspace";

type ProductHeroProps = { product: ProductPage; crumbs: readonly Cta[] };

/**
 * The opening, after the product heroes on Antino's OS pages and Cintra's
 * hero: the name and what it is, the promise, the two calls, then the
 * product's own screen in a window, moving. Below, who it was first built
 * for and its numbers.
 */
export function ProductHero({ product, crumbs }: ProductHeroProps) {
  const { story, hero, numbers } = product;
  const engines = product.detail.flow.engines;
  const accent = story.hero.heading.filter((run) => run.tone === "accent");
  const lead = story.hero.heading.filter((run) => run.tone !== "accent");

  return (
    <header className="relative isolate overflow-x-clip pt-8 sm:pt-10">
      <div
        aria-hidden="true"
        className="dot-grid absolute inset-x-0 top-0 -z-10 h-[46rem] mask-b-from-40% mask-b-to-100%"
      />
      <div
        aria-hidden="true"
        className="absolute top-40 left-1/2 -z-10 h-[30rem] w-[min(70rem,100%)] -translate-x-1/2 rounded-full bg-brand/10 blur-3xl"
      />
      <Container>
        <Breadcrumb items={crumbs} />

        <div className="mt-6 grid gap-y-6 sm:mt-14 sm:gap-y-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-x-14">
          <div>
            <p className="mb-5 inline-flex max-w-full sm:mb-6 items-center gap-2.5 rounded-pill border border-line bg-paper py-1 ps-1 pe-3.5 text-caption shadow-card">
              <span className="grid size-7 flex-none place-items-center rounded-full bg-brand text-paper">
                <Icon name={product.icon} className="size-4" />
              </span>
              <span className="font-semibold text-ink">{product.name}</span>
              <span aria-hidden="true" className="text-faint">
                ·
              </span>
              <span className="truncate text-slate">{product.descriptor}</span>
            </p>
            {/* A little smaller on a phone, so the headline takes fewer lines and the demo shows sooner. */}
            <h1 className="text-page leading-[1.04] text-balance max-sm:text-[2rem]">
              <ToneText runs={lead} />
              {accent.length ? (
                <span className="block">
                  {" "}
                  <ToneText runs={accent} />
                </span>
              ) : null}
            </h1>
          </div>

          <div className="lg:pb-2">
            <p className="text-lede text-pretty text-copy">{hero.lede}</p>
            <div className="mt-6 flex flex-wrap gap-3 sm:mt-8">
              <ButtonLink href={productStory.cta.href}>{productStory.cta.label}</ButtonLink>
              <ButtonLink href={productStory.secondaryCta.href} variant="dark">
                {productStory.secondaryCta.label}
              </ButtonLink>
            </div>
          </div>
        </div>

        <PlayGate threshold={0.2} className="mt-8 sm:mt-16">
          {engines?.length ? (
            <div className="mb-6 flex flex-wrap items-center justify-center gap-2">
              <span className="me-1 w-full text-center font-mono text-micro text-muted uppercase sm:w-auto">
                {productStory.connect.asks}
              </span>
              <ul className="flex flex-wrap justify-center gap-2">
                {engines.map((id, index) => {
                  const name = aiEngines.find((engine) => engine.id === id)?.name ?? id;
                  return (
                    <li
                      key={id}
                      className={cx(
                        styles.engine,
                        "inline-flex items-center gap-2 rounded-pill border border-line bg-paper px-3 py-1.5 text-caption text-ink",
                      )}
                      style={{ "--i": index } as CSSProperties}
                    >
                      <AiEngineMark id={id} className="size-4" />
                      {name}
                    </li>
                  );
                })}
              </ul>
            </div>
          ) : null}
          <div className={cx(view.screen, styles.rise)}>
            <AppWindow title={story.workspace.title} caption={false}>
              <Workspace name={product.name} icon={product.icon} workspace={story.workspace} />
            </AppWindow>
          </div>
          <p className="mt-3 text-center font-mono text-micro text-muted uppercase">{productStory.watch.note}</p>
        </PlayGate>

        <section
          aria-label={productStory.numbers.label}
          className="mt-10 border-t border-line pt-8 pb-section-tight sm:mt-16"
        >
          <p className="text-center font-mono text-micro text-muted uppercase">{story.origin}</p>
          {numbers?.length ? (
            <dl className="mt-6 grid gap-5 sm:mt-8 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-line">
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
