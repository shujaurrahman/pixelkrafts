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
 * The name, set in the site's own heading font (Space Grotesk Medium, the
 * same face as the menu) and turned into outlines, with the dot of the i
 * drawn as a violet square. One path 4935.5 units wide and 700.7 tall
 * (the baseline is the bottom edge; the cap height is 700), with the square
 * kept apart so it stays violet.
 */
export const wordmark = {
  width: 4935.5,
  height: 700.7,
  letters: "M0 700.7V0.7H277.9Q342.5 0.7 392.6 26.1Q442.8 51.6 471.4 98.2Q500.1 144.8 500.1 209.7V223Q500.1 287.3 470.6 334.4Q441.1 381.5 391 406.8Q340.8 432.1 277.9 432.1H108.2V700.7ZM108.2 333.8H267Q323.7 333.8 357.8 303.9Q391.9 274.1 391.9 221.4V211.4Q391.9 158.3 358.2 128.6Q324.4 99 267 99H108.2ZM591.3 700.7V208.2H694.2V700.7ZM790.4 700.7 978.4 451.7 794.1 208.2H915.3L1044.4 385H1060.3L1189.4 208.2H1310.6L1126.3 451.7L1314.3 700.7H1191.5L1060.3 519.7H1044.4L913.2 700.7ZM1603.6 714.7Q1529.3 714.7 1473.1 683.2Q1417 651.7 1385.6 594.3Q1354.3 537 1354.3 460.4V448.4Q1354.3 371.5 1385.3 314.3Q1416.3 257.2 1471.8 225.7Q1527.3 194.2 1599.9 194.2Q1671.1 194.2 1724.6 225.3Q1778.1 256.4 1808.1 312.5Q1838.1 368.6 1838.1 443.9V483H1458.5Q1460.9 548 1502.6 586.1Q1544.4 624.2 1606.2 624.2Q1664.4 624.2 1693.8 598.4Q1723.2 572.7 1738.6 538.7L1824.5 582.2Q1810.2 610.7 1783.7 641.5Q1757.2 672.4 1713.9 693.5Q1670.6 714.7 1603.6 714.7ZM1459.5 403.7H1733.5Q1729.5 348.1 1693.2 316.3Q1656.9 284.6 1599.2 284.6Q1540.5 284.6 1504.2 316.3Q1467.9 348.1 1459.5 403.7ZM1947.3 700.7V0.7H2050.2V700.7ZM2185 700.7V0.7H2293.2V292H2309.1L2570 0.7H2711.4L2394.9 346L2722.1 700.7H2577.1L2309.1 403.4H2293.2V700.7ZM2791.3 700.7V208.2H2892.2V265.9H2908.1Q2920.2 234.9 2946.4 220.5Q2972.6 206.2 3011.8 206.2H3070.8V298.6H3008.1Q2957.6 298.6 2925.9 326Q2894.2 353.4 2894.2 411V700.7ZM3301.6 714.7Q3249.3 714.7 3207.4 696.5Q3165.6 678.4 3141.3 643.4Q3117 608.4 3117 558.5Q3117 508.2 3141.3 474.5Q3165.6 440.9 3208.2 423.9Q3250.9 407 3304.8 407H3455.4V375.1Q3455.4 331.7 3429.2 305.5Q3403 279.4 3349.1 279.4Q3296.2 279.4 3268.1 304.4Q3240 329.4 3230.9 370L3135.2 338.7Q3147.2 299 3173.5 266.4Q3199.9 233.9 3243.8 214Q3287.8 194.2 3350.4 194.2Q3446.3 194.2 3501 242.8Q3555.8 291.5 3555.8 382V584.8Q3555.8 614.8 3583.8 614.8H3626.2V700.7H3549.2Q3514.3 700.7 3492.4 682.5Q3470.5 664.3 3470.5 633.6V630.5H3454.6Q3447.5 646 3431.2 666Q3415 686.1 3383.9 700.4Q3352.9 714.7 3301.6 714.7ZM3317.3 629.4Q3378.7 629.4 3417 594Q3455.4 558.6 3455.4 497V486.3H3311Q3270 486.3 3244.9 503.9Q3219.9 521.5 3219.9 555.5Q3219.9 589.5 3245.9 609.5Q3272 629.4 3317.3 629.4ZM3766.3 700.7V294.7H3628.4V208.2H3766.3V100.1Q3766.3 54.3 3792.9 27.5Q3819.6 0.7 3865.1 0.7H3991.6V87.2H3897.9Q3869.2 87.2 3869.2 117.2V208.2H4011.1V294.7H3869.2V700.7ZM4273.4 700.7Q4227.9 700.7 4201.2 673.8Q4174.6 647 4174.6 601.3V294.7H4039.4V208.2H4174.6V44.4H4277.5V208.2H4425.4V294.7H4277.5V584.1Q4277.5 614.1 4306.2 614.1H4408.5V700.7ZM4732.8 714.7Q4638.9 714.7 4576.7 672.7Q4514.6 630.7 4501.2 546L4597.3 522.7Q4604.6 564 4623.9 587.6Q4643.2 611.3 4671.6 621.4Q4699.9 631.4 4732.8 631.4Q4782.3 631.4 4808.8 612.8Q4835.2 594.2 4835.2 564.2Q4835.2 533.8 4810.1 519.7Q4785 505.7 4736.5 497L4702.2 490.9Q4652.3 481.6 4611.4 464.5Q4570.5 447.3 4546.1 417.4Q4521.7 387.4 4521.7 340.9Q4521.7 270.7 4574.1 232.4Q4626.5 194.2 4712.4 194.2Q4795.4 194.2 4848.8 231.3Q4902.3 268.5 4917.9 332.4L4822.2 360Q4813.5 315 4784.4 296.2Q4755.4 277.4 4712.4 277.4Q4669.8 277.4 4645.9 292.8Q4622 308.3 4622 337Q4622 366.6 4645.5 380.5Q4669 394.5 4709.3 401.5L4743.6 407.6Q4797.5 416.9 4841 433Q4884.6 449.2 4910.1 478.8Q4935.5 508.4 4935.5 558.3Q4935.5 633.2 4880.6 673.9Q4825.7 714.7 4732.8 714.7Z",
  square: { x: 571.9, y: 0.0, size: 141.7 },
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
 * The lockup in symbol units. The capitals are 50 units tall, centred on the
 * block (25 to 113), which sets the name a little larger than the menu text
 * beside it; 15 units of space separate the two.
 */
export const lockup = { nameTop: 43.95, nameHeight: 50.05, nameLeft: 128 } as const;
const nameScale = lockup.nameHeight / wordmark.height;

/**
 * Centring the lockup in a row leaves the name sitting low: the spark reaches
 * the top of the 113-unit box, so the name's baseline lands 94/113 down, a
 * third of an em below the middle. Menu and button text is Instrument Sans
 * (ascent 0.970, descent 0.250), which puts its baseline half its cap height
 * below the middle of its line: 5.4px at the 0.9375rem the header uses. Lift
 * the lockup by the difference and the name sits on the menu's line at any
 * logo size, in a header of any height.
 */
export const onMenuBaseline = "translate-y-[calc(0.3375rem_-_0.33186em)]";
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
