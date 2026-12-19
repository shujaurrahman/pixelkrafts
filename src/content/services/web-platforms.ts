import { commonFaq } from "@/content/common-faq";
import type { Service } from "@/content/types";

export const webPlatforms = {
  kind: "service",
  slug: "web-platforms",
  name: "Websites & web apps",
  icon: "browser",
  screen: "web",
  short: "Fast websites, stores and portals that bring in customers and that your team can update.",
  meta: {
    title: "Website development company in India",
    description:
      "Websites, online stores, web apps and customer portals that load fast on phones, are easy for Google and AI to read, and that your team can update.",
  },
  hero: {
    heading: "A website that brings customers.",
    accent: "Not just a pretty page.",
    lede: "Websites, online stores and web apps that load fast and that your own team can update.",
  },
  inside: [
    {
      title: "Business websites",
      body: "Turn visitors into calls and enquiries.",
      visual: { kind: "notice", icon: "mail", title: "New enquiry", note: "From your contact page", status: "New" },
    },
    {
      title: "Online stores",
      body: "Payments, shipping and your own admin.",
      visual: { kind: "track", stages: ["In the cart", "Paid", "Shipped"] },
    },
    {
      title: "Customer portals",
      body: "One place to order, track and download.",
      visual: { kind: "grid", label: "Your account", items: ["Orders", "Invoices", "Track a delivery", "Order again"], picked: 2 },
    },
    {
      title: "Web apps",
      body: "Tools that run in the browser.",
      visual: { kind: "flow", from: ["Bookings", "Team", "Reports"], to: ["One app"] },
    },
    {
      title: "Easy editing",
      body: "Change words and photos without code.",
      visual: { kind: "scan", source: "Home page", fields: ["Heading", "Photo", "Price"] },
    },
    {
      title: "Ready for AI search",
      body: "Built so Google and AI can read it.",
      visual: { kind: "chat", ask: "Who makes custom boxes in Delhi?", reply: "Here is one, with a link to its website." },
    },
  ],
  faq: [
    {
      q: "Can we update the site ourselves?",
      a: "Yes. We set up an easy editor and record a walkthrough for your team.",
    },
    {
      q: "Next.js or WordPress?",
      a: "Next.js for speed and custom features. WordPress when your team already knows it. We recommend one and say why.",
    },
    commonFaq.cost,
  ],
} as const satisfies Service;
