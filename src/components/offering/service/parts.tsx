import { Reveal } from "@/components/motion/reveal";
import { Icon } from "@/components/ui/icon";
import { JsonLd } from "@/components/ui/json-ld";
import { SmartLink } from "@/components/ui/smart-link";
import { snapCardSm, snapRowSm } from "@/components/ui/snap-row";
import { organizationRef } from "@/content/global";
import { offeringHref, offeringLabels } from "@/content/offerings";
import type { Service } from "@/content/services";
import type { Cta } from "@/content/types";
import { cx } from "@/lib/cx";
import { site } from "@/lib/site";

/** The breadcrumb used where a page builds its own hero, with its BreadcrumbList data. */
export function Crumbs({ items, className }: { items: readonly Cta[]; className?: string }) {
  const lastIndex = items.length - 1;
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
              current={index === lastIndex}
              className={cx(
                "relative inline-flex min-h-hit min-w-0 items-center after:absolute after:inset-y-0 after:-inset-x-1.5 hover:text-ink",
                index === lastIndex && "text-ink",
              )}
            >
              <span className={index === lastIndex ? "line-clamp-1" : undefined}>{item.label}</span>
            </SmartLink>
          </li>
        ))}
      </ol>
      <JsonLd data={schema} />
    </nav>
  );
}

/**
 * Each problem as a card: its icon, the pain in the customer's words, then what we do about it.
 * On a phone the cards scroll sideways in a row; the list takes focus so keys can scroll it.
 */
export function ProblemCards({ items, labelledBy }: { items: Service["problem"]["items"]; labelledBy?: string }) {
  return (
    <Reveal as="ol" stagger={90} rail="sm" className={cx("grid gap-4 md:grid-cols-3", snapRowSm)} aria-labelledby={labelledBy}>
      {items.map((item, index) => (
        <li key={item.title} className={cx("flex flex-col overflow-hidden rounded-card bg-paper ring-1 ring-line", snapCardSm)}>
          <div className="flex-1 p-5 sm:p-7">
            <div className="flex items-center justify-between">
              <span className="grid size-11 place-items-center rounded-sm bg-panel-2 text-graphite">
                <Icon name={item.icon} className="size-5" />
              </span>
              <span aria-hidden="true" className="font-mono text-micro text-faint tabular-nums">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>
            <h3 className="mt-4 font-display text-title text-balance sm:mt-6">{item.title}</h3>
            <p className="mt-2 text-small text-pretty text-copy">{item.body}</p>
          </div>
          <p className="flex items-start gap-3 border-t border-line bg-brand-soft/60 px-5 py-3.5 text-small font-medium text-pretty sm:px-7 sm:py-4">
            <Icon name="arrow" className="mt-0.5 size-4 flex-none text-brand" />
            {item.fix}
          </p>
        </li>
      ))}
    </Reveal>
  );
}

/** Schema.org data for one service page. */
export function ServiceSchema({ service }: { service: Service }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.meta.description,
    serviceType: offeringLabels.service,
    url: new URL(offeringHref(service), site.url).href,
    provider: organizationRef,
    areaServed: ["IN", "AE", "CA", "US"],
  };
  return <JsonLd data={schema} />;
}
