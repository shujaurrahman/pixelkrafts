import type { FaqItem } from "@/content/types";

// Questions more than one page answers, kept here so the answers never drift.
export const commonFaq = {
  madeForYou: {
    q: "Is it ready-made?",
    a: "No. We build it for you, around your data, your rules and your brand. The screen on this page shows what yours could look like.",
  },
  cost: {
    q: "How much does it cost?",
    a: "It depends on what you need. After a short call you get a fixed price in writing, before any work starts.",
  },
  ownership: {
    q: "Who owns it when it is done?",
    a: "You do. The code, the accounts and your data move to you on full payment.",
    link: { label: "Read our terms", href: "/terms" },
  },
} as const satisfies Record<string, FaqItem>;
