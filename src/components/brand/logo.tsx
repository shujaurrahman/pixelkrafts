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
 * capitals, the A open at the foot with a violet square in its place. Traced
 * from the owner's master file into one path, 1000 units wide and 75.8 tall
 * (cap height = the full height), with the square kept apart so it stays violet.
 */
export const wordmark = {
  width: 1000,
  height: 75.8,
  letters: "M0 8.3L0 16.6 33.5 16.6C55.5 16.6 67.2 16.7 67.6 16.8C69.3 17.1 70.7 18.1 71.4 19.7L71.9 20.6 71.9 25.3C71.9 29.9 71.9 30 71.6 30.7C71 32.1 69.8 33.3 68.4 33.8L67.7 34.1 33.8 34.1L0 34.1 0 54.9L0 75.8 8.7 75.8L17.4 75.8 17.4 63.3L17.4 50.8 41.7 50.8C57.5 50.8 66.6 50.7 67.4 50.6C78.2 49.6 86.9 41.6 88.9 31.1C89.6 27.9 89.5 22.6 88.9 19.4C86.8 9.2 78.3 1.4 68 0.2C66.7 0 61.6 0 33.2 0L0 0 0 8.3M99.3 37.9L99.3 75.8 108 75.8L116.7 75.8 116.7 37.9L116.7 0 108 0L99.3 0 99.3 37.9M126.8 1.2C127.5 1.9 135.1 10.2 143.8 19.8L159.7 37.2 159.3 37.6C159.1 37.8 151.4 46.3 142.3 56.5C133.1 66.7 125.5 75.2 125.3 75.4L125 75.8 136.7 75.8L148.5 75.7 160 63C166.3 56 171.4 50.3 171.5 50.3C171.5 50.3 176.8 56 183.1 63L194.7 75.8 206.4 75.8L218.2 75.8 217.7 75.2C217.3 74.8 184.5 38.8 183.4 37.5L183.2 37.2 199.7 18.8C208.8 8.7 216.3 0.3 216.4 0.2C216.6 0 215.9 0 204.9 0L193.2 0 182.2 12.1C171.8 23.8 171.3 24.3 171.1 24C171 23.9 166 18.4 160.1 11.9L149.2 0 137.5 0L125.7 0 126.8 1.2M238.5 0.2C232.2 1.2 227.1 6.2 226 12.6C225.7 14.3 225.7 61.4 226 63.1C226.9 68.6 230.9 73.2 236.1 74.9C238.6 75.8 235.6 75.7 269.4 75.7L300 75.8 300 67.4L300 59.1 271.6 59.1L243.2 59.1 243.2 52.7L243.2 46.2 269.3 46.2L295.4 46.2 295.4 37.9L295.4 29.6 269.3 29.6L243.2 29.6 243.2 23.1L243.2 16.6 271.6 16.6L300 16.6 300 8.3L300 0 269.7 0C245.2 0 239.3 0.1 238.5 0.2M309.8 31.3C309.9 60.1 309.9 62.6 310.1 63.4C311.5 69.7 315.7 74 322 75.5C322.9 75.7 324.6 75.7 354.6 75.7L386.3 75.8 386.3 67.4L386.3 59.1 356.8 59.1L327.3 59.1 327.3 29.6L327.3 0 318.5 0L309.8 0 309.8 31.3M422 37.9L422 75.8 430.7 75.8L439.4 75.8 439.4 60.2L439.5 44.7 459.5 60.2L479.6 75.8 490.5 75.7L501.5 75.7 481.4 57.2C470.4 47 461.2 38.5 461 38.2L460.6 37.9 481 19L501.4 0.1 490.5 0L479.5 0 471.4 6.3C463 12.8 458.9 16 446.8 25.3L439.5 31 439.4 15.5L439.4 0 430.7 0L422 0 422 37.9M510.6 8.3L510.6 16.6 544.1 16.6C566.1 16.6 577.8 16.7 578.2 16.8C580.2 17.1 581.8 18.6 582.3 20.5C582.5 21.1 582.5 21.8 582.5 25.6L582.5 30.1 582.1 31C581.6 31.9 580.7 33 579.8 33.4C578.5 34.2 580.5 34.1 544.1 34.1L510.6 34.1 510.6 54.9L510.6 75.8 519.3 75.8L528.1 75.8 528.1 63.3L528.1 50.8 544.4 50.8L560.7 50.8 571.2 63.3L581.8 75.8 592.8 75.8C601.5 75.8 603.7 75.7 603.6 75.6C603.6 75.5 598.8 69.7 593 62.6L582.4 49.8 583.8 49.3C592.7 46.2 599 38.1 599.9 28.6C600.7 20.1 598.4 12.9 593.3 7.5C590.3 4.4 586 1.8 582 0.8C578.8 0 582.1 0.1 544.6 0L510.6 0 510.6 8.3M735.5 0.1C735.4 0.1 734.9 0.2 734.4 0.3C729.2 1.1 724.5 5.1 722.8 10.2C722 12.6 722 9.7 722 44.4L722 75.8 730.7 75.8L739.3 75.8 739.3 61L739.3 46.2 768.2 46.2L797 46.2 797 37.9L797 29.6 768.2 29.5L739.4 29.5 739.4 23.1L739.4 16.7 769.7 16.7L800 16.6 801.9 8.5C802.9 4.1 803.7 0.3 803.7 0.2C803.8 0 802.1 0 769.8 0C751 0 735.6 0 735.5 0.1M812.9 8.3L812.9 16.6 830.5 16.6L848.1 16.6 848.1 46.2L848.1 75.8 856.8 75.8L865.5 75.8 865.5 46.2L865.5 16.7 883.1 16.7L900.7 16.6 900.7 8.3L900.7 0 856.8 0L812.9 0 812.9 8.3M928.6 0.1C922.1 0.9 916.4 4.3 912.3 9.9C907.2 17.1 907 28 912 35.4C915.6 40.7 921 44.3 927.1 45.5L928.6 45.8 953.4 45.8L978.1 45.9 978.9 46.2C980 46.6 980.7 47 981.5 47.9C984.9 51.4 983.4 57.2 978.6 58.8C977.9 59.1 976.7 59.1 946.7 59.1C929.5 59.1 915.5 59.1 915.5 59.2C915.5 59.2 910.9 72.6 910.3 74.5L909.8 75.8 944.6 75.7L979.4 75.7 980.9 75.4C987.3 74.2 992.7 70.5 996.4 64.9C1001.2 57.6 1001.2 47.3 996.4 39.9C993.2 35 988.1 31.3 982.9 29.9C980.1 29.2 982.1 29.3 955 29.2L930.1 29.1 929.3 28.9C926.4 27.9 924.6 24.8 925.1 21.8C925.5 19.4 927.7 17.2 930.1 16.8C930.6 16.7 940.1 16.6 961.8 16.6C978.9 16.6 992.9 16.6 992.9 16.6C992.9 16.5 997.7 2.2 998.3 0.7L998.5 0 964 0C945 0 929.1 0.1 928.6 0.1M659.5 0.9C658.1 1.4 656.7 2.6 655.3 4.3C654.7 5.1 607.7 75.5 607.7 75.7C607.7 75.7 612.4 75.8 618.2 75.8L628.8 75.8 645 51.4C654 38 661.3 27 661.4 27C661.4 27 668.8 38 677.7 51.4L694 75.8 704.5 75.8C710.3 75.8 715.1 75.7 715.1 75.7C715.1 75.5 667.9 4.9 667.2 4.1C664.7 1 662.1 0 659.5 0.9",
  square: { x: 651.9, y: 50.8, size: 19 },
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
 * The lockup in symbol units. The letters are 62 units tall, centred on the
 * block (25 to 113), so their heavy capitals balance the block instead of
 * outweighing it; 17 units of space separate the two.
 */
export const lockup = { nameTop: 38, nameHeight: 62, nameLeft: 130 } as const;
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
