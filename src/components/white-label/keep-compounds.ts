/**
 * Swaps each hyphen inside a word, as in "white-label", for a non-breaking
 * hyphen (U+2011). Balanced headings otherwise split such a word at its
 * hyphen. The brand font draws the same glyph, so nothing changes visibly.
 */
export function keepCompounds(text: string) {
  return text.replace(/(?<=\S)-(?=\S)/g, "‑");
}
