import photo from "@/assets/industries/restaurants.webp";
import { offeringLink } from "./shared";
import type { Industry } from "./types";

export const restaurants: Industry = {
  slug: "restaurants",
  label: "Restaurants & cafes",
  meta: {
    title: "Software and AI for restaurants and cafes",
    description:
      "An AI receptionist that books tables, WhatsApp orders from your own menu, an ordering page with UPI, and help getting named when people ask AI where to eat.",
  },
  photo: {
    image: photo,
    alt: "A table of Indian food seen from above: a steel pot of biryani with boiled eggs and mint, momos in a steamer, tandoori chicken and bowls of chutney.",
    focus: "50% 50%",
  },
  hero: {
    heading: "Software for restaurants and cafes.",
    lede: "Calls, orders and bookings answered, even in the rush.",
  },
  build: [
    {
      slug: "whatsapp-agent",
      why: "Takes orders from your menu, knows what is sold out, and calls a person for anything unusual.",
      screen: "whatsapp-restaurant",
    },
    {
      slug: "voice-agent",
      why: "Picks up every call, books the table and sends a confirmation, while your staff serve.",
      screen: "voice-restaurant",
    },
    { slug: "store-engine", why: "Your own ordering page with UPI and card payments, for the guests who already know you." },
    { slug: "ai-visibility", why: "Shows who AI names when someone asks where to eat, and what to fix when it isn't you." },
  ],
  day: {
    heading: "A Friday night, handled.",
    steps: [
      {
        time: "18:40",
        icon: "call",
        title: "A guest calls for a table",
        sample: "Table for 4 tonight at 8:30?",
        reply: "Yes, 8:30 is free. Booked for 4.",
        by: "voice-agent",
      },
      {
        time: "19:05",
        icon: "whatsapp",
        title: "An order comes in on WhatsApp",
        sample: "2 veg biryani and 1 raita, please",
        reply: "Got it. Your total is ₹640.",
        by: "whatsapp-agent",
      },
      {
        time: "19:06",
        icon: "cutlery",
        title: "The kitchen gets it at once",
        sample: "Order 118 · 2 veg biryani · 1 raita",
        by: "whatsapp-agent",
      },
      {
        time: "21:20",
        icon: "bag",
        title: "Sold-out dishes leave the menu",
        sample: "Paneer tikka · sold out today",
        by: "store-engine",
      },
      {
        time: "22:45",
        icon: "star",
        title: "A new review gets a reply",
        sample: "Reply drafted · waiting for your yes",
        by: "ai-agents",
      },
    ],
  },
  faq: [
    {
      q: "Do we have to leave the delivery apps?",
      a: "No. Keep them, and add your own ordering page beside them for the guests who already know you.",
      link: offeringLink("store-engine"),
    },
    {
      q: "Can it work with our billing software?",
      a: "If your billing software lets other tools connect, yes. We check yours on the first call and tell you plainly if it does not.",
    },
    {
      q: "What if the AI gets an order wrong?",
      a: "It reads the order back before booking it and answers only from your menu. Anything unusual goes to your staff with the full chat.",
      link: offeringLink("whatsapp-agent"),
    },
  ],
};
