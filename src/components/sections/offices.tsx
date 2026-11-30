import { Reveal } from "@/components/motion/reveal";
import { Icon } from "@/components/ui/icon";
import { SmartLink } from "@/components/ui/smart-link";
import { labels } from "@/content/global";
import type { Office } from "@/content/site";
import { cx } from "@/lib/cx";

type OfficesProps = {
  heading: string;
  lede?: string;
  items: readonly Office[];
  /** The heading's level, so it fits the page's outline. */
  as?: "h2" | "h3";
  className?: string;
};

/**
 * Our offices as address cards, head office first: the city large, the street
 * address under it, and a link that opens the address in Google Maps.
 */
export function Offices({ heading, lede, items, as: Heading = "h2", className }: OfficesProps) {
  return (
    <div className={className}>
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
        <Heading className="text-title">{heading}</Heading>
        {lede ? <p className="text-small text-pretty text-slate">{lede}</p> : null}
      </div>
      <Reveal as="ul" stagger={100} className="mt-6 grid gap-4 md:grid-cols-3">
        {items.map((office, index) => {
          const head = index === 0;
          return (
            <li
              key={office.city}
              className={cx(
                "lift relative flex flex-col overflow-hidden rounded-panel border p-5 sm:p-6",
                head ? "border-ink bg-ink text-paper" : "border-line bg-paper",
              )}
            >
              {head ? (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full bg-brand-vivid/35 blur-3xl"
                />
              ) : null}
              <p
                className={cx(
                  "relative flex items-center justify-between gap-3 font-mono text-micro uppercase",
                  head ? "text-brand-bright" : "text-slate",
                )}
              >
                <span className="flex items-center gap-2">
                  <span aria-hidden="true" className="signal-dot" />
                  {office.kind}
                </span>
                <span className={head ? "text-on-ink-muted" : undefined}>{office.country}</span>
              </p>
              <p className="relative mt-5 font-display text-[1.75rem] sm:mt-8 leading-none tracking-tight">{office.city}</p>
              <address className={cx("relative mt-3 flex-1 text-small not-italic sm:mt-4", head ? "text-on-ink-muted" : "text-copy")}>
                {office.lines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
              <SmartLink
                href={office.map}
                className={cx(
                  "group/map relative mt-3 inline-flex sm:mt-6 min-h-hit items-center gap-2 self-start text-small font-medium",
                  head ? "text-paper hover:text-brand-bright" : "text-brand hover:underline",
                )}
              >
                <Icon name="pin" className={head ? "text-brand-bright" : undefined} />
                {labels.openInMaps}
                <span className="sr-only">: {office.city}</span>
                <span aria-hidden="true" className="transition-transform group-hover/map:translate-x-0.5 group-hover/map:-translate-y-0.5">
                  ↗
                </span>
              </SmartLink>
            </li>
          );
        })}
      </Reveal>
    </div>
  );
}
