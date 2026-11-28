import { ctas } from "@/content/global";
import type { Hero, IconName, OfferingSlug, PageMeta } from "@/content/types";

export const servicesHub = {
  meta: {
    title: "Offerings: AI search, AI agents, consulting, web, apps and software",
    description:
      "Seven offerings from one AI-native team: AI search visibility (AEO and GEO), AI agents, tech consulting, websites and web apps, mobile apps, custom software and white-label engineering for agencies.",
  },
  hero: {
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Offerings", href: "/services" },
    ],
    eyebrow: "Offerings",
    eyebrowDetail: "Seven offerings · one team",
    heading: "Different problems.",
    accent: "One team that fixes them.",
    lede: "Get named by AI, hand repeat work to an agent, get a straight technical opinion, or build the website, app or system you need. The way we work stays the same.",
    cta: ctas.primary,
    secondaryCta: ctas.call,
  },
  list: {
    eyebrow: "All offerings",
    heading: "Seven ways we can help",
    lede: "Numbered in the order most clients ask for them. Each one has its own page with the detail.",
    featured: { label: "New", detail: "AEO · GEO" },
  },
  whiteLabel: {
    name: "White-label engineering",
    icon: "handshake",
    short: "For agencies: you sell, we build under your brand and NDA. Your client never sees our name.",
    points: ["Your brand, your client", "Fixed price to you", "Code handed to you"],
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
  list: { eyebrow: string; heading: string; lede: string; featured: { label: string; detail: string } };
  whiteLabel: {
    name: string;
    icon: IconName;
    short: string;
    points: readonly string[];
    link: { label: string; href: "/white-label" };
  };
  picker: { eyebrow: string; heading: string; lede: string; items: readonly { problem: string; answer: OfferingSlug }[] };
  promises: { eyebrow: string; heading: string; items: readonly { icon: IconName; title: string; body: string }[] };
};
