import type { Offering } from "@/content/types";
import { commonFaq } from "@/content/products/shared";

export const aiAgents = {
  kind: "service",
  slug: "ai-agents",
  name: "AI agents & automation",
  icon: "spark",
  short: "AI helpers that do repeat work inside your tools, and ask a person before anything risky.",
  meta: {
    title: "AI agent development company in India",
    description:
      "AI agents that answer customers, enter data and chase follow-ups inside your CRM, inbox and WhatsApp. They ask a person before anything risky.",
  },
  hero: {
    eyebrow: "Service",
    heading: "Hand the boring work to AI.",
    accent: "Keep the decisions.",
    lede: "We build AI agents that answer customers, type in data and chase follow-ups inside the tools you already use. They ask a person before doing anything risky.",
  },
  screen: "agents",
  problem: {
    heading: "Sound familiar?",
    items: [
      {
        title: "Your team copies and pastes all day",
        body: "From email to spreadsheet to CRM. Skilled people spend hours on typing.",
      },
      {
        title: "Follow-ups depend on memory",
        body: "Reminders and approvals sit in inboxes until someone notices, often too late.",
      },
      {
        title: "Your AI test never went live",
        body: "The demo looked great. Nobody trusts it with real customers yet.",
      },
    ],
  },
  plain: {
    heading: "In plain words",
    body: "An AI agent is a digital helper with one clear job, like \"read every new enquiry and add it to our list\". It does that job all day without getting tired. You decide what it may do on its own and what it must ask a person about first.",
    points: [
      "One clear job per agent, so it is easy to trust",
      "Works inside your email, CRM, WhatsApp or ERP",
      "Asks a person before anything risky, like refunds",
      "Keeps a record of every action, so you can check it",
    ],
  },
  ships: {
    heading: "What we build",
    items: [
      { icon: "chat", title: "Customer chat agents", body: "Answer questions on WhatsApp, chat or email from your own documents." },
      { icon: "inbox", title: "Data-entry agents", body: "Read emails, forms and voice notes, then fill in your records." },
      { icon: "clock", title: "Follow-up agents", body: "Chase leads, payments and approvals at the right time." },
      { icon: "book", title: "Knowledge assistants", body: "Answer your team's questions from your files, with sources." },
      { icon: "shield", title: "Human approval steps", body: "Risky actions wait for a person to say yes." },
      { icon: "repeat", title: "Backup AI models", body: "If one AI provider fails, another takes over." },
    ],
  },
  steps: {
    heading: "How we build it",
    lede: "One agent, one job, live in as little as 7 days.",
    items: [
      { when: "Day 1", title: "Agree the job and its limits", body: "One task, what a good result looks like, and what it may do alone." },
      { when: "Days 2–5", title: "Connect and build", body: "We plug it into your tools and test it on your real examples." },
      { when: "Day 6", title: "Try it with your team", body: "Your team watches it work and corrects anything that is off." },
      { when: "Day 7", title: "Go live and hand over", body: "It starts work, with logs and a pause button in your hands." },
    ],
  },
  worksWith: ["OpenAI", "Gemini", "DeepSeek", "Hugging Face", "WhatsApp Cloud API", "Your CRM and inbox"],
  proof: ["enquires-crm", "whatsapp-assistant", "material-matters"],
  faq: [
    {
      q: "What is an AI agent?",
      a: "An AI agent is software that reads a message or a record, decides the next step and does it inside your tools: it replies, fills in a form or sends a reminder. Ours follow your rules and ask a person before anything risky.",
    },
    {
      q: "Will an AI agent replace my staff?",
      a: "No. It takes the repeat typing and chasing off their plate, so they can spend time on customers and decisions.",
    },
    {
      q: "What if the agent makes a mistake?",
      a: "It only does what you allow, asks a person before risky actions, and logs everything. You can pause it at any time.",
    },
    {
      q: "Which AI model do you use?",
      a: "The one that fits the job and your budget, such as OpenAI, Gemini or DeepSeek. We often add a second model as a backup.",
    },
    {
      q: "Do you build AI agents only for companies in India?",
      a: "No. We are an AI agent development company in India, with offices in New Delhi and Ludhiana and one in Saint John, Canada. We work with clients in India, the UAE, Canada and the US.",
      link: { label: "See our offices", href: "/locations" },
    },
    commonFaq.cost,
    commonFaq.ownership,
  ],
  related: ["whatsapp-agent", "voice-agent", "team-assistant"],
} as const satisfies Offering;
