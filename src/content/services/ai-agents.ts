import { commonFaq } from "@/content/common-faq";
import type { Service } from "@/content/types";

export const aiAgents = {
  kind: "service",
  slug: "ai-agents",
  name: "AI agents & automation",
  icon: "spark",
  screen: "agents",
  short: "AI helpers that do repeat work inside your tools, and ask a person before anything risky.",
  meta: {
    title: "AI agent development company in India",
    description:
      "AI agents that answer customers, enter data and chase follow-ups inside your CRM, inbox and WhatsApp. They ask a person before anything risky.",
  },
  hero: {
    heading: "Hand the boring work to AI.",
    accent: "Keep the decisions.",
    lede: "AI helpers that reply, type and follow up inside the tools you already use.",
  },
  inside: [
    {
      title: "Answer customers",
      body: "On WhatsApp, chat or email.",
      visual: { kind: "chat", ask: "Can I return these shoes?", reply: "Yes, within 7 days. Shall I book the pickup?" },
    },
    {
      title: "Type in the data",
      body: "From emails, forms and voice notes.",
      visual: { kind: "scan", source: "Email from a customer", fields: ["Name", "Phone", "Order", "Due date"] },
    },
    {
      title: "Chase follow-ups",
      body: "Leads, payments and approvals.",
      visual: { kind: "notice", icon: "clock", title: "Invoice 214 is 5 days late", note: "Reminder ready to send", status: "Drafted" },
    },
    {
      title: "Find answers for your team",
      body: "From your own files, with the source.",
      visual: { kind: "flow", from: ["Policies", "Price lists", "Manuals"], to: ["One answer"] },
    },
    {
      title: "Wait for a person",
      body: "Risky steps need a yes first.",
      visual: { kind: "guard", allow: ["Reply to a question", "Fill in a record"], block: "Send money without a yes" },
    },
    {
      title: "Keep running",
      body: "If one AI stops, another takes over.",
      visual: { kind: "failover", ask: "New message", first: "OpenAI", second: "Gemini" },
    },
  ],
  faq: [
    {
      q: "What is an AI agent?",
      a: "Software that reads a message or a record, decides the next step and does it inside your tools. It can reply, fill in a form or send a reminder.",
    },
    {
      q: "What if it makes a mistake?",
      a: "It does only what you allow, asks a person before risky steps and logs everything. You can pause it at any time.",
    },
    commonFaq.cost,
  ],
} as const satisfies Service;
