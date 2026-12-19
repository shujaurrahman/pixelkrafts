import { commonFaq } from "@/content/common-faq";
import type { Product } from "@/content/types";

export const teamAssistant = {
  kind: "product",
  slug: "team-assistant",
  name: "Team Brain",
  icon: "book",
  screen: "assistant",
  short: "Your team asks a question in plain words and gets the answer, with its source.",
  meta: {
    title: "Team Brain: private AI assistant for company records",
    description: "A private AI assistant built on your own records. Your team asks in plain words and gets the answer, with a link to where it came from.",
  },
  hero: {
    heading: "Ask your business anything.",
    accent: "Get answers with proof.",
    lede: "We build a private assistant that reads your orders, products and invoices, and answers your team.",
  },
  workspace: {
    nav: [
      { icon: "chat", label: "Ask" },
      { icon: "document", label: "Sources" },
      { icon: "clock", label: "History" },
      { icon: "lock", label: "Access" },
      { icon: "plug", label: "Connected" },
    ],
    title: "Ask anything",
    sub: "Answers from your own records, with the source.",
    stats: [
      { label: "Asked today", value: "37" },
      { label: "Your role", value: "Sales" },
      { label: "AI models ready", value: "3" },
    ],
    list: {
      label: "Recent questions",
      meta: "Your team",
      rows: [
        {
          who: "PR",
          title: "Which Pune orders are still unpaid?",
          note: "3 orders · from Orders and Invoices",
          tag: { label: "Sourced", tone: "brand" },
          action: "See sources",
        },
        {
          who: "KS",
          title: "Who supplies our steel frames?",
          note: "Steelworks · from Purchase orders",
          tag: { label: "Sourced", tone: "brand" },
          action: "Open",
        },
        {
          who: "RM",
          title: "What did Nova Interiors order last?",
          note: "Quote Q-1042 · from Quotes",
          tag: { label: "Sourced", tone: "brand" },
          action: "Open",
        },
        {
          who: "DV",
          title: "What is Amit's salary?",
          note: "HR records are not shared with Sales",
          tag: { label: "Not your role", tone: "ink" },
          action: "Why?",
        },
        {
          who: "SP",
          title: "What is our refund rule for tiles?",
          note: "Not in your records, so it said so",
          tag: { label: "Not found", tone: "line" },
          action: "Add it",
        },
      ],
    },
    panels: [
      {
        kind: "chat",
        label: "Answer",
        messages: [
          { from: "them", text: "Which Pune orders are still unpaid?" },
          { from: "us", text: "Three: SO-298, SO-305 and SO-311, worth ₹46,200 in all." },
        ],
        sources: ["Orders", "Invoices"],
      },
      {
        kind: "status",
        label: "Connected",
        items: [
          { title: "Business OS", note: "Orders, invoices, stock", status: "Read-only", tone: "line" },
          { title: "Price list", note: "Google Sheet", status: "Read-only", tone: "line" },
          { title: "HR files", note: "Not shared with Sales", status: "Locked", tone: "ink" },
        ],
      },
    ],
    toast: "3 sources opened",
  },
  inside: [
    {
      title: "Plain-word questions",
      body: "Ask it like a colleague.",
      visual: { kind: "chat", ask: "Which Pune orders are unpaid?", reply: "Three: SO-298, SO-305 and SO-311." },
    },
    {
      title: "Answers with proof",
      body: "Each one links to the record.",
      visual: { kind: "scan", source: "Sources for this answer", fields: ["SO-298", "INV-571", "INV-588"] },
    },
    {
      title: "The right access",
      body: "Sales sees sales. Accounts sees accounts.",
      visual: { kind: "guard", allow: ["Sales sees orders", "Accounts sees invoices"], block: "Sales opens salaries" },
    },
    {
      title: "Your data stays yours",
      body: "Never used to train public AI.",
      visual: { kind: "notice", icon: "lock", title: "Stays in your account", note: "Not used to train public AI", status: "Private" },
    },
    {
      title: "A backup AI",
      body: "If one is slow, another answers.",
      visual: { kind: "failover", ask: "Your question", first: "Gemini", second: "OpenAI GPT" },
    },
    {
      title: "Inside your tools",
      body: "In your ERP, your CRM or a chat window.",
      visual: { kind: "flow", from: ["Team Brain"], to: ["Your ERP", "Your CRM", "Chat window"] },
    },
  ],
  proof: ["material-matters"],
  faq: [
    commonFaq.madeForYou,
    {
      q: "Will our data be used to train ChatGPT?",
      a: "No. We use business AI plans where your data is not used for training, and it reads only what you allow.",
    },
    {
      q: "What if it does not know?",
      a: "It says so. It answers only from your records and shows the source, so it does not guess.",
    },
    commonFaq.cost,
  ],
} as const satisfies Product;
