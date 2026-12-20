import type { Route } from "next";
import type { StaticImageData } from "next/image";

export type ServiceSlug =
  | "ai-agents"
  | "ai-search-visibility"
  | "web-platforms"
  | "mobile-apps"
  | "custom-software"
  | "tech-consulting";

export type ProductSlug =
  | "ai-visibility"
  | "whatsapp-agent"
  | "voice-agent"
  | "lead-desk"
  | "business-os"
  | "store-engine"
  | "team-assistant";

// The line icons in components/ui/icon.tsx.
export type IconName =
  | "arrow"
  | "arrow-up-right"
  | "plus"
  | "check"
  | "close"
  | "menu"
  | "spark"
  | "chat"
  | "inbox"
  | "layers"
  | "cart"
  | "book"
  | "search"
  | "ai-search"
  | "browser"
  | "phone"
  | "call"
  | "mic"
  | "code"
  | "users"
  | "building"
  | "globe"
  | "bag"
  | "cutlery"
  | "truck"
  | "chart"
  | "clock"
  | "shield"
  | "lock"
  | "document"
  | "bolt"
  | "compass"
  | "cloud"
  | "database"
  | "plug"
  | "pen"
  | "rupee"
  | "repeat"
  | "eye"
  | "target"
  | "mail"
  | "whatsapp"
  | "play"
  | "pin"
  | "star";

export type CaseSlug =
  | "office-clinicals"
  | "malila"
  | "material-matters"
  | "material-matters-estore"
  | "the-box-co"
  | "powertrack"
  | "abhimgaao"
  | "whatsapp-assistant"
  | "eubiq"
  | "edificio-construction"
  | "saga"
  | "gler"
  | "enquires-crm"
  | "61dxb"
  | "iitr-built-environment-lab"
  | "zivaana"
  | "sanatan-gifts"
  | "jk-global-trade"
  | "orosilver"
  | "amu-papers"
  | "covisurance"
  | "butterswipe"
  | "arzi"
  | "lab-tracker"
  | "ai-feasibility-analyzer";

type InsightSlug =
  | "how-distributors-take-orders-on-whatsapp-without-losing-them"
  | "does-chatgpt-recommend-your-business-how-to-check-in-10-minutes"
  | "white-label-development-for-small-agencies-how-it-works"
  | "market-research-for-ecommerce-business-turn-data-into-revenue"
  | "why-most-business-websites-fail-in-india-and-how-to-fix-it-in-2026"
  | "is-ai-replacing-it-jobs-in-india-the-truth-behind-2026-layoffs";

// The office cities with a page under /locations.
export type LocationSlug = "new-delhi" | "saint-john";

// The industries with a page under /industries.
export type IndustrySlug =
  | "restaurants"
  | "retail"
  | "real-estate"
  | "manufacturing"
  | "exports"
  | "education"
  | "healthcare";

// Next.js types a dynamic route only through its literal path, so each
// service, case, article and location page is spelled out by slug.
type InternalHref =
  | Route
  | Route<`/locations/${LocationSlug}`>
  | Route<`/industries/${IndustrySlug}`>
  | Route<`/services/${ServiceSlug}`>
  | Route<`/products/${ProductSlug}`>
  | Route<`/work/${CaseSlug}`>
  | Route<`/insights/${InsightSlug}`>;

// Anything with a scheme leaves the site: other sites open in a new tab.
export type Href = InternalHref | `https://${string}` | `mailto:${string}` | `tel:${string}`;

export type Cta = { label: string; href: Href };

export type PageMeta = { title: string; description: string };

export type Hero = {
  breadcrumb?: readonly Cta[];
  heading: string;
  /** A second line in the brand colour, after the heading. */
  accent?: string;
  lede?: string;
  cta?: Cta;
  secondaryCta?: Cta;
};

export type FaqItem = { q: string; a: string; link?: Cta };

// A labelled value, such as a contact detail; an href makes the value a link.
export type Detail = { label: string; value: string; href?: Href };

