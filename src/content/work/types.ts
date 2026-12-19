import type { StaticImageData } from "next/image";
import type { CaseSlug, Cta, Figure, Film, IndustrySlug, PageMeta, ServiceSlug } from "@/content/types";

/** What was built. The work page filters by it. */
export type WorkKind = "systems" | "stores" | "websites" | "apps" | "ai";

/** A figure from the work. ours marks one our own team counted, which no one has checked since. */
export type CaseFigure = { value: string; label: string; ours?: boolean };

/** The drawn screens for private systems. Their data is invented, so they carry the Illustrative tag. */
export type DrawnScreen = "whatsapp-update" | "whatsapp-faq" | "leads" | "admin";

/**
 * What stands on a case's stage: the live site in a browser, with the same site on a phone
 * beside it; two phone screens; a drawn screen where the real one is private; or one picture.
 */
export type CaseLook =
  | { frame: "site"; address: string; alt: string; desktop: StaticImageData; phone?: StaticImageData }
  | { frame: "phones"; alt: string; screens: readonly [StaticImageData, StaticImageData] }
  | { frame: "drawn-phones"; alt: string; screens: readonly [DrawnScreen, DrawnScreen] }
  | { frame: "drawn"; address: string; alt: string; screen: DrawnScreen }
  /** Edge is the colour along the picture's top, so it can stand on the stage without a seam. */
  | { frame: "picture"; alt: string; picture: StaticImageData; edge: string };

export type WorkCase = {
  slug: CaseSlug;
  name: string;
  /** What it is, in two or three words, as a label over the name. */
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
  /** The stage's background, taken from the client's own colours. */
  tint: string;
  /** Left out for older work with nothing left to show; those cases are listed, not tiled. */
  look?: CaseLook;
  /** The story in three short blocks: what they needed, what we made, what changed. */
  need: string;
  made: string;
  result: string;
  figures: readonly CaseFigure[];
  /** What is inside, in a few words each. */
  inside: readonly string[];
  shots: readonly Figure[];
  film?: Film;
  stack: readonly string[];
  credit: string;
  meta: PageMeta;
};
