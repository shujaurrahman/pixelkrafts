import type { ReactNode } from "react";
import { DotField } from "@/components/motion/dot-field";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { JsonLd } from "@/components/ui/json-ld";
import { MetricValue } from "@/components/ui/metric-value";
import { SmartLink } from "@/components/ui/smart-link";
import type { Cta, Hero, KeyFact } from "@/content/types";
import { cx } from "@/lib/cx";
import { site } from "@/lib/site";

type PageHeroProps = Hero & {
  /** An object beside the copy, such as a panel. Without one the hero is centred. */
  aside?: ReactNode;
  /** Full-width media under the hero, such as a product screen or a photo. */
  media?: ReactNode;
  /** A line under the actions, such as a jump link or another way to get in touch. */
  children?: ReactNode;
};

/**
 * The opening of every inner page: breadcrumb, eyebrow, a heading with an
 * optional violet second line, the lede and actions, over a dot field that
 * ripples under the pointer.
 * Centred by default; an aside moves the copy to the left.
 */
export function PageHero({
  breadcrumb,
  eyebrow,
  eyebrowDetail,
  heading,
  accent,
  headingParts,
  lede,
  keyFacts,
  cta,
  secondaryCta,
  aside,
  media,
  children,
}: PageHeroProps) {
  const centred = !aside;
  // Most pages' eyebrow repeats the current crumb ("About" under "Home / About"); show it once.
  const showEyebrow = eyebrow !== breadcrumb?.at(-1)?.label || Boolean(eyebrowDetail);

  const title = headingParts?.length ? (
    headingParts.map((part, index) => (
      <span key={part.text} className={part.tone === "accent" ? "text-brand-vivid" : undefined}>
        {index > 0 ? " " : null}
        {part.text}
      </span>
    ))
  ) : (
    <>
      {heading}
      {accent ? (
        <>
          {" "}
          <span className="block text-brand-vivid">{accent}</span>
        </>
      ) : null}
    </>
  );

  const copy = (
    <div className={cx(centred ? "mx-auto max-w-[56rem] text-center" : "max-w-copy")}>
      {showEyebrow ? (
        <Eyebrow detail={eyebrowDetail} className={cx("mb-4 sm:mb-6", centred && "justify-center")}>
          {eyebrow}
        </Eyebrow>
      ) : null}
      <h1 className="text-page text-balance">{title}</h1>
      {lede ? (
        <p className={cx("mt-4 max-w-[40em] text-lede sm:mt-6 text-pretty text-copy", centred && "mx-auto")}>{lede}</p>
      ) : null}
      {cta || secondaryCta ? (
        <div className={cx("mt-7 flex flex-wrap gap-3 sm:mt-9", centred && "justify-center")}>
          {cta ? <ButtonLink href={cta.href}>{cta.label}</ButtonLink> : null}
          {secondaryCta ? (
            <ButtonLink href={secondaryCta.href} variant="dark">
              {secondaryCta.label}
            </ButtonLink>
          ) : null}
        </div>
      ) : null}
      {children ? <div className={cx("mt-5 sm:mt-6", centred && "flex justify-center")}>{children}</div> : null}
    </div>
  );

  return (
    <header className="relative isolate overflow-x-clip pt-8 pb-section-tight sm:pt-10">
      <DotField mask="page" className="absolute inset-x-0 top-0 -z-10 h-[min(100%,40rem)]" />
      <Container>
        {breadcrumb?.length ? (
          <Breadcrumb items={breadcrumb} className={cx("mb-6 sm:mb-16", centred && "flex justify-center")} />
        ) : null}
        {aside ? (
          <div className="grid gap-10 sm:gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center lg:gap-16">
            {copy}
            <div>{aside}</div>
          </div>
        ) : (
          copy
        )}
        {keyFacts?.length ? <KeyFacts facts={keyFacts} /> : null}
        {media ? <div className="mt-10 sm:mt-16">{media}</div> : null}
      </Container>
    </header>
  );
}

/** Key facts as a row of figures, each under a hairline, as on the home page. */
function KeyFacts({ facts }: { facts: readonly KeyFact[] }) {
  return (
    <dl
      className={cx(
        "mt-10 grid gap-x-6 gap-y-6 sm:mt-16 sm:gap-y-8",
        facts.length === 4 ? "grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-3",
      )}
    >
      {facts.map((fact) => (
        <div key={fact.label} className="flex flex-col border-t border-divider pt-5">
          <dt className="order-1 mt-2 text-small text-copy">{fact.label}</dt>
          <dd className="font-display text-heading tabular-nums">
            {fact.prefix ? <span className="text-small text-muted">{fact.prefix} </span> : null}
            <MetricValue value={fact.value} />
            {fact.unit ? <span className="text-lede"> {fact.unit}</span> : null}
          </dd>
          {fact.meaning ? <dd className="order-2 mt-1 text-caption text-muted">{fact.meaning}</dd> : null}
        </div>
      ))}
    </dl>
  );
}

function Breadcrumb({ items, className }: { items: readonly Cta[]; className: string }) {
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
    <nav aria-label="Breadcrumb" className={className}>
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
