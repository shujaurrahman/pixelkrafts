// On small screens a stack of like cards becomes one row that scrolls sideways,
// after the card rails on Antino's and Cintra's: each card snaps to the left
// gutter and the next one peeks in from the right, so the row reads as more to
// see rather than as a page that never ends. Above the breakpoint the list's own
// grid takes over again, so wider screens keep their layout.
//
// The row bleeds to the screen edges and pads itself back by the gutter. A
// little padding above and below keeps rings and shadows from being clipped by
// the scroll box. The scrollbar is hidden: the peeking card is the cue.
// A row whose cards hold no link takes the rail prop on its Reveal, which makes
// it a tab stop while it scrolls, so keyboards can scroll it too.

/** The row, below 600px. */
export const snapRowSm =
  "max-sm:flex max-sm:gap-3 max-sm:snap-x max-sm:snap-mandatory max-sm:overflow-x-auto max-sm:overscroll-x-contain max-sm:-mx-gutter max-sm:px-gutter max-sm:scroll-px-gutter max-sm:-my-2 max-sm:py-2 max-sm:[scrollbar-width:none] max-sm:[&::-webkit-scrollbar]:hidden max-sm:focus-visible:outline-offset-[-2px]";

/** One card in a row below 600px: most of the screen wide, so the next card shows at the edge. */
export const snapCardSm = "max-sm:w-[84%] max-sm:flex-none max-sm:snap-start";
