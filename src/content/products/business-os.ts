import { commonFaq } from "@/content/common-faq";
import type { Product } from "@/content/types";

export const businessOs = {
  kind: "product",
  slug: "business-os",
  name: "Business OS",
  icon: "layers",
  screen: "erp",
  short: "Quotes, orders, stock, invoices and payments in one system your whole team uses.",
  meta: {
    title: "Business OS: quotes-to-invoices system and ERP with GST",
    description: "A private quotes-to-invoices system built around your business: one catalogue, GST invoices, purchase orders and verified payments on one screen.",
  },
  hero: {
    heading: "Run your whole business.",
    accent: "From one screen.",
    lede: "We build one system for quotes, orders, stock, invoices and payments, shaped around how you already work.",
  },
  workspace: {
    nav: [
      { icon: "document", label: "Quotes" },
      { icon: "cart", label: "Orders" },
      { icon: "database", label: "Stock" },
      { icon: "rupee", label: "Invoices" },
      { icon: "truck", label: "Purchases" },
    ],
    title: "Waiting on you",
    sub: "Quotes, orders and payments that need a person.",
    stats: [
      { label: "Open quotes", value: "7" },
      { label: "Orders to pack", value: "4" },
      { label: "Payments to check", value: "2" },
    ],
    list: {
      label: "Needs a person",
      meta: "Oldest first",
      rows: [
        {
          who: "NI",
          title: "Quote Q-1042 · Nova Interiors",
          note: "40 chairs · an 8% discount needs your OK",
          tag: { label: "Needs OK", tone: "brand" },
          action: "Approve",
        },
        {
          who: "RM",
          title: "Order SO-311 · Riya Mehta",
          note: "Paid by UPI · ready to pack",
          tag: { label: "Paid", tone: "ink" },
          action: "Pack",
        },
        {
          who: "KS",
          title: "Invoice INV-588 · Karan Shah",
          note: "GST invoice made from the order",
          tag: { label: "Sent", tone: "line" },
          action: "View",
        },
        {
          who: "ST",
          title: "Purchase order PO-77 · Steelworks",
          note: "120 steel frames · arriving Thursday",
          tag: { label: "On the way", tone: "line" },
          action: "Track",
        },
        {
          who: "DV",
          title: "Payment ₹18,400 · Dev Verma",
          note: "Matching it to an invoice",
          tag: { label: "Checking", tone: "brand" },
          action: "Check",
        },
      ],
    },
    panels: [
      {
        kind: "bars",
        label: "Stock · lowest first",
        items: [
          { label: "Office chair", value: 18, text: "9 left" },
          { label: "Oak shelf", value: 44, text: "22 left" },
          { label: "Desk lamp", value: 92, text: "46 left" },
        ],
      },
      {
        kind: "status",
        label: "Approvals",
        items: [
          { title: "Discount over 5%", note: "Q-1042 · Nova Interiors", status: "Waiting", tone: "brand" },
          { title: "New vendor", note: "Steelworks · bank details", status: "Checked", tone: "ink" },
          { title: "Price change", note: "Oak shelf · ₹4,200", status: "Approved", tone: "line" },
        ],
      },
    ],
    toast: "Q-1042 approved. Order created.",
  },
  inside: [
    {
      title: "Quotes in minutes",
      body: "Pick products, send a clean PDF.",
      visual: {
        kind: "grid",
        label: "Quote Q-1042",
        items: ["Office chair × 40", "Desk lamp × 40", "8% off", "PDF ready"],
        picked: 4,
      },
    },
    {
      title: "GST invoices",
      body: "Made from the order, not typed again.",
      visual: { kind: "scan", source: "Order SO-311", fields: ["Customer", "Items", "GST 18%", "Total"] },
    },
    {
      title: "Purchase orders",
      body: "See what is on the way.",
      visual: { kind: "notice", icon: "truck", title: "PO-77 · 120 steel frames", note: "Arriving Thursday", status: "On the way" },
    },
    {
      title: "One catalogue",
      body: "The same price and photo for every team.",
      visual: { kind: "flow", from: ["One catalogue"], to: ["Sales", "Warehouse", "Accounts"] },
    },
    {
      title: "Checked payments",
      body: "Confirmed before an order is marked paid.",
      visual: { kind: "track", stages: ["Customer pays", "Bank confirms", "Marked paid"] },
    },
    {
      title: "The right access",
      body: "Each person sees only what they need.",
      visual: { kind: "guard", allow: ["Sales: quotes and orders", "Accounts: invoices"], block: "Sales: bank details" },
    },
  ],
  proof: ["material-matters"],
  faq: [
    commonFaq.madeForYou,
    {
      q: "How is it different from Tally or Zoho?",
      a: "Those ask your team to work their way. This is built around your way, and it can send data to the tools you keep.",
    },
    {
      q: "Can you move our old data in?",
      a: "Yes. We move products, prices and customers from your spreadsheets or old system, and check them with you before switching over.",
    },
    commonFaq.cost,
  ],
} as const satisfies Product;
