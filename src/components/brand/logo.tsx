import { company } from "@/content/site";

/** The symbol's paths in its 113-unit box. The icons and the share image draw the same shapes. */
export const markPaths = {
  block:
    "M0 48A23 23 0 0 1 23 25H52.82A6.5 6.5 0 0 0 58.04 33.43C70.87 35.34 77.66 42.13 79.57 54.96A6.5 6.5 0 0 0 88 60.18V90A23 23 0 0 1 65 113H23A23 23 0 0 1 0 90Z",
  spark: "M59 27Q82.5 23.5 86 0Q89.5 23.5 113 27Q89.5 30.5 86 54Q82.5 30.5 59 27Z",
  chevron: "M21 61 38 74 21 87",
  underscore: "M48 88H67",
} as const;

/**
 * The name as drawn in the brand artwork: "PIXEL KRAFTS" in square, rounded
 * capitals, the A open at the foot with a violet square in its place. Redrawn
 * from the owner's master file at a lighter weight (stems 0.138 of the cap
 * height), a little narrower and closely spaced, as one path 1017.3 units wide
 * and 100 tall (cap height = the full height), with the square kept apart so
 * it stays violet.
 */
export const wordmark = {
  width: 1017.3,
  height: 100,
  letters: "M0 0L55.6 0C73.2 0 87.6 14.3 87.6 32L87.6 35C87.6 52.7 73.2 67 55.6 67L13.8 67L13.8 100L0 100L0 53.8L56.8 53.8C66.1 53.8 73.8 46.2 73.8 36.8L73.8 30.2C73.8 20.8 66.1 13.2 56.8 13.2L0 13.2ZM98 0L111.8 0L111.8 100L98 100ZM124 0L142.6 0L166.8 35.1L190.7 0L209.3 0L176.2 48.7L211.5 100L192.9 100L167 62.3L141.4 100L122.8 100L157.6 48.7ZM219.3 12C219.3 5.4 224.7 0 231.3 0L295 0L295 13.2L233.1 13.2L233.1 43.4L289 43.4L289 56.6L233.1 56.6L233.1 86.8L295 86.8L295 100L231.3 100C224.7 100 219.3 94.6 219.3 88ZM306 0L319.8 0L319.8 86.8L384.3 86.8L384.3 100L318 100C311.4 100 306 94.6 306 88ZM427.1 0L440.9 0L440.9 34L484.8 0L502.2 0L448.4 49.9L502.4 100L485 100L440.9 65.9L440.9 100L427.1 100ZM513.4 0L569 0C586.7 0 601 14.3 601 32L601 35C601 49.2 591.6 61.7 578 65.7L606.1 100L588.7 100L560.7 67L527.2 67L527.2 100L513.4 100L513.4 53.8L570.2 53.8C579.6 53.8 587.2 46.2 587.2 36.8L587.2 30.2C587.2 20.8 579.6 13.2 570.2 13.2L513.4 13.2ZM617.1 100L663.4 6.2C667.5 -2.1 671.9 -2.1 676 6.2L722.3 100L705.5 100L669.7 27.5L633.9 100ZM733.3 12C733.3 5.4 738.7 0 745.3 0L817.3 0L814.3 13.2L747.1 13.2L747.1 43.4L808.3 43.4L808.3 56.6L747.1 56.6L747.1 100L733.3 100ZM828.3 0L918.8 0L918.8 13.2L880.4 13.2L880.4 100L866.6 100L866.6 13.2L828.3 13.2ZM1015.3 0L1010.8 13.2L954.9 13.2C946.7 13.2 940 19.8 940 28.1L940 28C940 36.3 946.7 42.9 954.9 42.9L988.7 42.9C1004.5 42.9 1017.3 55.7 1017.3 71.5L1017.3 71.4C1017.3 87.2 1004.5 100 988.7 100L928.8 100L933.3 86.8L988.7 86.8C997.2 86.8 1004.1 79.9 1004.1 71.4L1004.1 71.5C1004.1 63 997.2 56.1 988.7 56.1L954.9 56.1C939.4 56.1 926.8 43.5 926.8 28L926.8 28.1C926.8 12.6 939.4 0 954.9 0Z",
  square: { x: 658.2, y: 67.0, size: 23.0 },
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

// The block, the spark and the prompt glyph. The spark turns and the
// underscore blinks like a cursor while the logo's link is hovered or
// focused; see .logo-spark in globals.css.
function MarkShapes() {
  return (
    <>
      <path fill="currentColor" stroke="none" d={markPaths.block} />
      <path fill="currentColor" stroke="none" d={markPaths.spark} className="logo-spark" />
      <g fill="none" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round">
        <path d={markPaths.chevron} />
        <path d={markPaths.underscore} className="logo-caret" />
      </g>
    </>
  );
}

/** The symbol on its own: a block, a spark and a prompt glyph (a chevron and an underscore). */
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
      <MarkShapes />
    </svg>
  );
}

type LogoProps = {
  className?: string;
  surface?: Surface;
};

/**
 * The lockup in symbol units. The letters are 58 units tall, centred on the
 * block (25 to 113), so the light capitals sit level with it without
 * outweighing it; 13 units of space separate the two.
 */
export const lockup = { nameTop: 40, nameHeight: 58, nameLeft: 126 } as const;
const nameScale = lockup.nameHeight / wordmark.height;
const lockupWidth = Math.ceil(lockup.nameLeft + wordmark.width * nameScale);

/**
 * The full lockup as one drawing, so the symbol and the name can never drift
 * apart. The font size sets the symbol's height (113 units = 1em); the name
 * sits centred on the block beside it.
 */
export function Logo({ className = "", surface = "light" }: LogoProps) {
  return (
    <svg
      viewBox={`0 0 ${lockupWidth} 113`}
      role="img"
      aria-label={company.name}
      className={`block h-[1em] w-auto shrink-0 overflow-visible ${markColours[surface]} ${className}`}
    >
      <MarkShapes />
      <g transform={`translate(${lockup.nameLeft} ${lockup.nameTop}) scale(${nameScale.toFixed(5)})`}>
        <path fill="currentColor" stroke="none" d={wordmark.letters} />
        <rect x={wordmark.square.x} y={wordmark.square.y} width={wordmark.square.size} height={wordmark.square.size} className="fill-brand" stroke="none" />
      </g>
    </svg>
  );
}
