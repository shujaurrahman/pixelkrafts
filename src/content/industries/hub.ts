import { ctas } from "@/content/global";
import type { Hero, PageMeta } from "@/content/types";

export const industriesHub = {
  meta: {
    title: "Industries we build for",
    description:
      "Software and AI for restaurants, retail, real estate, manufacturing, exports, education and healthcare: what we would build first, and the work behind it.",
  },
  hero: {
    heading: "Software for the way",
    accent: "your industry works.",
    cta: ctas.primary,
    secondaryCta: ctas.call,
  },
  industries: "By industry",
  teams: "By team",
} as const satisfies { meta: PageMeta; hero: Hero; industries: string; teams: string };

// Words every industry page shares.
export const industryLabels = {
  crumb: { label: "Industries", href: "/industries" },
  stockPhoto: "Stock photo",
  build: "What we would build first",
  runsOn: "Runs on",
} as const;
