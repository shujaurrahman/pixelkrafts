import { JsonLd } from "@/components/ui/json-ld";
import { SmartLink } from "@/components/ui/smart-link";
import type { Cta } from "@/content/types";
import { cx } from "@/lib/cx";
import { site } from "@/lib/site";

/** The way back up from an inner page, with its structured data. The last item is this page. */
export function Breadcrumb({ items, className }: { items: readonly Cta[]; className?: string }) {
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
      <ol className="flex flex-wrap items-center gap-x-2 text-small text-muted">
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
