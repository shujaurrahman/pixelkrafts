import coverImage from "@/assets/work/saga/cover.webp";
import cardImage from "@/assets/work/saga/card.webp";
import gallery1 from "@/assets/work/saga/gallery-1.webp";
import gallery2 from "@/assets/work/saga/gallery-2.webp";
import gallery3 from "@/assets/work/saga/gallery-3.webp";
import phoneImage from "@/assets/work/saga/phone.webp";
import type { Figure } from "@/content/types";
import type { WorkCase } from "../case-page";

const cover = {
  image: coverImage,
  alt: "SAGA website hero with a dark navigation bar, a line on how SAGA integrates power into modern life, and a carousel of lifestyle photos.",
} satisfies Figure;

const phone = {
  image: phoneImage,
  alt: "61saga.com on a phone: the film hero, \"Designed in UAE to Empower the World\".",
} satisfies Figure;

export const saga = {
  slug: "saga",
  featured: false,
  meta: {
    title: "SAGA: a film-led site for a power-track brand",
    description:
      "61saga.com for SAGA, The Sixty One's modular power-track brand: 13 Next.js 16 pages, motion, about 60 renders and clear hand-offs to the store.",
  },
  title: "SAGA: a film-led brand site that hands buyers to the store",
  client: "SAGA",
  clientNote: "Modular power-track brand of The Sixty One, Dubai",
  industry: "Electrical power-track hardware",
  location: "UAE and India",
  services: ["Websites & web apps"],
  platform: "Website",
  stack: ["Next.js 16", "React 19", "Tailwind CSS v4", "GSAP", "Bunny CDN", "Vercel"],
  year: "2025–present; relaunched January 2026",
  status: "live",
  liveLink: { label: "Visit the site", href: "https://www.61saga.com/" },
  summary:
    "61saga.com is the brand site for SAGA, a modular power-track brand from The Sixty One in Dubai. It leads with film and renders, then sends buyers to the store, WhatsApp or a catalog PDF.",
  problem:
    "How can a brand site show a product at its best and still send each visitor to a useful next step?",
  approach: [
    {
      label: "Scope",
      title: "Decide where each visitor goes",
      body: "Three exits: the powertrack.online store, a pre-filled WhatsApp inquiry, or the catalog PDFs. No third-party trackers.",
      signOff: "Client approves the page map",
    },
    {
      label: "Build",
      title: "Motion that serves the product",
      body: "A before-and-after reveal triggered on scroll and a scrubbed GSAP parallax, with about 60 renders delivered through Bunny CDN.",
      signOff: "Lead engineer reviews each preview",
    },
    {
      label: "Release",
      title: "Build pages ahead of time",
      body: "11 of 13 pages are built ahead of time and served from Vercel's cache. The multi-page relaunch went live by January 2026.",
      signOff: "Client approves go-live",
    },
  ],
  whatWeBuilt: [
    { icon: "code", title: "The site", body: "A 13-page Next.js 16 site on React 19 and Tailwind CSS v4" },
    { icon: "bolt", title: "Scroll effects", body: "A before-and-after reveal on scroll and a scrubbed parallax" },
    { icon: "cloud", title: "Media library", body: "About 60 renders, 3 product videos, 97 community reels and catalog PDFs from Bunny CDN" },
    { icon: "search", title: "Structured data", body: "Structured data linking SAGA to its parent company and sibling brands" },
  ],
  outcomes: [
    { text: "13 pages, 11 of them built ahead of time for fast loading", selfReported: false },
    { text: "Multi-page relaunch live by January 2026", selfReported: false },
  ],
  card: {
    fact: "13 pages, 11 built ahead of time",
    image: {
      image: cardImage,
      alt: "SAGA website hero with the line 'Designed in UAE' over a beam of blue light on a dark background.",
    },
  },
  screens: { phone },
  media: {
    cover,
    gallery: [
      {
        image: gallery1,
        alt: "SAGA hero slide with the line 'Designed in UAE' over a long-exposure photo of light trails on a road at night.",
      },
      {
        image: gallery2,
        alt: 'SAGA slide "A New Era of Innovation" showing a woman in a modern kitchen.',
      },
      {
        image: gallery3,
        alt: 'SAGA "Why SAGA?" feature carousel with product photos for seals, motion sensors, water resistance and smart charging.',
      },
    ],
  },
  attribution:
    "Built for SAGA through The Sixty One (61 FZCO). Engineering led by Shuja Ur Rahman, Co-Founder & Technical Lead. Film, renders and photography are SAGA's own.",
} as const satisfies WorkCase;
