import { useCallback, useSyncExternalStore } from "react";

/** The media query for readers who ask for less motion. */
export const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

const onServer = () => false;

/**
 * Whether a media query matches, kept live as it changes. It is false on the
 * server and while hydrating, so markup that depends on it never mismatches.
 * Effects and handlers that need the answer once read window.matchMedia directly.
 */
export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", onChange);
      return () => list.removeEventListener("change", onChange);
    },
    [query],
  );
  const matches = useCallback(() => window.matchMedia(query).matches, [query]);
  return useSyncExternalStore(subscribe, matches, onServer);
}
