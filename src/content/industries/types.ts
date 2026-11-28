import type { CaseSlug, FaqItem, Figure, IconName, IndustrySlug, OfferingSlug, PageMeta } from "@/content/types";
import type { Sector } from "@/content/work/work-page";

// A pain the industry knows well, and how we fix it, in a few words each.
type Problem = { icon: IconName; title: string; body: string; fix: string };

/**
 * One moment in a normal working day and the product or service behind it.
 * The sample is a made-up message or record; a reply makes it a chat.
 */
export type DayStep = {
  time: string;
  icon: IconName;
  title: string;
  sample: string;
  reply?: string;
  by: OfferingSlug;
};

export type Industry = {
  slug: IndustrySlug;
  // As in the menu: "Retail & e-commerce".
  label: string;
  icon: IconName;
  // One line for cards and menus.
  short: string;
  meta: PageMeta;
  // A stock photo that sets the scene, never a client. Focus is the CSS
  // object-position that keeps faces in a wide crop.
  photo: Figure & { focus?: string };
  hero: { heading: string; accent: string; lede: string };
  problems: { heading: string; items: readonly Problem[] };
  // What we would build first, in order, and why it comes first here.
  build: readonly { slug: OfferingSlug; why: string }[];
  day: { heading: string; lede: string; steps: readonly DayStep[] };
  // Delivered work pinned first, then other work cards in these sectors.
  cases: readonly CaseSlug[];
  sectors: readonly Sector[];
  faq: { heading: string; items: readonly FaqItem[] };
  // The problem in one line, and the first build in one line, for summaries elsewhere.
  problem: string;
  first: string;
};

export type TeamId = "sales" | "support" | "operations" | "marketing";

export type Team = {
  id: TeamId;
  label: string;
  icon: IconName;
  problem: string;
  first: string;
  offerings: readonly OfferingSlug[];
  cases: readonly CaseSlug[];
};
