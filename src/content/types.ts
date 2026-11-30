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
  | "minus"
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
  | "factory"
  | "globe"
  | "bag"
  | "graduation"
  | "heart"
  | "truck"
  | "chart"
  | "clock"
  | "shield"
  | "lock"
  | "key"
  | "document"
  | "bolt"
  | "compass"
  | "cloud"
  | "database"
  | "plug"
  | "pen"
  | "palette"
  | "handshake"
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

// The five offers: the four services, plus white-label engineering.
export type OfferKey = ServiceSlug | "white-label";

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
export type IndustrySlug = "retail" | "real-estate" | "manufacturing" | "exports" | "education" | "healthcare";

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

export type Metric = { value: string; unit?: string; label: string; meaning?: string };

type Day = {
  day: string;
  title: string;
  youGet: string;
  weDo: string;
  agentsDo: string;
  youProvide?: string;
  locked?: string;
};

export type PageMeta = { title: string; description: string };

// A heading split into runs, so one run can take the accent colour.
type HeadingPart = { text: string; tone: "ink" | "accent" };

// The prefix reads before the value, as in "From Day 2".
export type KeyFact = Metric & { prefix?: string };

export type Hero = {
  breadcrumb?: readonly Cta[];
  eyebrow: string;
  /** A quieter run after the eyebrow, as in "CAPABILITY — CUSTOM SOFTWARE". */
  eyebrowDetail?: string;
  heading: string;
  /** A second line in the brand colour, after the heading. */
  accent?: string;
  headingParts?: readonly HeadingPart[];
  lede?: string;
  keyFacts?: readonly KeyFact[];
  cta?: Cta;
  secondaryCta?: Cta;
};

export type TitledItem = { title: string; body?: string; link?: Cta };

export type Section<Item> = {
  heading: string;
  lede?: string;
  items: readonly Item[];
  footnote?: string;
  cta?: Cta;
};

// A closing call to action between sections.
export type Band = {
  tone?: "quiet";
  eyebrow?: string;
  heading: string;
  lede: string;
  cta: Cta;
  secondaryCta?: Cta;
  secondaryLink?: Cta;
};

export type FaqItem = { q: string; a: string; link?: Cta };

type NextStep = { when: string; title: string; body: string };

export type NextSteps = {
  eyebrow?: string;
  heading: string;
  // Who we take on, and what a poor fit hears; it sits under the heading.
  lede?: string;
  items: readonly NextStep[];
  cta?: Cta;
  secondaryCta?: Cta;
};

export type FileEntry = { name: string; description: string };

// What the client owns at handover: a file tree, and a list beside it.
export type Handover = {
  heading: string;
  lede: string;
  tree: readonly FileEntry[];
  list: readonly TitledItem[];
};

export type WeekDay = Day & { subtitle?: string; handoverTree?: readonly FileEntry[] };

export type Week = {
  variant?: "detailed";
  heading: string;
  lede?: string;
  labels: { youProvide?: string; youGet: string; weDo: string; agentsDo: string; locked: string };
  items: readonly WeekDay[];
  cta?: Cta;
};

export type EngagementModel = { name: string; term: string; for: string; points: readonly string[] };

export type PriceFactors = { heading: string; items: readonly string[] };

// One step of a build, ending with the person who signs it off.
export type Step = { label: string; title: string; body: string; signOff: string };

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

export type Leader = {
  name: string;
  // Left out until the owner confirms it; never a placeholder such as "Leadership".
  title?: string;
  bio?: string;
  photo?: Figure;
  links?: readonly Cta[];
  // Initials shown in place of a photo.
  monogram?: string;
};

type CaseFact = { label: string; value: string };

export type FeaturedCase = {
  eyebrow: string;
  heading: string;
  lede: string;
  facts: readonly CaseFact[];
  media: Film & { playLabel: string; pauseLabel: string };
  cta: Cta;
};

export type CaseCard = {
  slug: CaseSlug;
  client: string;
  industry: string;
  title: string;
  fact: string;
  // Figures our team reported that no one has independently verified.
  factSelfReported?: boolean;
  // Set when the work was not a client engagement, such as a consulting role.
  role?: string;
  chips: readonly string[];
  href: Href;
  external?: Cta;
  image: Figure | null;
};

export type CaseStatus = "live" | "in-production" | "pre-launch" | "offline";

export type Outcome = { text: string; selfReported: boolean };

export type CaseStudy = {
  slug: CaseSlug;
  featured: boolean;
  meta: PageMeta;
  title: string;
  client: string;
  clientNote: string;
  industry: string;
  location: string;
  services: readonly string[];
  platform: string;
  stack: readonly string[];
  year?: string;
  status: CaseStatus;
  statusNote?: string;
  liveLink?: Cta;
  summary: string;
  problem: string;
  approach: readonly Step[];
  whatWeBuilt: readonly string[];
  outcomes: readonly Outcome[];
  // A null image or cover means none is approved yet; the page shows text only.
  card: { fact: string; image: Figure | null };
  media: { cover: Figure | null; video?: Film; gallery: readonly Figure[] };
  attribution: string;
};

// The animated example screen beside a product or service.
export type ScreenKey =
  | "whatsapp"
  | "voice"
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

type IconItem = { icon: IconName; title: string; body: string };

