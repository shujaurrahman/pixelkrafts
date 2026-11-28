import coverImage from "@/assets/work/jk-global-trade/cover.webp";
import type { CaseStudy, Figure } from "@/content/types";

const cover = {
  image: coverImage,
  alt: "JK Global Trade home page with a photo of red, brown and yellow lentils in white bowls, under a menu with a Request a Quote button.",
} satisfies Figure;

export const jkGlobalTrade = {
  slug: "jk-global-trade",
  featured: false,
  meta: {
    title: "JK Global Trade: a catalogue and quote site for exports",
    description:
      "A PHP catalogue and enquiry site for an Indian spices and grains export trader, built at PixelKrafts in May 2025. Buyers browse ranges and request a quote.",
  },
  title: "JK Global Trade: a catalogue where export buyers request a quote",
  client: "JK Global Trade",
  clientNote: "Spices and grains export trader",
  industry: "Agricultural exports",
  location: "India",
  services: ["Websites & web apps"],
  platform: "Catalogue and enquiry website",
  stack: ["PHP"],
  year: "May 2025",
  status: "live",
  liveLink: { label: "Visit the site", href: "https://jkglobaltrade.com/" },
  summary:
    "jkglobaltrade.com is the catalogue of an Indian spices and grains export trader. Buyers browse product ranges, such as spices, and request a quote. There is no cart.",
  problem: "How does an export trader show its product ranges to buyers and turn their interest into quote requests?",
  approach: [
    {
      label: "Scope",
      title: "A quote, not a cart",
      body: "Every range leads buyers to request a quote. There is no cart and no online payment.",
      signOff: "Client approves the written scope",
    },
    {
      label: "Build",
      title: "A catalogue in PHP",
      body: "Product ranges, such as spices, each with its own place in the catalogue.",
      signOff: "Lead engineer reviews each preview",
    },
    {
      label: "Release",
      title: "Live in May 2025",
      body: "Built at PixelKrafts and launched at jkglobaltrade.com.",
      signOff: "Client approves go-live",
    },
  ],
  whatWeBuilt: [
    "Catalogue and enquiry website in PHP",
    "Product ranges, such as spices, for buyers to browse",
    "A quote request in place of a cart",
  ],
  outcomes: [{ text: "Live at jkglobaltrade.com since its build in May 2025", selfReported: false }],
  card: { fact: "Buyers browse ranges and request a quote; no cart", image: cover },
  media: { cover, gallery: [] },
  attribution: "Delivered by PixelKrafts in May 2025. Built by Shuja Ur Rahman, Co-Founder & Technical Lead.",
} as const satisfies CaseStudy;
