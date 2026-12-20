import type { StaticImageData } from "next/image";
import type { CaseSlug, Cta, Figure, Film, IndustrySlug, PageMeta, ServiceSlug } from "@/content/types";

/** What was built. The work page filters by it. */
export type WorkKind = "systems" | "stores" | "websites" | "apps" | "ai";

/** A figure from the work. ours marks one our own team counted, which no one has checked since. */
export type CaseFigure = { value: string; label: string; ours?: boolean };

/** The drawn screens for private systems. Their data is invented, so they carry the Illustrative tag. */
export type DrawnScreen = "whatsapp-update" | "whatsapp-faq" | "leads" | "admin";

/**
 * The picture that stands for a project, on its card and at the top of its page. Every
 * kind sits on the client's own colours.
 */
export type CaseLook = {
  /** A CSS background. Under a full picture it is one flat colour, the one along the picture's edge. */
  background: string;
  /** Set when the background is dark, so the words on it turn white. */
  dark?: boolean;
  /** What the picture shows, for people who cannot see it. */
  alt: string;
} & (
  /**
   * Devices cut out of their background, in two layers that move apart a little on scroll.
   * clearLeft leaves out the left half of the back layer on a full-width card, where it would run under the words.
   */
  | { frame: "scene"; back: StaticImageData; front: StaticImageData; clearLeft?: boolean }
  /** One picture edge to edge, with a silent film over it if there is one. Narrow is the cut for half cards and phones. */
  | { frame: "full"; wide: StaticImageData; narrow: StaticImageData; film?: { wide: string; narrow: string } }
  /** The live site in a browser, with the case's phone capture beside it. */
  | { frame: "site"; address: string; desktop: StaticImageData }
  | { frame: "drawn"; address: string; screen: DrawnScreen }
  | { frame: "drawn-phones"; screens: readonly [DrawnScreen, DrawnScreen] }
);

/** A closer look at the work. bleed fills its card edge to edge; the rest stand on the client's colours. */
export type CaseShot = Figure & { bleed?: boolean };

export type WorkCase = {
  slug: CaseSlug;
  name: string;
  /** What it is, in two or three words, under the name on a small card. */
  type: string;
  /** One plain line: what it does for the client. */
  line: string;
  client: string;
  place?: string;
  year?: string;
  kinds: readonly WorkKind[];
  services: readonly ServiceSlug[];
  industries: readonly IndustrySlug[];
  /** Said beside the facts only when the work is not simply live. */
  status?: string;
  live?: Cta;
  /** Left out for older work with nothing left to show; those cases are listed, not tiled. */
  look?: CaseLook;
  /** The live site on a phone: beside its browser, and by itself on a small card. */
  phone?: StaticImageData;
  /** The story in three short blocks: what they needed, what we made, what changed. */
  need: string;
  made: string;
  result: string;
  figures: readonly CaseFigure[];
  /** What is inside, in a few words each. */
  inside: readonly string[];
  /** An app's own screens, each already in its phone, side by side on the client's colours. */
  screens?: readonly Figure[];
  shots: readonly CaseShot[];
  film?: Film;
  stack: readonly string[];
  credit: string;
  /** Photos by others that appear in our pictures, credited as their licences ask. */
  photos?: readonly Cta[];
  meta: PageMeta;
};
