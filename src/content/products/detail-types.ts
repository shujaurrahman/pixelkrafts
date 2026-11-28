import type { AiEngineId } from "@/components/brand/ai-engines";
import type { FileEntry, IconName, Product, ToneRun } from "@/content/types";

// An icon and a few words: a channel, a tool, or the state a problem leaves.
export type Mark = { icon: IconName; label: string };

// The industries and teams on the solutions page, each with its own anchor there.
export type IndustryId =
  | "retail"
  | "real-estate"
  | "manufacturing"
  | "exports"
  | "education"
  | "healthcare"
  | "sales"
  | "support"
  | "operations"
  | "marketing";

type ReportStat = { label: string; value: string; note: string };

/**
 * The parts of a product page added after Antino's OS pages: how it works,
 * how it connects, a sample report, who it suits, and what the client holds
 * at handover. Every value in a report or a screen is sample data.
 */
export type ProductDetail = {
  // A mark and a short state for each of the three problems, in their order.
  problem: readonly [Mark, Mark, Mark];
  // How it works, as four or five steps in order.
  how: readonly { icon: IconName; title: string; body: string }[];
  // Where work comes in, what the product does with it, and where it goes.
  // The engines, when set, are the AI assistants the product asks.
  flow: { lede: string; inputs: readonly Mark[]; outputs: readonly Mark[]; engines?: readonly AiEngineId[] };
  // The kind of report it sends, filled with sample data.
  report: {
    heading: readonly ToneRun[];
    lede: string;
    title: string;
    period: string;
    stats: readonly [ReportStat, ReportStat, ReportStat];
    bars: { label: string; items: readonly { label: string; value: number; text: string; you?: boolean }[] };
    next: { label: string; items: readonly string[] };
  };
  // The industries and teams it suits best, in plain words for each.
  industries: readonly { id: IndustryId; body: string }[];
  // What the client holds at handover: the folder, then the accounts in their name.
  handover: { tree: readonly FileEntry[]; accounts: readonly string[] };
};

/**
 * A product with its page detail. The descriptor is the plain name beside the
 * product name, as in "Chat OS · WhatsApp AI agent", so the name never has to
 * explain itself.
 */
export type ProductPage = Product & { descriptor: string; detail: ProductDetail };
