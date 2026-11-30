import { SmartLink } from "@/components/ui/smart-link";
import type { Place } from "@/content/about";
import { cx } from "@/lib/cx";

type LocationsProps = { items: readonly Place[]; className?: string };

/** Where the work happens: one linked row per place, leading to the work done there. */
export function Locations({ items, className }: LocationsProps) {
  return (
    <ul className={cx("border-b border-divider", className)}>
      {items.map((item) => (
        <li key={item.place} className="border-t border-divider">
          <SmartLink
            href={item.href}
            className="group grid min-h-hit grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-1 py-4 sm:py-5"
          >
            <span className="text-title transition-colors duration-(--duration-fast) ease-out group-hover:text-accent">
              {item.place}
            </span>
            <span className="col-start-1 text-body text-pretty text-copy">{item.detail}</span>
            <svg
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              focusable="false"
              className="col-start-2 row-span-2 row-start-1 size-5 text-accent transition-transform duration-(--duration-base) ease-out group-hover:translate-x-[3px] motion-reduce:transition-none"
            >
              <path d="M4 10h12M11.5 5.5 16 10l-4.5 4.5" />
            </svg>
          </SmartLink>
        </li>
      ))}
    </ul>
  );
}
