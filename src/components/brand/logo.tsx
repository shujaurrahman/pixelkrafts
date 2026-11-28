import { company } from "@/content/site";

/** The symbol's paths in its 113-unit box. The icons and the share image draw the same shapes. */
export const markPaths = {
  block:
    "M0 48A23 23 0 0 1 23 25H52.82A6.5 6.5 0 0 0 58.04 33.43C70.87 35.34 77.66 42.13 79.57 54.96A6.5 6.5 0 0 0 88 60.18V90A23 23 0 0 1 65 113H23A23 23 0 0 1 0 90Z",
  spark: "M59 27Q82.5 23.5 86 0Q89.5 23.5 113 27Q89.5 30.5 86 54Q82.5 30.5 59 27Z",
  chevron: "M21 61 38 74 21 87",
  underscore: "M48 88H67",
} as const;

const markColours = {
  // A black symbol with a white glyph.
  light: "text-black stroke-paper",
  // The reverse, for ink surfaces.
  dark: "text-paper stroke-ink",
};

type Surface = keyof typeof markColours;

type LogoMarkProps = {
  className?: string;
  title?: string;
  surface?: Surface;
};

/** The symbol: a block, a spark and a prompt glyph (a chevron and an underscore). */
export function LogoMark({ className = "", title, surface = "light" }: LogoMarkProps) {
  return (
    <svg
      viewBox="0 0 113 113"
      width="1em"
      height="1em"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      className={`min-h-6 min-w-6 ${markColours[surface]} ${className}`}
    >
      {title && <title>{title}</title>}
      <path fill="currentColor" stroke="none" d={markPaths.block} />
      <path fill="currentColor" stroke="none" d={markPaths.spark} />
      <path
        fill="none"
        strokeWidth={9}
        strokeLinecap="round"
        strokeLinejoin="round"
        d={markPaths.chevron + markPaths.underscore}
      />
    </svg>
  );
}

const textColours = {
  light: "text-black",
  dark: "text-paper",
};

// The name in wide capitals beside the symbol, one line, sized in units of
// the symbol's 113-unit box so the lockup scales from one font size. The
// trailing negative margin cancels the tracking after the last letter.
function LogoText({ surface = "light" }: { surface?: Surface }) {
  return (
    <span
      aria-hidden="true"
      className={`ms-[calc(26em/113)] font-display text-[length:calc(52em/113)] leading-none font-medium tracking-[0.16em] me-[-0.16em] whitespace-nowrap uppercase ${textColours[surface]}`}
    >
      {company.name}
    </span>
  );
}

type LogoProps = {
  className?: string;
  surface?: Surface;
};

/** The full lockup. Font size sets the symbol's height, with 28px as the floor. */
export function Logo({ className = "", surface = "light" }: LogoProps) {
  return (
    <span role="img" aria-label={company.name} className={`inline-flex align-top ${className}`}>
      <span className="flex items-center text-[length:max(1em,28px)] leading-none">
        <LogoMark surface={surface} className="shrink-0" />
        <LogoText surface={surface} />
      </span>
    </span>
  );
}
