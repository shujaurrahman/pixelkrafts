import type { Service } from "./types";

// The ways to work with us on a build. Terms and prices are set in each quote.
export const buildEngage = {
  heading: "Ways to work with us",
  lede: "Pick what fits. Every option starts with a written scope and a fixed price.",
  items: [
    {
      name: "One build",
      term: "Fixed scope",
      for: "One clear goal, built and handed over. Small builds take as little as 7 days.",
      points: ["Fixed price in writing first", "A working preview every build day", "Code and accounts in your name"],
    },
    {
      name: "Weekly releases",
      term: "Every week",
      for: "For larger systems: one piece at a time, live every week.",
      points: ["The same named lead each week", "Plan, build, check, release, report", "Stop or change course between releases"],
    },
    {
      name: "After launch",
      term: "Your choice",
      for: "We keep it running, or your own team takes over.",
      points: ["Fixes, updates and security patches", "Docs, a runbook and a walkthrough", "Terms set in your quote"],
    },
  ],
  footnote: "Agencies can have any of these built under their own brand.",
} as const satisfies Service["engage"];

// What every build hands over, after the process page. Each service adds its own lines.
export const handoverBase = {
  heading: "What you own at handover",
  lede: "Everything sits in your accounts and your name. Rights move to you on full payment.",
} as const;
