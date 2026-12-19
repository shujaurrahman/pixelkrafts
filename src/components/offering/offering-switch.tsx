"use client";

import { useId, useState, type ReactNode } from "react";
import { Icon } from "@/components/ui/icon";
import { cx } from "@/lib/cx";

type OfferingSwitchProps = {
  items: readonly {
    id: string;
    name: string;
    /** Its screen, its line and its link, rendered on the server. */
    panel: ReactNode;
  }[];
};

/**
 * A list of names where the chosen one shows its screen: beside the list on wide
 * screens, and under its own name on smaller ones.
 */
export function OfferingSwitch({ items }: OfferingSwitchProps) {
  const [open, setOpen] = useState(0);
  const id = useId();

  return (
    <ul className="relative flex flex-col lg:min-h-[39rem]">
      {items.map((item, index) => {
        const chosen = index === open;
        return (
          <li key={item.id} className="flex flex-col border-t border-divider last:border-b lg:w-[36%] lg:flex-1">
            <h3 className="flex flex-1">
              <button
                type="button"
                aria-expanded={chosen}
                aria-controls={`${id}-${item.id}`}
                onClick={() => setOpen(index)}
                className={cx(
                  "flex min-h-16 flex-1 cursor-pointer items-center justify-between gap-4 py-4 text-left text-title transition-colors duration-(--duration-base) lg:text-heading",
                  chosen ? "text-ink" : "text-muted hover:text-ink",
                )}
              >
                {item.name}
                <Icon
                  name="arrow"
                  className={cx(
                    "size-5 text-brand transition-[opacity,translate] duration-(--duration-base) max-lg:rotate-90",
                    chosen ? "opacity-100" : "opacity-0 lg:-translate-x-2",
                  )}
                />
              </button>
            </h3>
            <div
              id={`${id}-${item.id}`}
              hidden={!chosen}
              className="pb-6 motion-safe:animate-[panel-in_600ms_var(--ease-out)] lg:absolute lg:inset-y-0 lg:right-0 lg:w-[59%] lg:pb-0"
            >
              {item.panel}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
