import { cx } from "@/lib/cx";

// ButtonLink's look for the form's own buttons and composed links, which need
// click handlers that ButtonLink does not take: square corners, a violet fill or
// an outline. Padding sits with each variant, so a caller never has to override it.
const variants = {
  primary: "px-5 bg-(--tone-fill) text-(--tone-on-fill) hover:bg-(--tone-hover) hover:text-paper",
  secondary: "px-5 ring-1 ring-current/30 ring-inset hover:bg-wash hover:ring-current/60",
  // Text-only: the negative margin lines its icon up with the text above it.
  ghost: "-ml-3 px-3 hover:bg-wash",
} as const;

export function buttonClass(variant: keyof typeof variants, className?: string): string {
  return cx(
    "inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-sm text-center text-base leading-5 font-medium whitespace-nowrap",
    "transition-[background-color,color,box-shadow] duration-(--duration-base) ease-out",
    variants[variant],
    className,
  );
}
