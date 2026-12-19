import type { CheckList } from "@/components/sections/check-section";
import type { PartnerChain } from "@/components/white-label/partner-chain";
import { ctas } from "@/content/global";
import type { CaseSlug, Hero, PageMeta, PictureItem } from "@/content/types";

type WhiteLabelPage = {
  meta: PageMeta;
  hero: Hero;
  chain: PartnerChain;
  terms: readonly { value: string; label: string }[];
  steps: { heading: string; items: readonly PictureItem[] };
  rules: CheckList;
  work: { heading: string; slugs: readonly CaseSlug[] };
  contact: { heading: string; lede: string };
};

export const whiteLabelPage = {
  meta: {
    title: "White-label development for agencies",
    description:
      "For marketing and design agencies with no developers: we build websites, web apps, mobile apps and AI agents under your brand and NDA. You keep the client and set the margin.",
  },
  hero: {
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "White-label", href: "/white-label" },
    ],
    heading: "Sell websites, apps and AI,",
    accent: "without hiring developers.",
    lede: "We build it. You hand it over as your own work.",
    cta: ctas.whiteLabel,
    secondaryCta: ctas.call,
  },
  chain: {
    client: { title: "Your client", note: "Only ever talks to you" },
    agency: { title: "Your agency", note: "Your brand, your price" },
    us: { title: "PixelKrafts", note: "Designs, builds and tests" },
    wall: "NDA",
  },
  terms: [
    { value: "48", label: "hours to a fixed quote" },
    { value: "0", label: "calls from us to your client" },
    { value: "100%", label: "delivered under your name" },
    { value: "1", label: "named lead for you" },
  ],
  steps: {
    heading: "How it runs",
    items: [
      {
        label: "Brief",
        title: "We sign your NDA",
        body: "Before you share a single client detail.",
        visual: { kind: "notice", icon: "lock", title: "Your NDA", note: "Before the brief", status: "Signed" },
      },
      {
        label: "Quote",
        title: "You set the margin",
        body: "A fixed quote in 48 hours. You price your client.",
        visual: {
          kind: "bars",
          label: "What your client pays",
          items: [
            { label: "Our quote", value: 70 },
            { label: "Your margin", value: 42 },
          ],
        },
      },
      {
        label: "Build",
        title: "You show the progress",
        body: "A preview link every build day, branded as yours.",
        visual: { kind: "chat", ask: "Today’s preview is ready.", reply: "Sent to our client. They love it." },
      },
      {
        label: "Handover",
        title: "It goes out as yours",
        body: "Code, guides and logins, on full payment.",
        visual: { kind: "flow", from: ["Code", "Guides", "Logins"], to: ["Your agency"] },
      },
    ],
  },
  rules: {
    heading: "Your client stays your client.",
    lede: "Everyone on your project signs a confidentiality agreement.",
    link: { label: "Read our NDA policy", href: "/nda" },
    window: "Our rules",
    items: [
      { title: "We never contact your client", note: "Unless you ask" },
      { title: "We never take work from them", note: "They are yours" },
      { title: "Your name on everything", note: "Links, guides, demos" },
      { title: "Never in our portfolio", note: "Or in our pitches" },
      { title: "Confidential by contract", note: "At least 5 years" },
    ],
  },
  // White-label work is never listed, so these are projects we did under our own name.
  work: {
    heading: "Work we are allowed to show",
    slugs: ["abhimgaao", "edificio-construction"],
  },
  contact: {
    heading: "Have a brief on your desk?",
    lede: "Send it over. We can sign your NDA first.",
  },
} as const satisfies WhiteLabelPage;
