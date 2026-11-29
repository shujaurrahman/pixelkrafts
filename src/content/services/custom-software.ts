import { commonFaq } from "@/content/products/shared";
import { buildEngage, handoverBase } from "./shared";
import type { Service } from "./types";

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
        icon: "document",
        title: "Your business runs on spreadsheets",
        body: "Many versions of the same file, and nobody is sure which one is right.",
        fix: "One system, with one right number for everyone.",
      },
      {
        icon: "plug",
        title: "Your tools do not agree",
        body: "Sales says one number, accounts says another, and stock says a third.",
        fix: "We connect your tools, so data is typed in once.",
      },
      {
        icon: "layers",
        title: "Ready-made software does not fit",
        body: "You bend your work around the app, and still need workarounds.",
        fix: "Software shaped around how your team already works.",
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
  flow: {
    heading: "One system at the centre of your business",
    lede: "Today's spreadsheets and tools feed one system. Every team sees the same numbers.",
    inputs: {
      label: "What you use today",
      items: [
        { icon: "document", label: "Spreadsheets" },
        { icon: "mail", label: "Orders by email" },
        { icon: "cart", label: "Your online store" },
        { icon: "rupee", label: "Your accounts software" },
      ],
    },
    core: {
      label: "Your system",
      title: "One source of truth",
      tiles: [
        { icon: "cart", label: "Orders" },
        { icon: "layers", label: "Stock" },
        { icon: "document", label: "Invoices" },
        { icon: "chart", label: "Reports" },
      ],
    },
    outputs: {
      label: "Who it serves",
      items: [
        { icon: "users", label: "Your sales team" },
        { icon: "truck", label: "Your warehouse" },
        { icon: "rupee", label: "Your accounts team" },
        { icon: "eye", label: "You, on one screen" },
      ],
    },
  },
  audience: {
    heading: "Who it is for",
    lede: "Businesses that have outgrown spreadsheets and off-the-shelf tools.",
    items: [
      { icon: "factory", title: "Manufacturers and distributors", body: "Orders, stock and dispatch in one system." },
      { icon: "building", title: "Builders and contractors", body: "Sites, materials and payments tracked in one place." },
      { icon: "truck", title: "Logistics and trade", body: "Shipments, documents and billing without retyping." },
      { icon: "users", title: "Sales-led teams", body: "Leads, follow-ups and quotes your team will actually use." },
      { icon: "graduation", title: "Schools and institutes", body: "Admissions, fees and attendance in one portal." },
      { icon: "layers", title: "Companies with many tools", body: "One system that replaces the spreadsheets in between." },
    ],
  },
  handover: {
    ...handoverBase,
    tree: [
      { name: "repository/", description: "Full source code and its history" },
      { name: "app", description: "Live in your hosting" },
      { name: "database", description: "Your data, in your account, with backups" },
      { name: "tests/", description: "Automated tests for every module" },
      { name: "docs/", description: "How it works, how to run and change it" },
      { name: "credentials", description: "Every login and key, moved to you" },
    ],
    list: [
      { title: "A walkthrough for each team that uses it" },
      { title: "Old data moved and checked before switch-over" },
      { title: "A changelog of everything that shipped" },
    ],
  },
  engage: buildEngage,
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
      a: "Yes. Our head office is in Aerocity, New Delhi, and we have a second office in Saint John, Canada. We build ERPs, CRMs and dashboards for companies across India and abroad.",
      link: { label: "Our New Delhi office", href: "/locations/new-delhi" },
    },
    commonFaq.tech,
    commonFaq.cost,
    commonFaq.ownership,
  ],
  related: ["business-os", "lead-desk", "ai-agents"],
} as const satisfies Service;
