import { ctas } from "@/content/global";
import type { Cta, IconName, ToneRun } from "@/content/types";

// The voices of a product heading: quiet words, ink words and violet words.
export const muted = (text: string): ToneRun => ({ text, tone: "muted" });
export const ink = (text: string): ToneRun => ({ text, tone: "ink" });
export const accent = (text: string): ToneRun => ({ text, tone: "accent" });

// The labels and promises every product page shares, so the five pages say
// them the same way. Each one is something we already do on every project.
export const productStory = {
  hub: { label: "Products", href: "/products" } satisfies Cta,
  cta: ctas.primary,
  secondaryCta: ctas.call,
  numbers: { label: "From the first build", selfReported: "Self-reported" },
  sample: "Sample data",
  // The words around the product's own screen in the hero.
  workspace: { badge: "SW", name: "Sample workspace", search: "Search", sources: "Sources" },
  problem: { eyebrow: "The problem" },
  sees: { eyebrow: "The solution", screenLabel: "Illustrative screen" },
  blocks: { eyebrow: "Building blocks" },
  watch: {
    eyebrow: "See it work",
    note: "Every demo shows sample data from a made-up business.",
    worksWith: "Works with",
    reading: "Now reading",
    runsOn: "Runs on",
    gateDone: "Checked",
    // What the flow and board demos show, read out in place of the motion.
    flowNote: "The steps, in order:",
    boardNote: "The columns, in order:",
  },
  changes: { eyebrow: "Before and after", before: "Before", after: "After", for: "For" },
  start: {
    eyebrow: "How we start",
    steps: ["Discover", "Connect", "Readout", "Test run", "Turn it on"],
    panels: ["First call", "Connecting", "What we found", "Test run", "Go live"],
    note: "Panels show sample data.",
    rules: {
      label: "Two rules we never break",
      items: [
        "Nothing gets built until you sign off the plan and the price.",
        "Nothing goes live until your team has tested it.",
      ],
    },
  },
  safety: {
    eyebrow: "Safety",
    heading: [muted("What keeps it safe,"), ink("and who owns it.")],
    own: {
      label: "Yours from day one",
      items: [
        "Code, hosting and keys in your name",
        "Rights move to you on full payment",
        "Every change reviewed by a person",
      ],
    },
  },
  runs: {
    eyebrow: "After launch",
    heading: [muted("Run it the way you want."), ink("It stays yours either way.")],
    lede: "Pick how much help you want after launch. The code, the hosting and the keys are in your name from day one, so you can change your mind later.",
    items: [
      {
        art: "care",
        label: "Least work for you",
        title: "We look after it",
        body: "Fixes, updates and security patches, on a support plan.",
        strong: "You just use it.",
      },
      {
        art: "grow",
        label: "Keeps getting better",
        title: "We keep building",
        body: "The same team ships improvements in weekly releases.",
        strong: "It grows with your business.",
      },
      {
        art: "handover",
        label: "Most control",
        title: "Your team takes over",
        body: "With the docs, the runbook and a walkthrough call.",
        strong: "Nothing to move: it is already yours.",
      },
    ] as const satisfies readonly { art: "care" | "grow" | "handover"; label: string; title: string; body: string; strong: string }[],
  },
  proof: {
    eyebrow: "Proof",
    detail: { one: "Case study", many: "Case studies" },
    heading: [muted("Built for a real client"), ink("before it was a product.")],
    link: { label: "See all work", href: "/work" } satisfies Cta,
  },
  faq: { eyebrow: "FAQ", heading: "Short questions. Plain answers." },
  promise: { label: "Our promise" },
  related: { label: "Goes well with" },
  // The sections added after Antino's OS pages.
  how: { eyebrow: "How it works", heading: [muted("What happens,"), ink("step by step.")] },
  connect: {
    eyebrow: "How it connects",
    heading: [muted("Where the work comes in,"), ink("and where it goes.")],
    in: "Comes in",
    out: "Goes out",
    asks: "Asks these AI assistants",
  },
  report: { eyebrow: "What you see", sample: "Sample report" },
  industries: {
    eyebrow: "Who it suits",
    heading: [muted("Built for one problem,"), ink("useful across many businesses.")],
    link: "See the solution",
  },
  handover: {
    eyebrow: "What you get",
    heading: [muted("At handover,"), ink("everything is in your name.")],
    lede: "The code, the settings and the accounts are yours. Pick how much help you want after launch.",
    accounts: "Accounts in your name",
    after: "After launch",
  },
  explore: { eyebrow: "More products", heading: "Explore the family", all: { label: "See all products", href: "/products" } satisfies Cta },
  // The small marks in the run-it illustrations: generic, never another company's logo.
  runIcons: { care: "shield", grow: "repeat", handover: "key", team: "users" } as const satisfies Record<string, IconName>,
} as const;
