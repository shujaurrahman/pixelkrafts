import { commonFaq } from "@/content/products/shared";
import { buildEngage, handoverBase } from "./shared";
import type { Service } from "./types";

export const webPlatforms = {
  kind: "service",
  slug: "web-platforms",
  name: "Websites & web apps",
  icon: "browser",
  short: "Fast websites, stores and portals that bring in customers and that your team can update.",
  meta: {
    title: "Website development company in India",
    description:
      "Websites, online stores, web apps and customer portals that load fast on phones, are easy for Google and AI to read, and that your team can update.",
  },
  hero: {
    eyebrow: "Service",
    heading: "A website that brings customers.",
    accent: "Not just a pretty page.",
    lede: "We build websites, online stores and web apps that load fast on any phone, explain what you do in seconds, and that your team can update without a developer.",
  },
  screen: "web",
  problem: {
    heading: "Sound familiar?",
    items: [
      {
        icon: "phone",
        title: "Your site is slow on phones",
        body: "Most visitors arrive on a phone. If the page takes too long, they leave before it loads.",
        fix: "We build it light, so pages open fast on a mid-range phone.",
      },
      {
        icon: "eye",
        title: "Visitors do not get what you do",
        body: "Fancy words, no clear answer. People leave without calling or buying.",
        fix: "Plain words and one clear next step on every page.",
      },
      {
        icon: "pen",
        title: "Every change needs a developer",
        body: "Updating a price, a photo or a page means waiting and paying every time.",
        fix: "An editor your team uses to change text, photos and pages.",
      },
    ],
  },
  plain: {
    heading: "In plain words",
    body: "Your website is your shop window on the internet, open all day. We make it fast, clear and easy to use, so a visitor understands what you sell in a few seconds and knows exactly how to contact you or buy.",
    points: [
      "Loads fast on any phone",
      "Says what you do in plain words",
      "Built so Google and AI tools can read it",
      "Your team edits text and photos without code",
    ],
  },
  numbers: [
    { value: "22%", label: "more enquiries after a redesign", selfReported: true, icon: "chart" },
    { value: "31%", label: "lower bounce rate", selfReported: true, icon: "eye" },
    { value: "4", label: "countries we have built sites for", icon: "globe" },
  ],
  ships: {
    heading: "What we build",
    items: [
      { icon: "browser", title: "Business websites", body: "Clear, fast sites that turn visitors into calls and enquiries." },
      { icon: "cart", title: "Online stores", body: "Stores with payments, shipping and an admin your team runs." },
      { icon: "users", title: "Customer portals", body: "Places where customers log in to order, track and download." },
      { icon: "code", title: "Web apps", body: "Tools that run in the browser, from booking to dashboards." },
      { icon: "pen", title: "Easy content editing", body: "Change text, photos and pages without writing code." },
      { icon: "ai-search", title: "Ready for AI search", body: "Clean structure and schema so Google and AI can read you." },
    ],
  },
  steps: {
    heading: "How we build it",
    lede: "A focused first release in as little as 7 days, with a preview to check every day.",
    items: [
      { when: "Day 1", title: "Agree pages and flows", body: "What visitors must understand and do, page by page." },
      { when: "Days 2–5", title: "Design and build", body: "A new preview link each evening for you to check." },
      { when: "Day 6", title: "Check and launch", body: "Speed, security and every link tested, then live on your domain." },
      { when: "Day 7", title: "Hand over", body: "Domain, hosting and keys in your name, plus an editor walkthrough." },
    ],
  },
  worksWith: ["Next.js", "React", "Tailwind CSS", "Sanity", "WordPress", "WooCommerce", "Vercel"],
  flow: {
    heading: "How your site turns visits into enquiries",
    lede: "Visitors arrive from search, AI answers and links. The site explains what you do and hands every lead to your team.",
    inputs: {
      label: "Where visitors come from",
      items: [
        { icon: "search", label: "Google search" },
        { icon: "ai-search", label: "AI answers" },
        { icon: "whatsapp", label: "WhatsApp and social links" },
        { icon: "mail", label: "Emails and ads" },
      ],
    },
    core: {
      label: "Your website",
      title: "Fast, clear, easy to edit",
      tiles: [
        { icon: "bolt", label: "Fast on phones" },
        { icon: "pen", label: "Edited by your team" },
        { icon: "code", label: "Readable by Google and AI" },
        { icon: "lock", label: "Secure forms and checkout" },
      ],
    },
    outputs: {
      label: "What you get",
      items: [
        { icon: "call", label: "Calls and enquiries" },
        { icon: "cart", label: "Orders and payments" },
        { icon: "inbox", label: "Leads in your inbox or CRM" },
        { icon: "globe", label: "A site in your name" },
      ],
    },
  },
  audience: {
    heading: "Who it is for",
    lede: "Businesses whose website should bring in work, not just sit there.",
    items: [
      { icon: "building", title: "Builders and real estate", body: "Projects, floor plans and enquiries in one place." },
      { icon: "factory", title: "Manufacturers and exporters", body: "A product catalogue buyers can trust and search." },
      { icon: "bag", title: "Shops and D2C brands", body: "A store that loads fast and checks out cleanly." },
      { icon: "graduation", title: "Schools and coaching", body: "Courses, admissions and fees online." },
      { icon: "heart", title: "Clinics and healthcare", body: "Doctors, timings and bookings that are easy to find." },
      { icon: "users", title: "Service firms", body: "A clear site that turns visits into calls." },
    ],
  },
  handover: {
    ...handoverBase,
    tree: [
      { name: "repository/", description: "Full source code and its history" },
      { name: "site", description: "Live on hosting in your name" },
      { name: "editor", description: "Where your team changes text, photos and pages" },
      { name: "domain", description: "Registered to you, with every setting listed" },
      { name: "credentials", description: "Every login and key, moved to you" },
      { name: "docs/", description: "How to edit pages and add new ones" },
    ],
    list: [
      { title: "A walkthrough for the people who will edit the site" },
      { title: "A page speed check on a mid-range phone" },
      { title: "A launch checklist: domain, backups, monitoring and access" },
    ],
  },
  engage: buildEngage,
  proof: ["eubiq", "edificio-construction", "xterra-edze"],
  faq: [
    {
      q: "Do you also help us get found on Google and AI?",
      a: "Yes. Every site we build is fast and well structured for search. For ongoing work to get named by ChatGPT and Google AI, see our AI search visibility service.",
      link: { label: "AI search visibility", href: "/services/ai-search-visibility" },
    },
    {
      q: "Can we update the site ourselves?",
      a: "Yes. We set up an easy editor and record a walkthrough, so your team can change text, photos and pages.",
    },
    {
      q: "Are you a website development company in Ludhiana?",
      a: "Yes. We have an office in Ludhiana, Punjab, and our head office in New Delhi. We build websites and online stores for businesses across India and abroad, and you are welcome to meet us in person.",
      link: { label: "Our Ludhiana office", href: "/locations/ludhiana" },
    },
    {
      q: "Next.js or WordPress?",
      a: "Next.js for speed and custom features, WordPress and WooCommerce when your team already knows them. We will recommend one and say why.",
    },
    commonFaq.cost,
    commonFaq.ownership,
  ],
  related: ["ai-search-visibility", "store-engine", "mobile-apps"],
} as const satisfies Service;
