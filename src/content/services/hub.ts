import { ctas } from "@/content/global";
import type { Hero, IconName, OfferingSlug, PageMeta } from "@/content/types";

export const servicesHub = {
  meta: {
    title: "Services: AI agents, websites, apps, software and AI search visibility",
    description:
      "One AI-native team for AI agents, websites, mobile apps, custom software and AI search visibility (AEO and GEO). Fixed scope and price before work starts.",
  },
  hero: {
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services" },
    ],
    eyebrow: "Services",
    eyebrowDetail: "Five services · one team",
    heading: "Different problems.",
    accent: "One team that fixes them.",
    lede: "Whatever brought you here, a slow website, too much manual work or customers who cannot find you, the way we work stays the same: clear scope, a fixed price, working previews and code you own.",
    cta: ctas.primary,
    secondaryCta: ctas.call,
  },
  groups: [
    {
      eyebrow: "Build and automate",
      heading: "We build it for you",
      lede: "From an AI helper to a full system, made around how your business works.",
      slugs: ["ai-agents", "web-platforms", "mobile-apps", "custom-software"],
    },
    {
      eyebrow: "Get found",
      heading: "We help customers find you",
      lede: "New: get named when people ask ChatGPT, Gemini and Google AI.",
      slugs: ["ai-search-visibility"],
    },
  ],
  whiteLabel: {
    eyebrow: "For agencies",
    title: "White-label engineering",
    body: "You sell, we build under your brand, under NDA. Your client never sees our name.",
    link: { label: "How white-label works", href: "/white-label" },
  },
  picker: {
    eyebrow: "Not sure where to start?",
    heading: "Start from your problem",
    lede: "Find the sentence that sounds like you. That is where we would begin.",
    items: [
      { problem: "Customers wait hours for a reply", answer: "whatsapp-agent" },
      { problem: "My team types the same data again and again", answer: "ai-agents" },
      { problem: "Visitors leave my website without calling", answer: "web-platforms" },
      { problem: "ChatGPT recommends my competitors, not me", answer: "ai-search-visibility" },
      { problem: "Orders come in by phone and WhatsApp", answer: "mobile-apps" },
      { problem: "My business runs on ten spreadsheets", answer: "business-os" },
      { problem: "Enquiries get lost in inboxes", answer: "lead-desk" },
      { problem: "Off-the-shelf software does not fit us", answer: "custom-software" },
    ],
  },
  promises: {
    eyebrow: "Every service",
    heading: "The same promises, whichever you pick",
    items: [
      { icon: "rupee", title: "Fixed price first", body: "A written scope and price before any work starts." },
      { icon: "eye", title: "Working previews", body: "You see real screens early, not slides." },
      { icon: "users", title: "One named lead", body: "One person who answers for your project, start to finish." },
      { icon: "key", title: "You own it", body: "Code, accounts and data move to you on full payment." },
    ],
  },
} as const satisfies {
  meta: PageMeta;
  hero: Hero;
  groups: readonly { eyebrow: string; heading: string; lede: string; slugs: readonly OfferingSlug[] }[];
  whiteLabel: { eyebrow: string; title: string; body: string; link: { label: string; href: "/white-label" } };
  picker: { eyebrow: string; heading: string; lede: string; items: readonly { problem: string; answer: OfferingSlug }[] };
  promises: { eyebrow: string; heading: string; items: readonly { icon: IconName; title: string; body: string }[] };
};
