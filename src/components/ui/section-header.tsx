import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/reveal";
import { cx } from "@/lib/cx";
import { Eyebrow } from "./eyebrow";

type SectionHeaderProps = {
  /** Goes on the heading, so the Section can point aria-labelledby at it. */
  id?: string;
  eyebrow?: ReactNode;
  /** A quieter run after the eyebrow, as in "PROOF — CASE STUDIES". */
  eyebrowDetail?: ReactNode;
  title: ReactNode;
  /** Words after the title, set in violet. */
  accent?: ReactNode;
  lede?: ReactNode;
  align?: "start" | "center";
  as?: "h2" | "h3";
  /** A link set beside the heading, such as "All work". */
  action?: ReactNode;
  className?: string;
};

/** Eyebrow, heading and lede at the top of a section, with the gap to its content. */
export function SectionHeader({
  id,
  eyebrow,
  eyebrowDetail,
  title,
  accent,
  lede,
  align = "start",
  as: Heading = "h2",
  action,
  className,
}: SectionHeaderProps) {
  const centered = align === "center";
  // Eyebrow, heading and lede rise in turn as the section scrolls in.
  const copy = (
    <Reveal stagger={90} className={cx("max-w-[52rem]", centered && "mx-auto text-center")}>
      {eyebrow ? (
        <Eyebrow detail={eyebrowDetail} className={cx("mb-3 sm:mb-5", centered && "justify-center")}>
          {eyebrow}
        </Eyebrow>
      ) : null}
      <Heading
        id={id}
        className={cx(Heading === "h2" ? "text-display" : "text-heading", "text-balance")}
      >
        {title}
        {accent ? (
          <>
            {" "}
            <span className="text-brand-vivid">{accent}</span>
          </>
        ) : null}
      </Heading>
      {lede ? (
        <p className={cx("mt-3 max-w-[38em] text-lede text-pretty text-copy sm:mt-5", centered && "mx-auto")}>{lede}</p>
      ) : null}
    </Reveal>
  );

  if (!action) {
    return <div className={cx("mb-head", className)}>{copy}</div>;
  }

  return (
    <div
      className={cx(
        "mb-head flex flex-wrap gap-x-8 gap-y-4 sm:gap-y-5",
        centered ? "flex-col items-center" : "items-end justify-between",
        className,
      )}
    >
      {copy}
      <div className="shrink-0">{action}</div>
    </div>
  );
}
