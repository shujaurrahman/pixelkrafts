import photo from "@/assets/industries/retail.webp";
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
    lede: "Sell online, answer on WhatsApp, and get named by AI.",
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
  faq: [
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
  ],
};
