import photo from "@/assets/industries/retail.webp";
import { commonFaq } from "@/content/products/shared";
import { offeringLink } from "./shared";
import type { Industry } from "./types";

export const retail: Industry = {
  slug: "retail",
  label: "Retail & e-commerce",
  icon: "bag",
  short: "Stores, cart reminders and WhatsApp help",
  meta: {
    title: "Software for retail and e-commerce",
    description:
      "Online stores with payments, shipping and cart reminders, a WhatsApp agent that answers shoppers, and help getting named by AI search. See what we would build first.",
  },
  photo: {
    image: photo,
    alt: "Two shopkeepers in a fabric shop, shelves stacked with colourful folded saris, one holding up a pink sari.",
    focus: "50% 40%",
  },
  hero: {
    heading: "Software for retail and e-commerce.",
    accent: "Sell online, answer on WhatsApp, get named by AI.",
    lede: "An online store with payments and shipping built in, a WhatsApp agent that answers shoppers from your own price list, and pages AI assistants can read and recommend.",
  },
  problems: {
    heading: "Where shops lose sales",
    items: [
      {
        icon: "cart",
        title: "Carts left behind",
        body: "Shoppers add items, then leave without paying.",
        fix: "Reminder emails bring them back to pay.",
      },
      {
        icon: "chat",
        title: "The same questions all day",
        body: "Size, delivery and returns, asked again and again.",
        fix: "A WhatsApp agent answers from your own policies.",
      },
      {
        icon: "ai-search",
        title: "Competitors named first",
        body: "Shoppers ask AI where to buy, and other shops come up.",
        fix: "Pages AI can read, checked every month.",
      },
      {
        icon: "truck",
        title: "Shipping done by hand",
        body: "Labels, couriers and tracking juggled across apps.",
        fix: "Labels and tracking from one admin.",
      },
    ],
  },
  build: [
    { slug: "store-engine", why: "Your own store with UPI and card payments, shipping labels and cart reminders." },
    {
      slug: "whatsapp-agent",
      why: "Answers size, delivery and returns questions day and night, and hands hard chats to your team.",
    },
    { slug: "ai-visibility", why: "Shows when AI assistants name your shop, and what to fix when they don't." },
  ],
  day: {
    heading: "One order, from question to doorstep.",
    lede: "A normal day once it all works together. Names, times and orders are made up.",
    steps: [
      {
        time: "08:40",
        icon: "ai-search",
        title: "A shopper asks AI where to buy",
        sample: "Where can I buy cotton kurtas online?",
        by: "ai-visibility",
      },
      {
        time: "09:12",
        icon: "whatsapp",
        title: "Asks on WhatsApp, answered at once",
        sample: "Do you deliver to Pune?",
        reply: "Yes, in 3 to 5 days.",
        by: "whatsapp-agent",
      },
      { time: "09:20", icon: "cart", title: "Pays on your store", sample: "Order #1042 · ₹2,450 · UPI", by: "store-engine" },
      { time: "11:30", icon: "truck", title: "Packed and shipped", sample: "Label printed · tracking sent", by: "store-engine" },
      {
        time: "21:40",
        icon: "mail",
        title: "Another shopper gets a cart reminder",
        sample: "You left 2 items in your cart",
        by: "store-engine",
      },
    ],
  },
  cases: ["powertrack", "material-matters-estore", "zivaana"],
  sectors: ["Fashion & jewellery", "Gifts & handicrafts", "Food & grocery"],
  faq: {
    heading: "Questions shop owners ask",
    items: [
      {
        q: "Do I have to leave Shopify or the marketplaces?",
        a: "No. You can keep selling on marketplaces and add your own store beside them. If Shopify alone fits your shop better, we tell you so.",
      },
      {
        q: "Can the WhatsApp agent work without a new website?",
        a: "Yes. It runs on your own WhatsApp Business number and answers from the price list and policies you give it.",
        link: offeringLink("whatsapp-agent"),
      },
      {
        q: "Does the store make GST invoices?",
        a: "Not on its own. GST invoices come from our quote-to-cash system, which can run beside the store, as it does for Material Matters.",
        link: offeringLink("business-os"),
      },
      commonFaq.cost,
    ],
  },
  problem: "Shoppers leave carts behind, ask the same questions on WhatsApp, and find your competitors first.",
  first: "A fast online store with cart reminders, a WhatsApp helper for common questions, and pages that AI search can recommend.",
};
