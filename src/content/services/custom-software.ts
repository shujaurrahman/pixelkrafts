import { commonFaq } from "@/content/common-faq";
import type { Service } from "@/content/types";

export const customSoftware = {
  kind: "service",
  slug: "custom-software",
  name: "Custom software",
  icon: "code",
  screen: "software",
  short: "ERPs, CRMs, dashboards and integrations built around how your team already works.",
  meta: {
    title: "Custom software development company in India",
    description:
      "Systems for sales, invoicing, stock and approvals, built around how your team works and shipped one module at a time while your old system keeps running.",
  },
  hero: {
    heading: "Software that fits your business.",
    accent: "Not the other way round.",
    lede: "For when spreadsheets and ready-made apps stop working.",
  },
  inside: [
    {
      title: "ERP systems",
      body: "Quotes, stock and invoices together.",
      visual: { kind: "flow", from: ["Quotes", "Stock", "Invoices"], to: ["One system"] },
    },
    {
      title: "CRMs",
      body: "Every lead and follow-up in one list.",
      visual: { kind: "track", stages: ["New lead", "Quote sent", "Won"] },
    },
    {
      title: "Dashboards",
      body: "The numbers that matter, live.",
      visual: {
        kind: "bars",
        label: "Sales this week",
        items: [
          { label: "Delhi", value: 100 },
          { label: "Pune", value: 72 },
          { label: "Jaipur", value: 45 },
        ],
      },
    },
    {
      title: "Integrations",
      body: "Your tools, talking to each other.",
      visual: { kind: "flow", from: ["Your system"], to: ["Tally", "WhatsApp", "Razorpay"] },
    },
    {
      title: "Approvals",
      body: "Hand-offs that move on their own.",
      visual: { kind: "notice", icon: "check", title: "PO-77 needs your yes", note: "Over the spending limit", status: "Approve" },
    },
    {
      title: "Moving old data",
      body: "Checked before you switch over.",
      visual: { kind: "scan", source: "Old spreadsheet", fields: ["Products", "Prices", "Customers"] },
    },
  ],
  faq: [
    {
      q: "Is it more expensive than buying an app?",
      a: "At the start, often yes. But you stop paying for workarounds and extra seats. If an existing app is the better choice, we will say so.",
    },
    {
      q: "Can you work with our existing system?",
      a: "Yes. We connect to it, or replace it one piece at a time while it keeps running.",
    },
    commonFaq.cost,
  ],
} as const satisfies Service;
