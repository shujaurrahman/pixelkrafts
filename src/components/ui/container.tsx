import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

// max-w-prose is Tailwind's own 65ch, so the narrow size reads the token directly.
const sizes = {
  default: "max-w-site",
  narrow: "max-w-(--container-prose)",
  wide: "max-w-none",
} as const;

type ContainerProps = {
  size?: keyof typeof sizes;
  className?: string;
  children: ReactNode;
};

/** Centres content at the site width, with the fluid page gutter on both sides. */
export function Container({ size = "default", className, children }: ContainerProps) {
  return (
    <div className={cx("mx-auto box-content px-gutter", sizes[size], className)}>{children}</div>
  );
}
