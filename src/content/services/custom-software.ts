import type { Offering } from "@/content/types";
import { commonFaq } from "@/content/products/shared";

export const customSoftware = {
  kind: "service",
  slug: "custom-software",
  name: "Custom software",
  icon: "code",
  short: "ERP, CRM, dashboards and integrations built around how your team already works.",
  meta: {
    title: "Custom software development company in India",
    description:
      "Systems for sales, invoicing, stock and approvals, built around how your team works and shipped one module at a time while your old system keeps running.",
  },
  hero: {
    eyebrow: "Service",
    heading: "Software that fits your business.",
    accent: "Not the other way round.",
    lede: "When spreadsheets and off-the-shelf apps stop working, we build the system your team actually needs: for sales, invoices, stock or approvals, one piece at a time.",
  },
  screen: "software",
  problem: {
    heading: "Sound familiar?",
    items: [
      {
        title: "Your business runs on spreadsheets",
        body: "Many versions of the same file, and nobody is sure which one is right.",
      },
      {
        title: "Your tools do not agree",
        body: "Sales says one number, accounts says another, and stock says a third.",
      },
      {
        title: "Ready-made software does not fit",
        body: "You bend your work around the app, and still need workarounds.",
      },
    ],
  },
  plain: {
    heading: "In plain words",
    body: "We build software the way a tailor makes a suit: measured to fit you. We start with the one task that hurts most, make it work well, then add the next piece. Your old system keeps running until the new one is ready.",
    points: [
      "Built around how your team already works",
      "One module at a time, live every week",
      "Your old system stays as the safety net",
      "Connects with the tools you already use",
    ],
  },
  numbers: [
    { value: "917", label: "products in one shared catalogue", icon: "database" },
    { value: "1,043", label: "automated tests on one store", icon: "shield" },
    { value: "3", label: "brands sharing one CRM", icon: "building" },
  ],
  ships: {
    heading: "What we build",
    items: [
      { icon: "layers", title: "ERP systems", body: "Quotes, orders, stock, invoices and accounts in one place." },
      { icon: "inbox", title: "CRMs", body: "Leads and customers in one list, with follow-ups built in." },
      { icon: "chart", title: "Dashboards", body: "The numbers that matter, live, on one screen." },
      { icon: "plug", title: "Integrations and APIs", body: "Make your tools talk to each other automatically." },
      { icon: "repeat", title: "Workflow automation", body: "Approvals and hand-offs that move on their own." },
      { icon: "database", title: "Data migration", body: "Move old data safely, checked before switch-over." },
    ],
  },
  steps: {
    heading: "How we build it",
    lede: "Your first module live in as little as 7 days, then a release every week.",
    items: [
      { when: "Day 1", title: "Map one workflow", body: "The one task that costs you the most time or money." },
      { when: "Days 2–5", title: "Build the first module", body: "Working screens you can try, not documents." },
      { when: "Day 6", title: "Run old and new together", body: "Both run side by side, so nothing breaks." },
      { when: "Every week", title: "Add the next piece", body: "One module at a time until the old system retires." },
    ],
  },
  worksWith: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Supabase", "Razorpay", "Clerk"],
  proof: ["material-matters", "enquires-crm", "powertrack"],
  faq: [
    {
      q: "Is custom software more expensive than buying an app?",
      a: "At the start, often yes. But you stop paying for workarounds, extra seats and features you never use. We will tell you honestly if an existing app is the better choice.",
    },
    {
      q: "Can you work with our existing system?",
      a: "Yes. We connect to it, or replace it one piece at a time while it keeps running.",
    },
    {
      q: "Are you a custom software development company in Delhi?",
      a: "Yes. Our head office is in Aerocity, New Delhi, and we have a second office in Ludhiana. We build ERPs, CRMs and dashboards for companies across India and abroad.",
      link: { label: "Our New Delhi office", href: "/locations/new-delhi" },
    },
    commonFaq.tech,
    commonFaq.cost,
    commonFaq.ownership,
  ],
  related: ["business-os", "lead-desk", "ai-agents"],
} as const satisfies Offering;
