"use client";

import { useSearchParams } from "next/navigation";
import type { ReactNode } from "react";

type VariantSwitchProps = {
  /** The query that selects the variant, such as "type=white-label". */
  param: string;
  base: ReactNode;
  variant: ReactNode;
};

/** Shows the variant when the page URL carries its query, and the base otherwise. */
export function VariantSwitch({ param, base, variant }: VariantSwitchProps) {
  const searchParams = useSearchParams();
  const matches = [...new URLSearchParams(param)].every(([key, value]) => searchParams.get(key) === value);

  return matches ? variant : base;
}