// A product or a service. Both kinds share one page template: the problem in
// the customer's words, the answer in plain words, what ships, how it runs,
// proof from delivered work, questions, and where to go next.
export type Offering = {
  kind: "product" | "service";
  slug: OfferingSlug;
  name: string;
  icon: IconName;
  // One plain line for cards and menus.
  short: string;
  meta: PageMeta;
  hero: {
    eyebrow: string;
    // The first line of the heading, then the second line in the brand colour.
    heading: string;
    accent: string;
    lede: string;
  };
  screen: ScreenKey;
  problem: { heading: string; lede?: string; items: readonly { title: string; body: string }[] };
  // The answer, as you would explain it to a ten-year-old.
  plain: { heading: string; body: string; points: readonly string[] };
  // Figures from delivered work. selfReported marks figures our team reported.
  numbers?: readonly { value: string; label: string; selfReported?: boolean; icon: IconName }[];
  ships: { heading: string; lede?: string; items: readonly IconItem[] };
  steps: { heading: string; lede?: string; items: readonly { title: string; body: string; when?: string }[] };
  worksWith?: readonly string[];
  // Delivered work that proves it, strongest first.
  proof: readonly CaseSlug[];
  faq: readonly FaqItem[];
  related: readonly OfferingSlug[];
};

// A heading in runs, after Antino's pages: quiet words, ink words, and accent
// words in violet.
export type ToneRun = { text: string; tone: "muted" | "ink" | "accent" };

// The line drawing on one layer of a product's stack.
export type PlateArt = "docs" | "graph" | "rows" | "flow" | "curve" | "chat";

// One card in the moving band of what a product keeps track of. lit marks the
// few cards drawn in violet. Values are sample data, never a client's.
type MemoryCard = { icon: IconName; label: string; value: string; lit?: boolean };

type DemoHead = { label: string; heading: string };

type FlowNode = { icon: IconName; title: string; note: string };

type BoardCard = { title: string; note: string };

// How a status reads in the workspace: violet for "needs you", ink for a
// settled state, a grey outline for the rest.
export type WorkspaceTone = "brand" | "ink" | "line";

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
 * The small moving picture on top of a building block. Each kind is one idea:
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

// One card in the before-and-after band: who it changes things for.
type Change = { who: string; title: string; before: string; after: string };

/**
 * The story a product page tells, after Antino's Company Brain page: what it
 * is like, the parts it is made of, what you can watch it do, how we start,
 * how it stays safe and how it runs. Example values are sample data.
 */
export type ProductStory = {
  hero: { eyebrow: string; heading: readonly ToneRun[] };
  workspace: Workspace;
  // The client it was first built for, as the line over the numbers.
  origin: string;
  think: {
    heading: readonly ToneRun[];
    aside: string;
    // The mono line over the moving band, as in "READS · ANSWERS · HANDS OVER".
    label: string;
    rows: readonly [readonly MemoryCard[], readonly MemoryCard[]];
  };
  parts: {
    eyebrow: string;
    heading: readonly ToneRun[];
    // Bottom layer first: each part sits on top of the one before.
    items: readonly { title: string; body: string; art: PlateArt }[];
    // The line on the dark band under the stack.
    statement: readonly ToneRun[];
  };
  // Over the plain-words answer and the product's example screen.
  sees: { heading: readonly ToneRun[] };
  // The six items in ships, under this heading, each over its own picture.
  blocks: {
    heading: readonly ToneRun[];
    lede: string;
    visuals: readonly [BlockVisual, BlockVisual, BlockVisual, BlockVisual, BlockVisual, BlockVisual];
  };
  watch: {
    heading: readonly ToneRun[];
    chart: DemoHead & {
      axis: string;
      // The name under each point, as in "Week", and the labels up the side.
      step: string;
      scale: readonly [string, string, string];
      // Eight points, each a share of the chart's height from 0 to 100.
      points: readonly number[];
      notes: readonly { tag: string; text: string }[];
    };
    flow: DemoHead & {
      // Start, the AI, what it reads, the person's check, the result.
      nodes: readonly [FlowNode, FlowNode, FlowNode, FlowNode, FlowNode];
      status: readonly string[];
    };
    board: DemoHead & {
      columns: readonly { title: string; cards: readonly BoardCard[] }[];
      // The card that walks across the columns and waits for a person.
      moving: BoardCard;
      approve: { title: string; who: string };
    };
    ring: DemoHead & {
      sources: readonly { icon: IconName; label: string }[];
      now: { title: string; detail: string; chips: readonly string[] };
      kinds: readonly string[];
    };
    tools: DemoHead & {
      items: readonly { icon: IconName; label: string }[];
      calls: readonly string[];
      // The AI models it can run on, as plain names.
      models: readonly string[];
    };
  };
  start: {
    heading: readonly ToneRun[];
    discover: { sub: string; items: readonly string[] };
    connect: { sub: string; icons: readonly IconName[]; caption: string };
    readout: { sub: string; rows: readonly [{ label: string; value: string }, { label: string; value: string }] };
    trial: { sub: string; checks: readonly string[] };
    live: { sub: string; switches: readonly { title: string; note: string }[] };
  };
  // Before and after, for three kinds of people. Plain changes, no numbers.
  changes: { heading: readonly ToneRun[]; items: readonly [Change, Change, Change] };
  safety: readonly IconItem[];
  promise: { text: string; note: string };
  cta: { heading: readonly ToneRun[]; lede: string };
};

// A product: an offering with the story its page tells.
export type Product = Offering & { kind: "product"; slug: ProductSlug; story: ProductStory };
