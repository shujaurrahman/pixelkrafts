import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

export type Tone = "paper" | "tint" | "ink" | "brand";

// Paper stays transparent so the page grid shows through; tone-paper is for
// white cards placed inside a dark section.
const tones: Record<Tone, string> = {
  paper: "tone-page",
  tint: "tone-tint",
  ink: "tone-ink",
  brand: "tone-brand",
};

type SectionProps = {
  id?: string;
  tone?: Tone;
  spacing?: "default" | "compact";
  /** Draws a hairline across the top, at the site width. */
  divider?: boolean;
  className?: string;
  children: ReactNode;
  "aria-labelledby"?: string;
  "aria-label"?: string;
};

/** A full-width band of the page. Ink and brand tones switch the text to white. */
export function Section({
  id,
  tone = "paper",
  spacing = "default",
  divider = false,
  className,
  children,
  "aria-labelledby": labelledBy,
  "aria-label": label,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      aria-label={label}
      className={cx(
        tones[tone],
        spacing === "compact" ? "py-section-tight" : "py-section",
        divider &&
          "relative before:absolute before:inset-x-gutter before:top-0 before:mx-auto before:h-px before:max-w-site before:bg-divider",
        className,
      )}
    >
      {children}
    </section>
  );
}
