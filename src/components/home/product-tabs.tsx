"use client";

import { useCallback, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { cx } from "@/lib/cx";

type Tab = { id: string; name: string };

type ProductTabsProps = {
  label: string;
  tabs: readonly Tab[];
  /** One panel per tab, in the same order, rendered on the server. */
  panels: readonly ReactNode[];
};

const keys: Record<string, (index: number, last: number) => number> = {
  ArrowRight: (index, last) => (index === last ? 0 : index + 1),
  ArrowLeft: (index, last) => (index === 0 ? last : index - 1),
  Home: () => 0,
  End: (_, last) => last,
};

/**
 * Tabs in a grey pill, after Antino's, with a white marker that slides to the
 * chosen one; that product's panel shows below. Arrow keys move between tabs.
 * On narrow screens the row scrolls sideways and fades at its end.
 */
export function ProductTabs({ label, tabs, panels }: ProductTabsProps) {
  const [active, setActive] = useState(0);
  const [marker, setMarker] = useState<{ left: number; width: number } | null>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  const measure = useCallback(() => {
    const button = buttons.current[active];
    if (button) setMarker({ left: button.offsetLeft, width: button.offsetWidth });
  }, [active]);

  useLayoutEffect(() => {
    measure();
    const button = buttons.current[active];
    const list = button?.parentElement;
    if (!list) return;
    const sizer = new ResizeObserver(measure);
    sizer.observe(list);
    return () => sizer.disconnect();
  }, [active, measure]);

  function select(index: number) {
    setActive(index);
    buttons.current[index]?.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" });
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const move = keys[event.key];
    if (!move) return;
    event.preventDefault();
    const next = move(index, tabs.length - 1);
    select(next);
    buttons.current[next]?.focus();
  }

  return (
    <div className="flex flex-col gap-[clamp(1.5rem,2.6vw,2rem)]">
      <div
        role="tablist"
        aria-label={label}
        className={cx(
          "relative flex gap-1 self-stretch overflow-x-auto overscroll-x-contain rounded-card bg-panel-2 p-1 [scrollbar-width:none] sm:self-start",
          "max-sm:mask-r-from-85% max-sm:mask-r-to-100% max-sm:[&>button:last-of-type]:me-8",
        )}
      >
        {/* The white marker under the chosen tab. It slides, then holds. */}
        <span
          aria-hidden="true"
          className={cx(
            "absolute top-1 bottom-1 left-0 rounded-sm bg-paper shadow-[0_1px_2px_rgb(31_32_34/0.08)]",
            "transition-[translate,width] duration-(--duration-slow) ease-(--ease-out) motion-reduce:transition-none",
            marker ? "opacity-100" : "opacity-0",
          )}
          style={marker ? { translate: `${marker.left}px 0`, width: marker.width } : undefined}
        />
        {tabs.map((tab, index) => {
          const selected = index === active;
          return (
            <button
              key={tab.id}
              ref={(node) => {
                buttons.current[index] = node;
              }}
              type="button"
              role="tab"
              id={`product-tab-${tab.id}`}
              aria-selected={selected}
              aria-controls={`product-panel-${tab.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => select(index)}
              onKeyDown={(event) => onKeyDown(event, index)}
              className={cx(
                "relative min-h-11 flex-none cursor-pointer rounded-sm px-4 py-2.5 text-body font-medium whitespace-nowrap transition-colors duration-200 sm:px-5",
                "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(--tone-focus)",
                selected ? "text-ink" : "text-copy hover:text-ink",
                // Before the marker is measured, the chosen tab carries its own white.
                selected && !marker && "bg-paper",
              )}
            >
              {tab.name}
            </button>
          );
        })}
      </div>

      {panels.map((panel, index) => (
        <div
          key={tabs[index].id}
          role="tabpanel"
          id={`product-panel-${tabs[index].id}`}
          aria-labelledby={`product-tab-${tabs[index].id}`}
          hidden={index !== active}
          className="motion-safe:animate-[panel-in_600ms_var(--ease-out)]"
        >
          {panel}
        </div>
      ))}
    </div>
  );
}
