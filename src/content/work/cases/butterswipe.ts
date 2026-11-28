import type { WorkCase } from "../case-page";

// A private admin panel with no public address: the page is text only.
export const butterswipe = {
  slug: "butterswipe",
  featured: false,
  meta: {
    title: "Butterswipe: admin panel for an SEO SaaS",
    description:
      "The admin panel of Butterswipe, an SEO-audit SaaS: orders, finance, analytics and users, built by a four-developer Next.js team through pull requests.",
  },
  title: "Butterswipe: one admin panel for an SEO-audit SaaS's orders, finance and users",
  client: "Butterswipe",
  clientNote: "SEO-audit software as a service",
  industry: "Software as a service",
  location: "Not disclosed",
  services: ["Custom software"],
  platform: "Admin panel for a web app",
  stack: ["Next.js"],
  year: "2025",
  status: "in-production",
  statusNote: "Private admin panel, with no public link.",
  summary:
    "Butterswipe is an SEO-audit SaaS. Our co-founder built its admin panel, for orders, finance, analytics and users, as one of four developers on a Next.js team, shipping every change through pull requests.",
  problem: "How does the team behind an SEO-audit SaaS see its orders, money, usage and users in one place?",
  approach: [
    {
      label: "Build",
      title: "Four areas, one panel",
      body: "Orders, finance, analytics and users, each an area of the admin panel, in Next.js.",
      signOff: "Each change goes through a pull request",
    },
    {
      label: "Team",
      title: "One of four developers",
      body: "Built inside a four-developer Next.js team, working through pull requests.",
      signOff: "The team merges each pull request",
    },
  ],
  whatWeBuilt: [
    { icon: "chart", title: "Admin panel", body: "Admin panel for orders, finance, analytics and users" },
    { icon: "users", title: "Team build", body: "Built in Next.js, as one of a four-developer team" },
    { icon: "code", title: "Reviewed changes", body: "Every change shipped through a pull request" },
  ],
  outcomes: [],
  card: { fact: "Orders, finance, analytics and users in one admin panel", image: null },
  media: { cover: null, gallery: [] },
  attribution: "Admin panel built by our co-founder Shuja Ur Rahman, one of four developers on the Next.js team.",
} as const satisfies WorkCase;
