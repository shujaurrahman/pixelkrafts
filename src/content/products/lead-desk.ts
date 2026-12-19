import { commonFaq } from "@/content/common-faq";
import type { Product } from "@/content/types";

export const leadDesk = {
  kind: "product",
  slug: "lead-desk",
  name: "Lead OS",
  icon: "inbox",
  screen: "leads",
  short: "Every enquiry from email, chat and calls in one list, typed in by AI.",
  meta: {
    title: "Lead OS: AI lead inbox and lead management CRM",
    description: "An AI lead inbox built for your sales team. AI reads every email, chat and voice message and fills in the lead, so no enquiry is lost.",
  },
  hero: {
    heading: "Never lose a lead again.",
    accent: "AI does the typing.",
    lede: "We build one list for every enquiry. AI reads each message and fills in the details, so your team just follows up.",
  },
  workspace: {
    nav: [
      { icon: "inbox", label: "All leads" },
      { icon: "users", label: "My leads" },
      { icon: "clock", label: "Follow-ups" },
      { icon: "building", label: "Brands" },
      { icon: "chart", label: "Reports" },
    ],
    title: "New leads",
    sub: "AI filled in the details. Your team follows up.",
    stats: [
      { label: "New today", value: "14" },
      { label: "Follow-ups due", value: "6" },
      { label: "Quotes sent", value: "3" },
    ],
    list: {
      label: "Leads",
      meta: "Newest first",
      rows: [
        {
          who: "AK",
          title: "Ahmed Khan · Nova Interiors",
          note: "Email · wants 40 office chairs",
          tag: { label: "New", tone: "brand" },
          action: "Call",
        },
        {
          who: "RM",
          title: "Riya Mehta",
          note: "Voice note · kitchen tiles, Pune",
          tag: { label: "Contacted", tone: "line" },
          action: "Open",
        },
        {
          who: "KS",
          title: "Karan Shah",
          note: "Web form · price for 12 doors",
          tag: { label: "Quote sent", tone: "ink" },
          action: "Follow up",
        },
        {
          who: "SP",
          title: "Sana Patel",
          note: "WhatsApp · oak flooring sample",
          tag: { label: "New", tone: "brand" },
          action: "Open",
        },
        {
          who: "DV",
          title: "Dev Verma",
          note: "Email · same order as March",
          tag: { label: "Contacted", tone: "line" },
          action: "Open",
        },
      ],
    },
    panels: [
      {
        kind: "bars",
        label: "Where today's leads came from",
        items: [
          { label: "Email", value: 100, text: "6" },
          { label: "WhatsApp", value: 83, text: "5" },
          { label: "Voice notes", value: 33, text: "2" },
          { label: "Web form", value: 17, text: "1" },
        ],
      },
      {
        kind: "status",
        label: "Reminders",
        items: [
          { title: "Call Karan Shah", note: "Quote sent 2 days ago", status: "Today", tone: "brand" },
          { title: "Send Riya a price", note: "Asked on Monday", status: "Tomorrow", tone: "line" },
          { title: "Check in with Dev", note: "Reorder due", status: "Friday", tone: "line" },
        ],
      },
    ],
    toast: "Ahmed moved to Contacted",
  },
  inside: [
    {
      title: "AI fills in the lead",
      body: "From the message itself.",
      visual: { kind: "scan", source: "Email from Ahmed Khan", fields: ["Name", "Phone", "40 chairs", "Dubai"] },
    },
    {
      title: "One list for everything",
      body: "Email, forms, chat and voice notes.",
      visual: { kind: "flow", from: ["Email", "WhatsApp", "Voice note", "Web form"], to: ["One list"] },
    },
    {
      title: "A person and a stage",
      body: "From new to won.",
      visual: { kind: "track", stages: ["New", "Contacted", "Quote sent"] },
    },
    {
      title: "Reminders",
      body: "So no one has to remember to call back.",
      visual: { kind: "notice", icon: "clock", title: "Call Karan Shah today", note: "Quote sent 2 days ago", status: "Reminder" },
    },
    {
      title: "Many brands, one desk",
      body: "Run branches from the same screen.",
      visual: { kind: "grid", label: "Brands on this desk", items: ["Oakline", "Tilecraft", "Brightlamp"], picked: 1 },
    },
    {
      title: "A backup AI",
      body: "If one stops, another takes over.",
      visual: { kind: "failover", ask: "New email", first: "Gemini", second: "Hugging Face" },
    },
  ],
  proof: ["enquires-crm"],
  faq: [
    commonFaq.madeForYou,
    {
      q: "Can it work with the CRM we already have?",
      a: "Often, yes. It can fill in your existing CRM if that CRM accepts data from other tools.",
    },
    {
      q: "What if the AI reads a message wrong?",
      a: "Your team can edit any field, and we test it on your real enquiries before launch.",
    },
    commonFaq.cost,
  ],
} as const satisfies Product;
