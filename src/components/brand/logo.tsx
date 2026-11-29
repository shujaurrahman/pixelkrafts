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
 * height) and spaced by eye, as one path 1283.7 units wide and 100 tall (cap
 * height = the full height), with the square kept apart so it stays violet.
 */
export const wordmark = {
  width: 1283.7,
  height: 100,
  letters: "M0 0L76.8 0C94.5 0 108.8 14.3 108.8 32L108.8 35C108.8 52.7 94.5 67 76.8 67L13.8 67L13.8 100L0 100L0 53.8L78 53.8C87.4 53.8 95 46.2 95 36.8L95 30.2C95 20.8 87.4 13.2 78 13.2L0 13.2ZM126.7 0L140.5 0L140.5 100L126.7 100ZM158.8 0L177.4 0L212.7 38.8L247.7 0L266.3 0L222.1 49L268.5 100L249.9 100L212.8 59.3L176.2 100L157.6 100L203.5 49ZM284.7 12C284.7 5.4 290.1 0 296.7 0L378.1 0L378.1 13.2L298.5 13.2L298.5 43.4L372.1 43.4L372.1 56.6L298.5 56.6L298.5 86.8L378.1 86.8L378.1 100L296.7 100C290.1 100 284.7 94.6 284.7 88ZM393.1 0L406.9 0L406.9 86.8L489.5 86.8L489.5 100L405.1 100C398.5 100 393.1 94.6 393.1 88ZM540.4 0L554.2 0L554.2 48.6L617 0L634.4 0L580.5 49.9L634.6 100L617.2 100L554.2 51.2L554.2 100L540.4 100ZM650.6 0L727.4 0C745 0 759.4 14.3 759.4 32L759.4 35C759.4 49.2 750 61.7 736.4 65.7L764.5 100L747.1 100L719.1 67L664.4 67L664.4 100L650.6 100L650.6 53.8L728.6 53.8C737.9 53.8 745.6 46.2 745.6 36.8L745.6 30.2C745.6 20.8 737.9 13.2 728.6 13.2L650.6 13.2ZM780.5 100L838 6.2C843.1 -2.1 848.6 -2.1 853.7 6.2L911.3 100L894.5 100L845.9 20.8L797.3 100ZM927.3 12C927.3 5.4 932.7 0 939.3 0L1030.7 0L1027.7 13.2L941.1 13.2L941.1 43.4L1021.7 43.4L1021.7 56.6L941.1 56.6L941.1 100L927.3 100ZM1046.7 0L1158 0L1158 13.2L1109.2 13.2L1109.2 100L1095.4 100L1095.4 13.2L1046.7 13.2ZM1281.7 0L1277.2 13.2L1199.5 13.2C1191.3 13.2 1184.6 19.8 1184.6 28.1L1184.6 28C1184.6 36.3 1191.3 42.9 1199.5 42.9L1255.1 42.9C1270.9 42.9 1283.7 55.7 1283.7 71.5L1283.7 71.4C1283.7 87.2 1270.9 100 1255.1 100L1173.4 100L1177.9 86.8L1255.1 86.8C1263.6 86.8 1270.5 79.9 1270.5 71.4L1270.5 71.5C1270.5 63 1263.6 56.1 1255.1 56.1L1199.5 56.1C1184 56.1 1171.4 43.5 1171.4 28L1171.4 28.1C1171.4 12.6 1184 0 1199.5 0Z",
  square: { x: 834.4, y: 67.0, size: 23.0 },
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
