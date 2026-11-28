import { Icon } from "@/components/ui/icon";
import { SmartLink } from "@/components/ui/smart-link";
import { offeringHref, offeringLabels } from "@/content/offerings";
import type { Offering } from "@/content/types";
import { cx } from "@/lib/cx";

type OfferingCardProps = {
  offering: Pick<Offering, "kind" | "slug" | "name" | "icon" | "short">;
  /** A number shown in the corner, as in "01". */
  index?: number;
  /** Shows "Product" or "Service" above the name. */
  showKind?: boolean;
  as?: "h2" | "h3";
  className?: string;
};

/** A product or service as a white card; the whole card links to its page. */
export function OfferingCard({ offering, index, showKind = false, as: Heading = "h3", className }: OfferingCardProps) {
  return (
    <article
      className={cx(
        "group/card relative flex h-full flex-col rounded-card bg-paper p-6 ring-1 ring-line sm:p-7",
        "transition-[translate,box-shadow] duration-(--duration-base) ease-out motion-reduce:transition-none",
        "hover:-translate-y-0.5 hover:shadow-card hover:ring-line-strong",
        "has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-(--tone-focus)",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <span className="grid size-12 place-items-center rounded-sm bg-panel-2 text-brand transition-colors duration-(--duration-base) group-hover/card:bg-brand group-hover/card:text-paper">
          <Icon name={offering.icon} className="size-6" />
        </span>
        {index !== undefined ? (
          <span className="font-mono text-micro text-faint tabular-nums">{String(index + 1).padStart(2, "0")}</span>
        ) : null}
      </div>
      {showKind ? (
        <p className="mt-6 font-mono text-micro text-slate uppercase">{offeringLabels[offering.kind]}</p>
      ) : null}
      <Heading className={cx("font-display text-title text-balance", showKind ? "mt-2" : "mt-6")}>
        <SmartLink href={offeringHref(offering)} className="after:absolute after:inset-0 focus-visible:outline-none">
          {offering.name}
        </SmartLink>
      </Heading>
      <p className="mt-2 text-small text-pretty text-copy">{offering.short}</p>
      <span aria-hidden="true" className="mt-auto inline-flex items-center gap-1.5 pt-6 text-small font-medium text-ink group-hover/card:text-brand">
        {offeringLabels.learnMore}
        <span className="transition-transform duration-(--duration-base) ease-out group-hover/card:translate-x-1 motion-reduce:transition-none">→</span>
      </span>
    </article>
  );
}
