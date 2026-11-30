import type { Section as SectionData } from "@/content/types";
import type { PointCard } from "@/content/white-label";

/**
 * Who does what, under the white-label hero: one white card with the agency's
 * side and ours as numbered lists, side by side from 600px, and the one-line
 * summary along the bottom.
 */
export function WhoDoesWhat({ heading, lede, items }: SectionData<PointCard>) {
  return (
    <div className="mx-auto max-w-4xl overflow-hidden rounded-panel border border-line bg-paper text-left shadow-card">
      <div className="flex h-12 items-center gap-2.5 border-b border-divider bg-tint px-5 sm:px-7">
        <span aria-hidden="true" className="signal-dot" />
        <h2 className="font-mono text-micro text-muted uppercase">{heading}</h2>
      </div>
      <div className="grid gap-6 px-5 pt-5 pb-6 sm:grid-cols-2 sm:gap-10 sm:px-7 sm:pt-6 sm:pb-7">
        {items.map((side) => (
          <div key={side.title}>
            <h3 className="pb-3 text-title">{side.title}</h3>
            <ol>
              {side.points.map((point, index) => (
                <li key={point} className="flex items-baseline gap-3 border-t border-divider py-2.5 text-small text-copy sm:py-3">
                  <span aria-hidden="true" className="font-mono text-micro text-accent tabular-nums">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {point}
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
      {lede ? (
        <p className="border-t border-divider bg-tint px-5 py-4 text-small font-medium sm:px-7">{lede}</p>
      ) : null}
    </div>
  );
}
