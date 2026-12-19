import { commonFaq } from "@/content/common-faq";
import type { Service } from "@/content/types";

export const techConsulting = {
  kind: "service",
  slug: "tech-consulting",
  name: "Tech consulting",
  icon: "compass",
  screen: "consulting",
  short: "Clear advice before you spend, from engineers who build software every week.",
  meta: {
    title: "Technology consulting for growing businesses",
    description:
      "Tech consulting from engineers who build every week: architecture reviews, AI readiness, build or buy, cloud costs, security basics and a written plan you own.",
  },
  hero: {
    heading: "Make the big tech decisions",
    accent: "with a clear plan.",
    lede: "We look at what you have, compare your options and write down what to do next.",
  },
  inside: [
    {
      title: "System review",
      body: "How it all fits, and what will not grow with you.",
      visual: { kind: "flow", from: ["Website", "Billing", "Stock"], to: ["One clear map"] },
    },
    {
      title: "Where AI helps",
      body: "The first idea worth trying.",
      visual: {
        kind: "bars",
        label: "Hours AI could save",
        items: [
          { label: "Order entry", value: 100 },
          { label: "Support", value: 66 },
          { label: "Reports", value: 38 },
        ],
      },
    },
    {
      title: "Build or buy",
      body: "Compared side by side.",
      visual: { kind: "grid", label: "Best way to do invoices", items: ["Build it", "Buy it", "A mix"], picked: 1 },
    },
    {
      title: "Cloud costs",
      body: "Where your monthly bill can drop.",
      visual: {
        kind: "bars",
        label: "Where the bill goes",
        items: [
          { label: "Hosting", value: 100 },
          { label: "Not in use", value: 58 },
          { label: "Backups", value: 22 },
        ],
      },
    },
    {
      title: "Security basics",
      body: "The gaps that put your data at risk.",
      visual: { kind: "guard", allow: ["Daily backups", "Two-step login"], block: "One shared password" },
    },
    {
      title: "A written plan",
      body: "Yours to keep, whoever builds it.",
      visual: { kind: "track", stages: ["Fix first", "Build next", "Can wait"] },
    },
  ],
  faq: [
    {
      q: "Do we have to build with you afterwards?",
      a: "No. The plan is yours. Build it with us, your own team or another company.",
    },
    {
      q: "Can you review a quote from another company?",
      a: "Yes. We check whether the scope and the technology make sense, and list the questions to ask before you sign.",
    },
    commonFaq.cost,
  ],
} as const satisfies Service;
