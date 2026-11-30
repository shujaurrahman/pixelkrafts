// The class names for a Rail's list and cards. They live apart from the Rail,
// which runs in the browser, so pages that render on the server get them as
// plain strings.

/**
 * The list inside a Rail. On a phone it turns into one row as wide as its
 * cards, padded to the page gutter, so the first and last cards line up with
 * the text above. From sm up these classes do nothing and the list keeps its grid.
 */
export const railList = "max-sm:flex max-sm:w-max max-sm:items-stretch max-sm:gap-3 max-sm:px-gutter";

/**
 * A card inside a Rail: most of the phone's width, so the next card peeks in
 * from the edge and says there is more. The width comes from the screen, not
 * the list, because the list is only as wide as its cards.
 */
export const railItem = "max-sm:w-[calc((100vw_-_2*var(--spacing-gutter))*0.84)] max-sm:flex-none max-sm:snap-start";
