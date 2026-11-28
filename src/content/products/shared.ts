import type { FaqItem } from "@/content/types";

// Questions every offering page answers the same way, so the answers never drift.
export const commonFaq = {
  cost: {
    q: "How much does it cost?",
    a: "It depends on what your business needs, so we never guess. After a short call you get a fixed price in writing, before any work starts.",
  },
  ownership: {
    q: "Who owns it when it is done?",
    a: "You do. The code, the accounts and your data move to you on full payment. You are never locked in to us.",
    link: { label: "Read our terms", href: "/terms" },
  },
  tech: {
    q: "Do I need to know anything technical?",
    a: "No. Tell us the problem in your own words. We explain every step in plain language and show you working screens, not jargon.",
  },
} as const satisfies Record<string, FaqItem>;
