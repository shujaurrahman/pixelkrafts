"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { Reveal } from "@/components/motion/reveal";
import { snapCardSm, snapRowSm } from "@/components/ui/snap-row";
import type { ServiceSlug } from "@/content/types";
import type { WorkPage } from "@/content/work/work-page";
import { cx } from "@/lib/cx";
import styles from "./case-explorer.module.css";

type Filter = ServiceSlug | "all";

type ExplorerItem = {
  slug: string;
  filters: readonly ServiceSlug[];
  /** The card, rendered on the server. */
  card: ReactNode;
};

type CaseExplorerProps = {
  filters: WorkPage["explorer"]["filters"];
  items: readonly ExplorerItem[];
  /** A last tile after the cards, shown under every filter that lists any. */
  closer?: ReactNode;
};

// The filter lives in the address (?service=mobile-apps), so a filtered view can be shared.
// The server renders every card and the address is read only in the browser, so without
// JavaScript the page lists all the work.
const listeners = new Set<() => void>();

function notify() {
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("popstate", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("popstate", listener);
  };
}

/** Links within the site change the address without a popstate event; this hears them. */
function AddressWatcher() {
  const params = useSearchParams();
  useEffect(() => {
    notify();
  }, [params]);
  return null;
}

function shows(item: ExplorerItem, filter: Filter) {
  return filter === "all" || item.filters.includes(filter);
}

/**
 * Service filters over the case grid. One filter at a time; "All work" clears it.
 * A service with no case under it has no filter, and an address naming one shows all the work.
 */
export function CaseExplorer({ filters, items, closer }: CaseExplorerProps) {
  const { ariaLabel, allLabel, options, param, resultTemplate, emptyHeading, clearLabel } = filters;
  const requested = useSyncExternalStore(
    subscribe,
    () => new URLSearchParams(window.location.search).get(param),
    () => null,
  );
  const count = (filter: Filter) => items.filter((item) => shows(item, filter)).length;
  const available = options.filter((option) => count(option.value) > 0);
  const active: Filter = available.find((option) => option.value === requested)?.value ?? "all";

  // The filter shown before this one, so only the cards it brings back fade in.
  const [shown, setShown] = useState<{ active: Filter; previous: Filter | null }>({ active, previous: null });
  if (shown.active !== active) setShown({ active, previous: shown.active });
  const { previous } = shown;

  const allButton = useRef<HTMLButtonElement>(null);
  const chips = [{ label: allLabel, value: "all" as const }, ...available];
  const visible = count(active);

  function choose(filter: Filter) {
    const url = new URL(window.location.href);
    if (filter === "all") url.searchParams.delete(param);
    else url.searchParams.set(param, filter);
    window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
    notify();
  }

  return (
    <div>
      <Suspense fallback={null}>
        <AddressWatcher />
      </Suspense>

      <div className={cx("mb-6 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 sm:mb-10 sm:gap-y-4", styles.filters)}>
        {/* On a phone the chips sit in one row that scrolls sideways, rather than wrapping to three. */}
        <div
          role="group"
          aria-label={ariaLabel}
          className="flex flex-wrap gap-2 max-sm:-mx-gutter max-sm:flex-nowrap max-sm:overflow-x-auto max-sm:px-gutter max-sm:py-1 max-sm:[scrollbar-width:none] max-sm:[&::-webkit-scrollbar]:hidden"
        >
          {chips.map((chip) => (
            <button
              key={chip.value}
              ref={chip.value === "all" ? allButton : undefined}
              type="button"
              aria-pressed={chip.value === active}
              onClick={() => choose(chip.value)}
              className="group inline-flex min-h-hit flex-none items-center gap-2.5 rounded-pill border border-divider bg-paper px-4 text-small font-medium transition-[color,background-color,border-color,scale] duration-(--duration-fast) ease-out hover:not-aria-pressed:border-brand/50 hover:not-aria-pressed:text-brand active:scale-[0.97] aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-paper motion-reduce:active:scale-100"
            >
              {chip.label}
              <span aria-hidden="true" className="font-mono text-micro text-muted tabular-nums group-aria-pressed:text-on-ink-muted">
                {count(chip.value)}
              </span>
            </button>
          ))}
        </div>
        <p aria-live="polite" aria-atomic="true" className="font-mono text-micro text-muted uppercase tabular-nums">
          {resultTemplate.replace("{count}", String(visible))}
        </p>
      </div>

      {/* Twenty-odd cases stacked would run a phone for fourteen screens, so there they scroll
          sideways in a row; from 600px they sit in the grid. */}
      <Reveal as="ul" stagger={90} className={cx("grid gap-6 md:grid-cols-2 lg:grid-cols-3", snapRowSm)}>
        {items.map((item) => {
          const on = shows(item, active);
          const entering = on && previous !== null && !shows(item, previous);
          return (
            <li key={item.slug} hidden={!on} className={cx(snapCardSm, entering && styles.enter)}>
              {item.card}
            </li>
          );
        })}
        {closer && visible > 0 ? <li className={snapCardSm}>{closer}</li> : null}
      </Reveal>

      {visible === 0 ? (
        <div className="rounded-panel border border-divider p-card">
          <h3 className="text-title">{emptyHeading}</h3>
          <button
            type="button"
            onClick={() => {
              choose("all");
              allButton.current?.focus();
            }}
            className="mt-2 inline-flex min-h-hit items-center font-medium underline decoration-line-strong underline-offset-4 transition-colors duration-(--duration-fast) ease-out hover:text-accent hover:decoration-current"
          >
            {clearLabel}
          </button>
        </div>
      ) : null}
    </div>
  );
}
