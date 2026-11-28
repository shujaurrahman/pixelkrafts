import type { Href } from "@/content/types";

// A "\n" inside span text is a soft line break carried over from the CMS.
export type Span = string | { text: string; bold: true } | { text: string; href: Href };

export type Block =
  | { type: "heading"; level: 2 | 3; text: string }
  | { type: "paragraph"; spans: readonly Span[] }
  | { type: "quote"; text: string }
  | { type: "list"; ordered: boolean; items: readonly string[] };

// What the block renderer says around the text, on articles and legal pages alike.
export const proseLabels = {
  // Each heading's link, read as "Link to this section: <heading>".
  anchor: "Link to this section",
  toc: "On this page",
  // Closes an insight card's outline, after its first sections.
  moreSections: "+{count} more",
} as const;
