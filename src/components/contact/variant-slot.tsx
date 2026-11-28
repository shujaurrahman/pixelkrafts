import { Suspense, type ReactNode } from "react";
import { VariantSwitch } from "./variant-switch";

type VariantSlotProps = {
  param: string;
  base: ReactNode;
  variant: ReactNode;
};

/**
 * Picks the base or the variant from the query string in the browser. The
 * prerendered page carries the base, so the route stays static.
 */
export function VariantSlot({ param, base, variant }: VariantSlotProps) {
  return (
    <Suspense fallback={base}>
      <VariantSwitch param={param} base={base} variant={variant} />
    </Suspense>
  );
}
