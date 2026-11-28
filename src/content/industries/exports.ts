import photo from "@/assets/industries/exports.webp";
import { commonFaq } from "@/content/products/shared";
import { offeringLink } from "./shared";
import type { Industry } from "./types";

export const exportsTrade: Industry = {
  slug: "exports",
  label: "Exports & trade",
  icon: "globe",
  short: "A site buyers trust, and replies while you sleep",
  meta: {
    title: "Software for exporters and traders",
    description:
      "A catalogue website overseas buyers trust, a WhatsApp agent that replies across time zones, and help getting named when buyers ask AI for suppliers.",
  },
  photo: {
    image: photo,
    alt: "Cargo cranes over stacked shipping containers at a port, seen across blue water.",
    focus: "50% 55%",
  },
  hero: {
    heading: "Software for exporters and traders.",
    accent: "A website buyers trust, and replies while you sleep.",
    lede: "A catalogue with the specs, packing and terms buyers look for, a WhatsApp agent that replies at any hour, and pages AI assistants can find when buyers ask for suppliers.",
  },
  problems: {
    heading: "Where export deals slip",
    items: [
      {
        icon: "globe",
        title: "Judged by your website",
        body: "Buyers abroad decide in minutes whether you look real.",
        fix: "A catalogue with specs, packing and terms.",
      },
      {
        icon: "clock",
        title: "Time zones slow replies",
        body: "A buyer writes at night, and waits a day for an answer.",
        fix: "A WhatsApp agent replies at any hour.",
      },
      {
        icon: "ai-search",
        title: "Not on AI shortlists",
        body: "Buyers ask AI for suppliers, and other names come up.",
        fix: "Pages AI can read and cite, tracked monthly.",
      },
      {
        icon: "document",
        title: "Quotes lost in long threads",
        body: "Price requests get buried in chats and emails.",
        fix: "Hard questions handed over with the full chat.",
      },
    ],
  },
  build: [
    { slug: "web-platforms", why: "A catalogue site with specs, packing and shipping terms, and a quote request on every product." },
    { slug: "whatsapp-agent", why: "Replies to buyers in any time zone from your price list, and hands quotes to your team." },
    { slug: "ai-visibility", why: "Shows when AI assistants name you as a supplier, and what to fix when they don't." },
  ],
  day: {
    heading: "A buyer abroad, while you sleep.",
    lede: "A normal night once it all works together. Names, products and prices are made up.",
    steps: [
      {
        time: "02:10",
        icon: "ai-search",
        title: "A buyer asks AI for suppliers",
        sample: "Turmeric exporters in India?",
        by: "ai-visibility",
      },
      {
        time: "02:14",
        icon: "browser",
        title: "Reads your catalogue",
        sample: "Specs · packing · shipping terms",
        by: "web-platforms",
      },
      {
        time: "02:20",
        icon: "whatsapp",
        title: "Asks for a price on WhatsApp",
        sample: "Price for one container to Dubai?",
        reply: "Our team will send a quote by 10 am IST.",
        by: "whatsapp-agent",
      },
      {
        time: "09:00",
        icon: "users",
        title: "Your team picks it up",
        sample: "Full chat history · buyer details",
        by: "whatsapp-agent",
      },
      { time: "10:00", icon: "document", title: "The quote goes out", sample: "Quote sent on WhatsApp", by: "whatsapp-agent" },
    ],
  },
  cases: ["jk-global-trade", "whatsapp-assistant", "gler"],
  sectors: ["Agriculture & exports"],
  faq: {
    heading: "Questions exporters ask",
    items: [
      {
        q: "Can the website be in more than one language?",
        a: "Yes. We built the GLER brand site in English and Russian, with each language at its own address.",
      },
      {
        q: "Will the WhatsApp agent make up prices?",
        a: "No. It only answers from your documents and says when it does not know. Price requests it cannot answer go to your team with the full chat.",
        link: offeringLink("whatsapp-agent"),
      },
      {
        q: "Can you make sure AI tools name us?",
        a: "No one can promise that. We make your pages easy for AI to read and cite, check the answers every month, and show you what changed.",
        link: offeringLink("ai-visibility"),
      },
      commonFaq.cost,
    ],
  },
  problem: "Overseas buyers judge you by your website, and replies across time zones are slow.",
  first: "A clear, trusted website for global buyers, and an agent that replies on WhatsApp while you sleep.",
};
