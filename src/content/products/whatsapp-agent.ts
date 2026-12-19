import { commonFaq } from "@/content/common-faq";
import type { Product } from "@/content/types";

export const whatsappAgent = {
  kind: "product",
  slug: "whatsapp-agent",
  name: "Chat OS",
  icon: "whatsapp",
  screen: "whatsapp",
  short: "Checks stock, sends quotes, books orders and raises GST invoices, right in the chat.",
  meta: {
    title: "Chat OS: WhatsApp orders, stock and invoices",
    description: "A WhatsApp assistant built for your business. It checks your stock, sends a quote at each dealer's rate, books the order and raises the GST invoice in the chat.",
  },
  hero: {
    heading: "Your sales, stock and invoices,",
    accent: "run on WhatsApp.",
    lede: "We build a WhatsApp assistant joined to your stock, price lists and billing.",
  },
  workspace: {
    nav: [
      { icon: "chat", label: "Chats" },
      { icon: "document", label: "Quotes" },
      { icon: "cart", label: "Orders" },
      { icon: "rupee", label: "Invoices" },
      { icon: "users", label: "Needs a person" },
    ],
    title: "Today's orders",
    sub: "Chat OS does the paperwork. You step in when it asks.",
    stats: [
      { label: "Chats today", value: "36" },
      { label: "Orders booked", value: "14" },
      { label: "Waiting for you", value: "3" },
    ],
    list: {
      label: "Chats",
      meta: "Newest first",
      rows: [
        {
          who: "SE",
          title: "Sharma Electricals · 40 LED panels",
          note: "Asks for a rate below their price list",
          tag: { label: "Needs you", tone: "brand" },
          action: "Approve",
        },
        {
          who: "GT",
          title: "Gupta Traders · 200 m of 1.5 mm wire",
          note: "In stock · quote Q-218 sent",
          tag: { label: "Quoted", tone: "line" },
          action: "View quote",
        },
        {
          who: "KE",
          title: "Kapoor Enterprises · said yes to Q-214",
          note: "Order SO-311 booked",
          tag: { label: "Ordered", tone: "ink" },
          action: "Open order",
        },
        {
          who: "MD",
          title: "Mehta Distributors · invoice for SO-309",
          note: "INV-0907 · GST added · sent",
          tag: { label: "Invoiced", tone: "line" },
          action: "View invoice",
        },
        {
          who: "AB",
          title: "Arora Builders · a damaged box",
          note: "Complaint · needs a person",
          tag: { label: "Needs you", tone: "brand" },
          action: "Reply",
        },
      ],
    },
    panels: [
      {
        kind: "chat",
        label: "Chat with Gupta Traders",
        messages: [
          { from: "them", text: "Do you have 200 m of 1.5 mm wire?" },
          { from: "us", text: "Yes, it is in stock. Quote Q-218 at your rate is attached." },
          { from: "them", text: "OK, book it." },
        ],
      },
      {
        kind: "status",
        label: "Paperwork",
        items: [
          { title: "INV-0907", note: "Mehta Distributors", status: "Sent", tone: "ink" },
          { title: "INV-0908", note: "Kapoor Enterprises · on dispatch", status: "Draft", tone: "line" },
          { title: "Special rate", note: "Sharma Electricals", status: "Waiting for your OK", tone: "brand" },
        ],
      },
    ],
    toast: "Rate approved. Quote sent to Sharma Electricals",
  },
  inside: [
    {
      title: "Checks real stock",
      body: "Before it says yes.",
      visual: { kind: "chat", ask: "Do you have 200 m of 1.5 mm wire?", reply: "Yes, it is in stock. Shall I send a quote at your rate?" },
    },
    {
      title: "Quotes at their rate",
      body: "From each dealer's own price list.",
      visual: { kind: "scan", source: "Gupta Traders · price list", fields: ["Item", "Quantity", "Their rate", "GST"] },
    },
    {
      title: "Takes the order",
      body: "They say yes, and it is booked.",
      visual: { kind: "track", stages: ["Quote sent", "Dealer says yes", "Order booked"] },
    },
    {
      title: "Raises the GST invoice",
      body: "Made in your billing, sent in the chat.",
      visual: { kind: "notice", icon: "document", title: "INV-0910 · Gupta Traders", note: "GST added · sent on WhatsApp", status: "Sent" },
    },
    {
      title: "One board for your team",
      body: "Every chat, quote, order and invoice.",
      visual: { kind: "flow", from: ["Chats", "Quotes", "Orders", "Invoices"], to: ["One board"] },
    },
    {
      title: "Asks a person",
      body: "For special rates, big orders and complaints.",
      visual: { kind: "guard", allow: ["Rate from their price list", "Stock from your records"], block: "A discount nobody approved" },
    },
  ],
  proof: ["whatsapp-assistant"],
  faq: [
    commonFaq.madeForYou,
    {
      q: "Can it work with Tally?",
      a: "Yes, that is the main job of the setup. We join it to the records you already keep, such as Tally, other billing software or a spreadsheet.",
    },
    {
      q: "What if it gets something wrong?",
      a: "It only uses your records, and says when it is not sure. At the start your team checks every quote before it is sent.",
    },
    commonFaq.cost,
  ],
} as const satisfies Product;
