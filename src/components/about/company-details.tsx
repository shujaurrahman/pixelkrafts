import { InlineLink } from "@/components/ui/inline-link";
import type { Detail } from "@/content/types";

type CompanyDetailsProps = { heading: string; items: readonly Detail[] };

/** Keeps any word with a digit on one line, so "UDYAM-UP-60-0038284" and "10:00–18:00" never split. */
function keepNumbersWhole(text: string) {
  return text.split(/(\S*\d\S*)/).map((part, index) =>
    index % 2 ? (
      <span key={index} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

/**
 * The company's registered record as a white spec card: legal name, the
 * company it is a vertical of, registration, office and hours, a mono label
 * beside each value. A value with an href is a link.
 */
export function CompanyDetails({ heading, items }: CompanyDetailsProps) {
  return (
    <div className="rounded-panel border border-line bg-paper p-5 sm:p-7">
      <h3 className="flex items-center gap-2.5 border-b border-divider pb-3.5 font-mono text-micro text-muted uppercase">
        <span aria-hidden="true" className="signal-dot" />
        {heading}
      </h3>
      <dl>
        {items.map((item) => (
          <div
            key={item.label}
            className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-x-4 border-t border-divider py-3.5 first:border-t-0 last:pb-0"
          >
            <dt className="pt-[0.3125rem] font-mono text-micro text-muted uppercase">
              {item.label}
            </dt>
            <dd className="text-small text-pretty tabular-nums">
              {item.href ? (
                <InlineLink href={item.href} className="-my-3">
                  {item.value}
                </InlineLink>
              ) : (
                keepNumbersWhole(item.value)
              )}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
