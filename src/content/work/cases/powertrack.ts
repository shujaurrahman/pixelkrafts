import coverImage from "@/assets/work/powertrack/cover.webp";
import cardImage from "@/assets/work/powertrack/card.webp";
import gallery1 from "@/assets/work/powertrack/gallery-1.webp";
import gallery2 from "@/assets/work/powertrack/gallery-2.webp";
import gallery3 from "@/assets/work/powertrack/gallery-3.webp";
import phoneImage from "@/assets/work/powertrack/phone.webp";
import type { Figure } from "@/content/types";
import type { WorkCase } from "../case-page";

const cover = {
  image: coverImage,
  alt: "PowerTrack store page with SAGA, eubiq and GIEO brand chips and four product cards for power tracks and adaptors with prices.",
} satisfies Figure;

const phone = {
  image: phoneImage,
  alt: "powertrack.online on a phone: a SAGA power track under the heading \"Power that moves with your space\".",
} satisfies Figure;

export const powertrack = {
  slug: "powertrack",
  featured: false,
  meta: {
    title: "PowerTrack: SAGA's online store for India",
    description:
      "SAGA's direct-to-consumer store for India: Razorpay checkout, a pack builder, a custom admin and 1,043 automated tests, 538 on checkout and payments.",
  },
  title: "PowerTrack: SAGA now sells direct in India, on a tested checkout",
  client: "SAGA",
  clientNote: "Power-track brand of The Sixty One, Dubai; store run with Material Matters",
  industry: "Electrical power-track hardware, direct to consumer",
  location: "India",
  services: ["Websites & web apps", "Custom software"],
  platform: "Web store and admin",
  stack: [
    "Next.js (App Router)",
    "TypeScript",
    "Sanity",
    "Clerk",
    "Razorpay",
    "Bunny CDN",
    "Vercel",
    "Vitest",
  ],
  year: "2025–present",
  status: "live",
  liveLink: { label: "Visit the store", href: "https://www.powertrack.online/" },
  summary:
    "powertrack.online is SAGA's direct-to-consumer store for India. It runs Razorpay checkout, a custom admin, and a test suite that covers checkout and payments first.",
  problem:
    "How does a hardware brand sell mixed product packs online without the cart, payment or shipping going wrong?",
  approach: [
    {
      label: "Scope",
      title: "Model the packs",
      body: "Tracks, adaptors and packs modeled in Sanity, with a pack builder that keeps add-to-cart locked until a mixed 6-adaptor pack is complete.",
      signOff: "Client approves the written scope",
    },
    {
      label: "Build",
      title: "Test checkout and payments first",
      body: "Checkout, payments and pricing are covered before anything else: 538 tests, including 18 that try to break payments on purpose.",
      signOff: "Lead engineer reviews every change before release",
    },
    {
      label: "Release",
      title: "Give the team an admin",
      body: "Abandoned-cart emails, barcode shipping labels and a Google Merchant feed, in an admin rebuilt in September 2026 as 18 working screens.",
      signOff: "Client accepts each release",
    },
  ],
  whatWeBuilt: [
    { icon: "cart", title: "The storefront", body: "Storefront on Next.js, Sanity, Clerk and Razorpay" },
    { icon: "plug", title: "Pack builder", body: "Pack builder that keeps add-to-cart locked until a mixed 6-adaptor pack is complete" },
    { icon: "chart", title: "Store admin", body: "Admin with abandoned-cart emails, barcode shipping labels and a Google Merchant feed" },
    { icon: "shield", title: "Tested releases", body: "Automated test suite in Vitest, run before every release" },
  ],
  system: {
    inputs: {
      heading: "Comes in",
      nodes: [
        { icon: "users", label: "Shoppers in India" },
        { icon: "layers", label: "Tracks, adaptors and packs", note: "Modeled in Sanity" },
        { icon: "rupee", label: "Razorpay payments" },
      ],
    },
    core: {
      name: "powertrack.online",
      parts: [
        "A Next.js store with Clerk sign-in",
        "A pack builder that locks add-to-cart until a 6-adaptor pack is complete",
        "A custom admin of 18 working screens",
        "A Vitest suite run before every release",
      ],
    },
    outputs: {
      heading: "Goes out",
      nodes: [
        { icon: "cart", label: "Paid orders" },
        { icon: "mail", label: "Abandoned-cart emails" },
        { icon: "truck", label: "Barcode shipping labels" },
        { icon: "search", label: "Google Merchant feed" },
      ],
    },
  },
  outcomes: [
    {
      text: "1,043 automated tests passing in 2.64 seconds: 538 on checkout and payments, 470 on search, the Shopping feed and copy rules (November 2026)",
      selfReported: true,
    },
    { text: "18 tests that try to break payments on purpose", selfReported: true },
    { text: "Admin rebuilt in September 2026 as 18 working screens", selfReported: true },
  ],
  card: {
    fact: "1,043 automated tests, 538 on checkout and payments",
    image: {
      image: cardImage,
      alt: "PowerTrack store home page with a large headline and an Explore the System button beside a photo of a black power track with round sockets.",
    },
  },
  screens: { phone },
  media: {
    cover,
    gallery: [
      {
        image: gallery1,
        alt: 'PowerTrack home page hero, "PowerTrack. Reimagined.", with a blue light-streak image, a Philosophy card and a lifestyle photo.',
      },
      {
        image: gallery2,
        alt: "PowerTrack product listing filtered by brand, with recess and surface tracks, adaptors, stock counts and Add to Cart buttons.",
      },
      {
        image: gallery3,
        alt: "PowerTrack page for buying sockets online in India and Dubai, with four spec tiles and an explainer of the socket system.",
      },
    ],
  },
  attribution:
    "Built for SAGA through The Sixty One (61 FZCO). Engineering led by Shuja Ur Rahman, Co-Founder & Technical Lead.",
} as const satisfies WorkCase;
