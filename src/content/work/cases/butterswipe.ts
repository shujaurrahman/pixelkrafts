import type { WorkCase } from "../types";

export const butterswipe = {
  slug: "butterswipe",
  name: "Butterswipe",
  type: "Admin system",
  line: "One admin panel for orders, money and users.",
  client: "Butterswipe, SEO software",
  year: "2025",
  kinds: ["systems"],
  services: ["custom-software"],
  industries: [],
  status: "A private system.",
  look: {
    frame: "drawn",
    background: "linear-gradient(#fff3c6, #f4d05a)",
    address: "Butterswipe admin",
    alt: "An example admin panel: orders, finance, analytics and users on one screen.",
    screen: "admin",
  },
  need: "A software company was running orders, money and users from separate places.",
  made: "One admin panel that holds all of it, built with their own developers.",
  result: "The team opens one screen to run the day.",
  figures: [],
  inside: ["Orders", "Finance", "Analytics", "Users"],
  shots: [],
  stack: ["Next.js"],
  credit: "Admin panel built by our co-founder Shuja Ur Rahman, one of four developers on the Next.js team.",
  meta: {
    title: "Butterswipe: one admin panel",
    description: "An admin panel for an SEO software company: orders, finance, analytics and users on one screen.",
  },
} as const satisfies WorkCase;
