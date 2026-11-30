// On small screens a stack of like cards becomes one row that scrolls sideways,
// after the card rails on Antino's and Cintra's: each card snaps to the left
// gutter and the next one peeks in from the right, so the row reads as more to
// see rather than as a page that never ends. Above the breakpoint the list's own
// grid takes over again, so wider screens keep their layout. The home page's
// rows (components/home/snap-row.ts) use the same measures, so every rail on the
// site feels the same.
//
// The row bleeds to the screen edges and pads itself back by the gutter. A
// little padding above and below keeps rings and shadows from being clipped by
// the scroll box. The scrollbar is hidden: the peeking card is the cue.
// A row whose cards hold no link takes rail="sm" or rail="md" on its Reveal,
// which makes it a tab stop while it scrolls, so keyboards can scroll it too.

/** The row, below 600px. */
export const snapRowSm =
  "max-sm:flex max-sm:gap-3 max-sm:snap-x max-sm:snap-mandatory max-sm:overflow-x-auto max-sm:overscroll-x-contain max-sm:-mx-gutter max-sm:px-gutter max-sm:scroll-px-gutter max-sm:-my-2 max-sm:py-2 max-sm:[scrollbar-width:none] max-sm:[&::-webkit-scrollbar]:hidden max-sm:focus-visible:outline-offset-[-2px]";

/** One card in a row below 600px: most of the screen wide, so the next card shows at the edge. */
export const snapCardSm = "max-sm:w-[84%] max-sm:flex-none max-sm:snap-start";

/** The row, below 760px, for cards that stay side by side only from tablet width. */
export const snapRowMd =
  "max-md:flex max-md:gap-3 max-md:snap-x max-md:snap-mandatory max-md:overflow-x-auto max-md:overscroll-x-contain max-md:-mx-gutter max-md:px-gutter max-md:scroll-px-gutter max-md:-my-2 max-md:py-2 max-md:[scrollbar-width:none] max-md:[&::-webkit-scrollbar]:hidden max-md:focus-visible:outline-offset-[-2px]";

/** One card in a row below 760px; on a small tablet two thirds of the row, so two cards nearly fit. */
export const snapCardMd = "max-md:w-[84%] max-md:flex-none max-md:snap-start sm:max-md:w-[62%]";
