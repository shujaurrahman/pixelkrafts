import coverImage from "@/assets/work/jk-global-trade/cover.webp";
import phoneImage from "@/assets/work/jk-global-trade/phone.webp";
import gallery1Image from "@/assets/work/jk-global-trade/gallery-1.webp";
import type { Figure } from "@/content/types";
import type { WorkCase } from "../case-page";

const cover = {
  image: coverImage,
  alt: "JK Global Trade home page with a photo of red, brown and yellow lentils in white bowls, under a menu with a Request a Quote button.",
} satisfies Figure;

const phone = {
  image: phoneImage,
  alt: "jkglobaltrade.com on a phone: a spice-bowl hero with a View products button.",
} satisfies Figure;

const gallery1 = {
  image: gallery1Image,
  alt: "jkglobaltrade.com products page: a spice hero headed \"Premium Products\", with a Request a quote button in the menu.",
} satisfies Figure;

export const jkGlobalTrade = {
  slug: "jk-global-trade",
  featured: false,
  meta: {
    title: "JK Global Trade: an export catalogue site",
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
    { icon: "browser", title: "Catalogue site", body: "Catalogue and enquiry website in PHP" },
    { icon: "bag", title: "Product ranges", body: "Product ranges, such as spices, for buyers to browse" },
    { icon: "mail", title: "Quote requests", body: "A quote request in place of a cart" },
  ],
  outcomes: [{ text: "Live at jkglobaltrade.com since its build in May 2025", selfReported: false }],
  card: { fact: "Buyers browse ranges and request a quote; no cart", image: cover },
  screens: { phone },
  media: { cover, gallery: [gallery1] },
  attribution: "Delivered by PixelKrafts in May 2025. Built by Shuja Ur Rahman, Co-Founder & Technical Lead.",
} as const satisfies WorkCase;