// Illustrative figures are examples, not client data, and carry a visible label.
export type Figure = {
  image: StaticImageData;
  alt: string;
  caption?: string;
  illustrative?: boolean;
};

// A muted loop cut from a longer film; the poster shows until it plays.
export type Film = { label: string; caption: string; loopSrc: string; poster: Figure };

// The animated example screen beside a product or service.
export type ScreenKey =
  | "whatsapp"
  | "voice"
  | "whatsapp-restaurant"
  | "voice-restaurant"
  | "leads"
  | "erp"
  | "store"
  | "assistant"
  | "ai-search"
  | "agents"
  | "web"
  | "mobile"
  | "software"
  | "consulting"
  | "visibility";

export type OfferingSlug = ProductSlug | ServiceSlug;

// How a status reads in the workspace: violet for "needs you", ink for a
// settled state, a grey outline for the rest.
type WorkspaceTone = "brand" | "ink" | "line";

type WorkspaceRow = {
  // The initials in the round avatar.
  who: string;
  title: string;
  note: string;
  tag: { label: string; tone: WorkspaceTone };
  action: string;
};

export type WorkspacePanel =
  | { kind: "bars"; label: string; items: readonly { label: string; value: number; text: string }[] }
  | {
      kind: "chat";
      label: string;
      messages: readonly { from: "them" | "us"; text: string }[];
      sources?: readonly string[];
    }
  | { kind: "status"; label: string; items: readonly { title: string; note: string; status: string; tone: WorkspaceTone }[] };

/**
 * The product's own screen in the hero, after Antino's OS pages: a side menu,
 * three counts, the list a person works through and two side cards. The
 * first row's action is the one the pointer presses. Values are sample data.
 */
export type Workspace = {
  nav: readonly { icon: IconName; label: string }[];
  title: string;
  sub: string;
  stats: readonly [{ label: string; value: string }, { label: string; value: string }, { label: string; value: string }];
  list: { label: string; meta: string; rows: readonly WorkspaceRow[] };
  panels: readonly [WorkspacePanel, WorkspacePanel];
  // The note that shows once the first row's action is pressed.
  toast: string;
};

/**
 * The small moving picture over a step, a rule or a part of a system. Each kind is one idea:
 * a chat, a document being read, three stages, many things into one place or
 * one into many, what it will and will not do, a notice, a backup taking
 * over, bars, or a set of choices.
 */
export type BlockVisual =
  | { kind: "chat"; ask: string; reply: string }
  | { kind: "scan"; source: string; fields: readonly string[] }
  | { kind: "track"; stages: readonly [string, string, string] }
  | { kind: "flow"; from: readonly string[]; to: readonly string[] }
  | { kind: "guard"; allow: readonly string[]; block: string }
  | { kind: "notice"; icon: IconName; title: string; note: string; status: string }
  | { kind: "failover"; ask: string; first: string; second: string }
  | { kind: "bars"; label: string; items: readonly { label: string; value: number }[] }
  | { kind: "grid"; label: string; items: readonly string[]; picked: number };

// A step, a rule or a part of a system: its picture, its name and one short line.
// The label says when it happens, as in "Day 7".
export type PictureItem = { label?: string; title: string; body: string; visual: BlockVisual };

// A product or a service. Both kinds share one page: what it is, its screen,
// what is inside it, our work like it and a few questions.
export type Offering = {
  kind: "product" | "service";
  slug: OfferingSlug;
  name: string;
  icon: IconName;
  // One plain line for tiles and lists.
  short: string;
  meta: PageMeta;
  // The first line of the heading, then the second line in the brand colour.
  hero: { heading: string; accent: string; lede: string };
  screen: ScreenKey;
  inside: readonly PictureItem[];
  faq: readonly FaqItem[];
};

// A system we can build for a business, shown by the screen its team would work in.
export type Product = Offering & {
  kind: "product";
  slug: ProductSlug;
  workspace: Workspace;
  // Delivered work close to it, strongest first. Left out when there is none yet.
  proof?: readonly CaseSlug[];
};

export type Service = Offering & { kind: "service"; slug: ServiceSlug };
