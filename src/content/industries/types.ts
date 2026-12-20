import type { FaqItem, Figure, IconName, IndustrySlug, OfferingSlug, PageMeta, ScreenKey } from "@/content/types";

/**
 * One moment in a normal working day and the product or service behind it.
 * The sample is a made-up message or record; a reply makes it a chat.
 */
type DayStep = {
  time: string;
  icon: IconName;
  title: string;
  sample: string;
  reply?: string;
  by: OfferingSlug;
};

export type Industry = {
  slug: IndustrySlug;
  /** As in the menu: "Retail & e-commerce". */
  label: string;
  meta: PageMeta;
  /** A stock photo that sets the scene, never a client. Focus is the CSS object-position of a wide crop. */
  photo: Figure & { focus?: string };
  hero: { heading: string; lede: string };
  /** What we would build first, in order, and why it comes first here. A screen replaces the offering's usual one. */
  build: readonly { slug: OfferingSlug; why: string; screen?: ScreenKey }[];
  day: { heading: string; steps: readonly DayStep[] };
  faq: readonly FaqItem[];
};

/** A team has no page of its own; it is a row on the industries hub, at /industries#<id>. */
export type Team = {
  id: "sales" | "support" | "operations" | "marketing";
  label: string;
  icon: IconName;
  offerings: readonly OfferingSlug[];
};
