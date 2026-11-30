// On phones a long stack of like cards becomes one row that scrolls sideways,
// after the card rails on Antino's and Cintra's: each card snaps to the left
// gutter and the next one peeks in from the right, so the row reads as more to
// see rather than as a page that never ends. From 600px the parent's own grid
// takes over again, so tablets and desktops keep their layout. Each card holds a
// link, so keyboard users reach every card by tabbing and the row scrolls to it.

/** The row itself. A little padding above and below keeps rings and shadows from being clipped by the scroll box. */
export const snapRow =
  "max-sm:flex max-sm:gap-3 max-sm:snap-x max-sm:snap-mandatory max-sm:overflow-x-auto max-sm:overscroll-x-contain max-sm:-mx-gutter max-sm:px-gutter max-sm:scroll-px-gutter max-sm:-my-2 max-sm:py-2 max-sm:[scrollbar-width:none] max-sm:[&::-webkit-scrollbar]:hidden";

/** One card in the row: most of the screen wide, so the next card shows at the edge. */
export const snapCard = "max-sm:w-[84%] max-sm:flex-none max-sm:snap-start";
