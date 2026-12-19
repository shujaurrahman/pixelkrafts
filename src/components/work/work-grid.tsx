"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useSyncExternalStore, type ReactNode } from "react";
import type { WorkKind } from "@/content/work";
import { cx } from "@/lib/cx";

type WorkGridProps = {
  label: string;
  all: string;
  kinds: readonly { key: WorkKind; label: string }[];
  /** Each tile is rendered on the server. A wide one takes the full row. */
  items: readonly { slug: string; kinds: readonly WorkKind[]; wide: boolean; tile: ReactNode }[];
};

// The filter lives in the address (?kind=stores), so a filtered view can be shared. The
// server renders every tile and only the browser reads the address, so without JavaScript
// the page lists all the work.
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((listener) => listener());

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
  useEffect(notify, [params]);
  return null;
}

function choose(kind: WorkKind | undefined) {
  const url = new URL(window.location.href);
  if (kind) url.searchParams.set("kind", kind);
  else url.searchParams.delete("kind");
  window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
  notify();
}

/** Every project on its stage, two to a row, with a filter by what was built. */
export function WorkGrid({ label, all, kinds, items }: WorkGridProps) {
  const requested = useSyncExternalStore(
    subscribe,
    () => new URLSearchParams(window.location.search).get("kind"),
    () => null,
  );
  const active = kinds.find(({ key }) => key === requested)?.key;

  return (
    <>
      <Suspense fallback={null}>
        <AddressWatcher />
      </Suspense>
      {/* On a phone the filters sit in one row that scrolls sideways. */}
      <div
        role="group"
        aria-label={label}
        className="mb-8 flex gap-2 max-sm:-mx-gutter max-sm:overflow-x-auto max-sm:px-gutter max-sm:py-1 max-sm:[scrollbar-width:none] sm:mb-12 sm:flex-wrap sm:justify-center max-sm:[&::-webkit-scrollbar]:hidden"
      >
        {[{ key: undefined, label: all }, ...kinds].map((kind) => (
          <button
            key={kind.label}
            type="button"
            aria-pressed={kind.key === active}
            onClick={() => choose(kind.key)}
            className="inline-flex min-h-hit flex-none items-center rounded-pill bg-wash px-5 text-small font-medium transition-[color,background-color] duration-(--duration-fast) ease-out hover:text-accent aria-pressed:bg-ink aria-pressed:text-paper"
          >
            {kind.label}
          </button>
        ))}
      </div>
      <ul className="grid grid-flow-row-dense grid-cols-1 gap-x-6 gap-y-10 sm:gap-y-14 md:grid-cols-2 lg:gap-x-8 lg:gap-y-20">
        {items.map((item) => (
          <li key={item.slug} hidden={active && !item.kinds.includes(active)} className={cx(item.wide && "md:col-span-2")}>
            {item.tile}
          </li>
        ))}
      </ul>
    </>
  );
}
