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
 * "PIXELKRAFTS" in Space Grotesk Medium with 0.16em tracking, outlined into
 * one path in font units (1000 to the em, baseline at 0). As shapes rather
 * than live text, the name sits on the same line in every browser and never
 * shifts while the web font loads.
 */
const wordmark = "M73 0V-700H351Q415 -700 465.5 -674.5Q516 -649 544.5 -602.5Q573 -556 573 -491V-478Q573 -413 543.5 -366Q514 -319 464 -294Q414 -269 351 -269H181V0ZM181 -367H340Q397 -367 431 -397Q465 -427 465 -479V-489Q465 -542 431 -572Q397 -602 340 -602H181ZM836 0V-700H944V0ZM1204 0 1419 -353 1207 -700H1331L1489 -430H1505L1664 -700H1788L1576 -353L1791 0H1666L1505 -276H1489L1328 0ZM2051 0V-700H2492V-602H2159V-401H2464V-303H2159V-98H2497V0ZM2770 0V-700H2878V-98H3215V0ZM3474 0V-700H3582V-409H3598L3859 -700H4000L3684 -355L4011 0H3866L3598 -297H3582V0ZM4252 0V-700H4546Q4611 -700 4660.5 -677.5Q4710 -655 4737.5 -613Q4765 -571 4765 -513V-502Q4765 -436 4733.5 -396.5Q4702 -357 4657 -341V-325Q4695 -323 4718 -299.5Q4741 -276 4741 -232V0H4632V-217Q4632 -244 4618 -260Q4604 -276 4573 -276H4360V0ZM4360 -374H4534Q4592 -374 4624 -403.5Q4656 -433 4656 -484V-492Q4656 -543 4624.5 -572.5Q4593 -602 4534 -602H4360ZM4992 0 5192 -700H5382L5581 0H5470L5424 -165H5150L5104 0ZM5177 -265H5397L5295 -633H5279ZM5836 0V-700H6268V-602H5944V-400H6242V-302H5944V0ZM6700 0V-602H6485V-700H7023V-602H6808V0ZM7504 14Q7425 14 7364 -14Q7303 -42 7268.5 -96.5Q7234 -151 7234 -229V-254H7341V-229Q7341 -155 7385.5 -118Q7430 -81 7504 -81Q7579 -81 7617 -112.5Q7655 -144 7655 -194Q7655 -227 7637 -248Q7619 -269 7586 -281.5Q7553 -294 7507 -305L7470 -314Q7403 -330 7353.5 -353.5Q7304 -377 7277 -416Q7250 -455 7250 -516Q7250 -578 7280.5 -622Q7311 -666 7365 -690Q7419 -714 7492 -714Q7565 -714 7622.5 -689Q7680 -664 7713 -615Q7746 -566 7746 -492V-456H7639V-492Q7639 -537 7620.5 -565Q7602 -593 7569 -606Q7536 -619 7492 -619Q7428 -619 7392.5 -592.5Q7357 -566 7357 -519Q7357 -487 7372.5 -466.5Q7388 -446 7418 -433Q7448 -420 7493 -410L7530 -401Q7598 -386 7650 -362.5Q7702 -339 7732 -299Q7762 -259 7762 -196Q7762 -133 7730.5 -86Q7699 -39 7641 -12.5Q7583 14 7504 14Z";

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
 * The full lockup as one drawing, so the symbol and the name can never drift
 * apart. The font size sets the symbol's height (113 units). The name is 58
 * units to the em and centred 64 units down: between the middle of the block
 * (69) and of the whole symbol with its spark (56.5), where the eye puts it.
 * The box runs 64 units either side of that line, so whatever centres the
 * logo centres the name.
 */
export function Logo({ className = "", surface = "light" }: LogoProps) {
  return (
    <svg
      viewBox="0 0 573 128"
      role="img"
      aria-label={company.name}
      className={`block h-[calc(128em/113)] w-auto shrink-0 overflow-visible ${markColours[surface]} ${className}`}
    >
      <MarkShapes />
      <path fill="currentColor" stroke="none" transform="translate(122.766 84.3) scale(0.058)" d={wordmark} />
    </svg>
  );
}
