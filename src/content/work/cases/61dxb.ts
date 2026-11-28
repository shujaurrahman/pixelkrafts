import coverImage from "@/assets/work/61dxb/cover.webp";
import gallery1 from "@/assets/work/61dxb/gallery-1.webp";
import gallery2 from "@/assets/work/61dxb/gallery-2.webp";
import gallery3 from "@/assets/work/61dxb/gallery-3.webp";
import phoneImage from "@/assets/work/61dxb/phone.webp";
import type { Figure } from "@/content/types";
import type { WorkCase } from "../case-page";

const cover = {
  image: coverImage,
  alt: '61DXB website hero on black: "Power. Reimagined." in neon green, with copy about modular power track.',
} satisfies Figure;

const phone = {
  image: phoneImage,
  alt: "61dxb.com on a phone: the dark, type-led home page headed \"Power reimagined\".",
} satisfies Figure;

export const sixtyOneDxb = {
  slug: "61dxb",
  featured: false,
  meta: {
    title: "61dxb.com: a group site for The Sixty One",
    description:
      "The Sixty One's group site: hand-written HTML, CSS and JavaScript with no framework, a SAGA, GLER and Eubiq brand switcher, served via Bunny CDN.",
  },
  title: "61dxb.com: one group site for SAGA, GLER and Eubiq",
  client: "The Sixty One (61 FZCO)",
  clientNote: "Dubai group behind SAGA, GLER and Eubiq",
  industry: "Product group (power-track brands)",
  location: "Dubai, UAE",
  services: ["Websites & web apps"],
  platform: "Website",
  stack: ["HTML", "CSS", "JavaScript", "Vercel", "Bunny CDN"],
  year: "2025–2026",
  status: "live",
  liveLink: { label: "Visit the site", href: "https://61dxb.com/" },
  summary:
    "The group site for The Sixty One in Dubai, tying SAGA, GLER and Eubiq together on one layout. Hand-written HTML, CSS and JavaScript, with no framework to load.",
  problem:
    "How does a group present three brands in one place, with each brand still recognizable?",
  approach: [
    {
      label: "Scope",
      title: "One layout, three brands",
      body: "A brand switcher swaps SAGA, GLER and Eubiq content on a shared layout.",
      signOff: "Client approves the layout",
    },
    {
      label: "Build",
      title: "No framework runtime",
      body: "Hand-written static pages with scroll reveals, animated counters, a progress bar, sticky navigation and a custom cursor.",
      signOff: "Lead engineer reviews each preview",
    },
    {
      label: "Release",
      title: "Serve it fast, close to visitors",
      body: "Hosted on Vercel behind Bunny CDN.",
      signOff: "Client approves go-live",
    },
  ],
  whatWeBuilt: [
    { icon: "code", title: "Hand-written site", body: "A static multi-page site in hand-written HTML, CSS and JavaScript" },
    { icon: "repeat", title: "Brand switcher", body: "A SAGA, GLER and Eubiq brand switcher on one layout" },
    { icon: "bolt", title: "Motion on scroll", body: "Scroll reveals, animated counters, a scroll-progress bar, sticky navigation and a custom cursor" },
    { icon: "cloud", title: "Fast hosting", body: "Hosting on Vercel behind Bunny CDN" },
  ],
  outcomes: [
    { text: "Live at 61dxb.com, with no framework code to download", selfReported: false },
  ],
  card: {
    fact: "No framework: hand-written HTML, CSS and JavaScript",
    // The deck's card capture shows the client's own counters, which would read as
    // our results, so the card reuses the cover.
    image: cover,
  },
  screens: { phone },
  media: {
    cover,
    gallery: [
      {
        image: gallery1,
        alt: '61DXB "Three Brands. Every Segment." section with dark product cards for SAGA, Eubiq and GIEO.',
      },
      {
        image: gallery2,
        alt: "61DXB product series grid on black, with brand tabs and series cards.",
      },
      {
        image: gallery3,
        alt: '61DXB "Built for the Future." feature grid with six product features.',
      },
    ],
  },
  attribution:
    "Built for The Sixty One (61 FZCO), Dubai. Engineering led by Shuja Ur Rahman, Co-Founder & Technical Lead.",
} as const satisfies WorkCase;
