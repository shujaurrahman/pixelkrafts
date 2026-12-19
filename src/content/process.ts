import type { CheckList } from "@/components/sections/check-section";
import { ctas } from "@/content/global";
import type { CaseSlug, FaqItem, Hero, PageMeta, PictureItem } from "@/content/types";

type ProcessPage = {
  meta: PageMeta;
  hero: Hero;
  week: { heading: string; items: readonly PictureItem[] };
  gates: CheckList;
  handover: CheckList;
  work: { heading: string; slugs: readonly CaseSlug[] };
  faq: readonly FaqItem[];
};

export const processPage = {
  meta: {
    title: "How we work: from first call to launch",
    description:
      "How a PixelKrafts project runs: a fixed price in 48 hours, a link to try it every build day, checks signed off by a person, and everything handed to you.",
  },
  hero: {
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "How we work", href: "/process" },
    ],
    heading: "From first call to launch",
    accent: "in as little as 7 days.",
    lede: "Small builds take about a week. Bigger systems go live in parts, with a new release every week.",
    cta: ctas.primary,
    secondaryCta: ctas.call,
  },
  week: {
    heading: "Your week, day by day",
    items: [
      {
        label: "Day 0",
        title: "A fixed price",
        body: "The plan and the price, in writing, within 48 hours.",
        visual: { kind: "notice", icon: "document", title: "Your plan and price", note: "One page, in plain words", status: "Approved" },
      },
      {
        label: "Days 1–5",
        title: "A link every evening",
        body: "Open it, try it, tell us what to change.",
        visual: { kind: "chat", ask: "Today’s build is ready to try.", reply: "Love it. Make the button bigger." },
      },
      {
        label: "Day 6",
        title: "Tested, then live",
        body: "We check it on real phones, then switch it on.",
        visual: { kind: "track", stages: ["Tested", "Approved", "Live"] },
      },
      {
        label: "Day 7",
        title: "It is yours",
        body: "Code, logins and guides, all in your name.",
        visual: { kind: "flow", from: ["Code", "Logins", "Guides"], to: ["You"] },
      },
    ],
  },
  gates: {
    heading: "Nothing ships until a person says yes.",
    lede: "AI helps us write and test. A named person signs off each check.",
    window: "Before launch",
    items: [
      { title: "Tests pass", note: "Engineer" },
      { title: "AI answers checked on your examples", note: "AI specialist" },
      { title: "Every change read by a person", note: "Engineer" },
      { title: "Security scan is clean", note: "Lead engineer" },
      { title: "Fast on a mid-range phone", note: "Engineer" },
      { title: "Backups and monitoring on", note: "Lead engineer" },
    ],
  },
  handover: {
    heading: "On day 7 we hand you the keys.",
    lede: "Everything sits in your accounts. The rights are yours on full payment.",
    link: { label: "Read our terms", href: "/terms" },
    window: "Your handover",
    items: [
      { title: "The full code", note: "With its history" },
      { title: "The live app", note: "In your hosting" },
      { title: "Every login and key", note: "Moved to you" },
      { title: "Guides", note: "How to run it and change it" },
      { title: "A call with your team", note: "We walk them through it" },
    ],
  },
  work: {
    heading: "Built this way",
    slugs: ["powertrack", "the-box-co"],
  },
  faq: [
    {
      q: "What fits in 7 days?",
      a: "One clear goal: a website, an agent that does one job, an app build or one part of a bigger system. Your quote says exactly what fits.",
    },
    {
      q: "What do you need from us?",
      a: "One person who can decide, and a few minutes each evening to try the day’s build.",
    },
    {
      q: "What happens after launch?",
      a: "Your choice. We can keep watch, fix and update it, keep shipping every week, or hand over to your own team.",
    },
  ],
} as const satisfies ProcessPage;
