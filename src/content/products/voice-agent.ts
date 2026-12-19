import { commonFaq } from "@/content/common-faq";
import type { Product } from "@/content/types";

export const voiceAgent = {
  kind: "product",
  slug: "voice-agent",
  name: "Voice OS",
  icon: "call",
  screen: "voice",
  short: "Picks up every call day and night, books visits and sends you a note of each one.",
  meta: {
    title: "Voice OS: AI phone receptionist and voice agent",
    description: "An AI phone receptionist built for your business. It answers calls day and night in Hindi, English and more, books visits and passes hard calls to your team.",
  },
  hero: {
    heading: "Answer every phone call.",
    accent: "Even after closing time.",
    lede: "We build an AI receptionist that talks in your customers' language, on the number they already call.",
  },
  workspace: {
    nav: [
      { icon: "call", label: "Calls" },
      { icon: "users", label: "Call back" },
      { icon: "clock", label: "Bookings" },
      { icon: "book", label: "Your facts" },
      { icon: "chart", label: "Reports" },
    ],
    title: "Today's calls",
    sub: "The agent answers. You call back when it asks.",
    stats: [
      { label: "Calls today", value: "36" },
      { label: "Handled by the agent", value: "33" },
      { label: "Call back", value: "3" },
    ],
    list: {
      label: "Calls",
      meta: "Newest first",
      rows: [
        {
          who: "VK",
          title: "Vikram · price for braces",
          note: "Needs a check-up first",
          tag: { label: "Call back", tone: "brand" },
          action: "Call back",
        },
        {
          who: "NS",
          title: "Neha · book a cleaning",
          note: "Booked for Friday, 6 p.m.",
          tag: { label: "Booked", tone: "line" },
          action: "Read note",
        },
        {
          who: "FK",
          title: "Fatima · move my visit",
          note: "Moved to Monday, 11 a.m.",
          tag: { label: "Booked", tone: "line" },
          action: "Read note",
        },
        {
          who: "RJ",
          title: "Rohit · a question about a bill",
          note: "Passed to Pooja at the front desk",
          tag: { label: "With your team", tone: "ink" },
          action: "Open",
        },
        {
          who: "··",
          title: "Unknown number · open on Sunday?",
          note: "Answered from your hours",
          tag: { label: "Answered", tone: "line" },
          action: "Read note",
        },
      ],
    },
    panels: [
      {
        kind: "chat",
        label: "Call with Vikram",
        messages: [
          { from: "them", text: "How much do braces cost?" },
          { from: "us", text: "The price depends on a check-up. I have asked the clinic to call you back today." },
          { from: "them", text: "Okay, thank you." },
        ],
      },
      {
        kind: "status",
        label: "Bookings",
        items: [
          { title: "Neha · cleaning", note: "Friday, 6 p.m.", status: "Booked", tone: "ink" },
          { title: "Fatima · check-up", note: "Monday, 11 a.m.", status: "Moved", tone: "line" },
          { title: "Vikram · braces", note: "Waiting for a call back", status: "Call back", tone: "brand" },
        ],
      },
    ],
    toast: "Call back added for Vikram",
  },
  inside: [
    {
      title: "Picks up every call",
      body: "Day or night, on your own number.",
      visual: { kind: "notice", icon: "call", title: "Incoming call", note: "9:40 p.m. · after closing time", status: "Answered" },
    },
    {
      title: "Speaks their language",
      body: "Hindi, English or another you choose.",
      visual: { kind: "grid", label: "Languages on this line", items: ["English", "Hindi", "Marathi"], picked: 1 },
    },
    {
      title: "Books the visit",
      body: "Finds a free slot in your diary.",
      visual: { kind: "track", stages: ["Caller asks", "Free slot found", "Visit booked"] },
    },
    {
      title: "Passes calls to a person",
      body: "With a note of what was said.",
      visual: { kind: "chat", ask: "Can I talk to someone about my bill?", reply: "Of course. I am passing you to Pooja now, with a note of what you asked." },
    },
    {
      title: "Writes up every call",
      body: "Sent to WhatsApp, email or your CRM.",
      visual: { kind: "scan", source: "Call with Neha · 2 min", fields: ["Name", "Reason", "Booked slot", "Call back?"] },
    },
    {
      title: "Never makes things up",
      body: "It answers only from your facts.",
      visual: { kind: "guard", allow: ["Price from your list", "Slot from your diary"], block: "A made-up discount" },
    },
  ],
  faq: [
    commonFaq.madeForYou,
    {
      q: "Will callers know it is an AI?",
      a: "Yes, we recommend it says so when it picks up. Callers can ask for a person at any time.",
    },
    {
      q: "Do we need a new phone number?",
      a: "No. Calls can be forwarded from the number you already have.",
    },
    commonFaq.cost,
  ],
} as const satisfies Product;
