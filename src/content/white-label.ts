import { ctas, labels, nextSteps } from "@/content/global";
import { company } from "@/content/site";
import type {
  Cta,
  EngagementModel,
  Hero,
  Metric,
  NextSteps,
  PageMeta,
  Section,
  TitledItem,
} from "@/content/types";

// A titled card with a short list, as in "You bring" and "We bring".
export type PointCard = { title: string; points: readonly string[] };

// An industry we have shipped for, and what we built in it.
export type Industry = { name: string; detail: string };

// A project phase, and what is fixed once it ends.
export type Phase = { title: string; body: string; locked: string };

type WhiteLabelPage = {
  meta: PageMeta;
  hero: Hero;
  split: Section<PointCard>;
  terms: Section<Metric>;
  scenarios: Section<TitledItem>;
  // link leads to the named case studies; partner work itself is never listed.
  industries: Section<Industry> & { link: Cta };
  rules: Section<TitledItem>;
  phases: Section<Phase> & { labels: { locked: string } };
  pattern: Section<TitledItem> & { label: string };
  options: Section<EngagementModel>;
  nextSteps: NextSteps;
};

// The team size is an owner figure; satisfies fails the build if the stats are reordered.
const people = company.stats[2] satisfies { label: "people" };

export const whiteLabelPage = {
  meta: {
    title: "White-label development for agencies",
    description:
      "For marketing and design agencies with no developers: we build websites, web apps, mobile apps and AI agents under your brand and NDA. You keep the client and set the margin.",
  },
  hero: {
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "White-label engineering", href: "/white-label" },
    ],
    eyebrow: "For agencies",
    eyebrowDetail: "Under your brand · under\u00a0NDA",
    heading: "Sell websites, apps and AI,",
    accent: "without hiring developers.",
    lede: "Small agencies turn down build work, or pass it to freelancers who vanish halfway. We design, build and test it under your brand and NDA. You hand it to your client as your own work.",
    cta: ctas.whiteLabel,
    secondaryCta: ctas.call,
  },
  split: {
    heading: "Who does what",
    lede: "You keep the client. We do the engineering.",
    items: [
      {
        title: "You bring",
        points: [
          "The client and the relationship",
          "The brief, or your designs",
          "Final approval on what ships",
        ],
      },
      {
        title: "We bring",
        points: [
          `${people.value} people: engineers, designers, AI and QA specialists`,
          "One named lead, and a preview link every build day",
          "Docs, demos and handover in your name",
        ],
      },
    ],
  },
  terms: {
    heading: "Our white-label terms",
    items: [
      {
        value: "48",
        unit: "hours",
        label: "from brief to fixed quote",
        meaning: "Scope and price, in writing.",
      },
      {
        value: "0",
        label: "client contacts we initiate",
        meaning: "We speak to your client only if you ask.",
      },
      {
        value: "100%",
        label: "delivered as your work",
        meaning: "No PixelKrafts branding anywhere.",
      },
      { value: "1", label: "named lead", meaning: "From brief to handover." },
    ],
  },
  scenarios: {
    heading: "Who uses white-label engineering",
    lede: "Built for small marketing and design agencies that sell digital work but have no developers.",
    items: [
      {
        title: "Agencies that turn work away",
        body: "You say no to build work, or hand it to freelancers who stop replying. Send it to us: one named lead, built to your standard.",
      },
      {
        title: "Agencies without developers",
        body: "Your client wants a website, an app or an AI agent, and no one on your team can build it. You sell it, we build it, and your team stays the face of it.",
      },
      {
        title: "Product and SaaS companies",
        body: "You want new software under your own brand, in a field your team does not build for.",
      },
      {
        title: "Consultancies",
        body: "You advise on strategy or operations, and your clients need the software built. We build it in your name.",
      },
    ],
  },
  // Ordered by how much we have shipped in each. List an industry only with shipped work behind it.
  industries: {
    heading: "Industries we have built for",
    lede: "We only list industries we have shipped for. Most experience first.",
    items: [
      {
        name: "Power tracks and electrical products",
        detail: "Brand sites, an online store, a lead CRM and a WhatsApp assistant, UAE and India",
      },
      {
        name: "Retail and e-commerce",
        detail: "Stores for fashion, jewelry and handcrafted gifts, and a grocery ordering app",
      },
      {
        name: "Furniture and workplace products",
        detail: "An ERP for quotes and invoices, an online store and an AI assistant",
      },
      { name: "Healthcare infrastructure", detail: "A product site for hospital bed-head panels" },
      { name: "Construction", detail: "A company site with a page per project, Canada and US" },
      {
        name: "Export trade",
        detail: "A catalog and quote-request site for a spice and grain exporter",
      },
    ],
    link: { label: "See work we can name", href: "/work" },
  },
  // Six rules, then the contract: the page sets the six in rows of two or three
  // and runs the last one full width, so keep the count when editing.
  rules: {
    heading: "How we protect your client relationship",
    items: [
      { title: "We never contact your client", body: "Unless you ask us to." },
      {
        title: "We never pitch to your client",
        body: "And we do not take work from them directly.",
      },
      {
        title: "Your sender, or a neutral one",
        body: "Emails, invites and test builds come from your domain or a neutral address.",
      },
      {
        title: "Your name on everything",
        body: "Docs, demos, preview links and handover files carry your brand.",
      },
      {
        title: "Updates you can forward",
        body: "Status notes written so you can paste them into your client report.",
      },
      {
        title: "Kept out of our portfolio",
        body: "White-label work never appears on our site or in our pitches.",
      },
      {
        title: "Confidential by contract",
        body: "Everyone on your project is bound by a confidentiality agreement, for at least 5 years after delivery.",
        link: { label: "Read our NDA policy", href: "/nda" },
      },
    ],
  },
  phases: {
    heading: "How a white-label project runs",
    lede: "Five steps from brief to handover. Larger systems ship in weekly releases.",
    labels: { locked: "Locked" },
    items: [
      {
        title: "Brief",
        body: "You share the brief. We sign your NDA before you send client details.",
        locked: "The NDA",
      },
      {
        title: "Quote",
        body: "A fixed quote within 48 hours. You add your margin and sell it.",
        locked: "Price and scope",
      },
      {
        title: "Build",
        body: "A preview link every build day, branded as yours.",
        locked: "The features in this release",
      },
      {
        title: "Launch",
        body: "Tests, checks and your sign-off, then it goes live.",
        locked: "The release",
      },
      {
        title: "Handover",
        body: "Code, docs and logins go to you, or straight to your client.",
        locked: "Ownership, on full payment",
      },
    ],
  },
  // The label stays visible so no one reads this as a client story.
  pattern: {
    label: labels.examplePattern,
    heading: "What a white-label project looks like",
    lede: "A typical sequence, not a specific client.",
    items: [
      { title: "The win", body: "A design agency wins a customer portal with an AI assistant." },
      { title: "The brief", body: "It sends us the brief and its design files. We sign its NDA." },
      {
        title: "The quote",
        body: "We send a fixed quote. The agency adds its margin and signs the client.",
      },
      {
        title: "The build",
        body: "The agency shows its client each preview, under its own brand.",
      },
      {
        title: "The handover",
        body: "Code and docs go out in the agency's name. The client stays theirs.",
      },
    ],
  },
  options: {
    heading: "Ways to partner",
    items: [
      {
        name: "One project",
        term: "Per brief",
        for: "A single build for one of your clients.",
        points: ["Fixed scope and price", "Delivered under your brand"],
      },
      {
        name: "Ongoing overflow",
        term: "As you win work",
        for: "Send projects whenever your team is full.",
        points: ["One onboarding, then brief and build", "The same lead each time"],
      },
      {
        name: "Embedded capability",
        term: "Your AI or mobile team",
        for: "We work as your agency's AI or mobile department.",
        points: ["A standing team that knows your stack", "Weekly releases"],
      },
    ],
    footnote: "You set your own margin. We quote you; you price your client.",
  },
  nextSteps: { ...nextSteps, cta: ctas.whiteLabel },
} as const satisfies WhiteLabelPage;
