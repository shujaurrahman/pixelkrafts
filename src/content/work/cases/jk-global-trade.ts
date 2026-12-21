import shot1 from "@/assets/work/jk-global-trade/gallery-1.webp";
import desktop from "@/assets/work/jk-global-trade/page.webp";
import phone from "@/assets/work/jk-global-trade/phone.webp";
import type { WorkCase } from "../types";

export const jkGlobalTrade = {
  slug: "jk-global-trade",
  name: "JK Global Trade",
  type: "Export catalogue",
  line: "An export catalogue where buyers ask for a quote.",
  client: "JK Global Trade, spices and grains",
  place: "India",
  year: "May 2025",
  kinds: ["websites"],
  services: ["web-platforms"],
  industries: ["exports"],
  live: { label: "Visit the site", href: "https://jkglobaltrade.com/" },
  look: {
    frame: "site",
    background: "linear-gradient(#fbe4da, #f0b7a0)",
    address: "jkglobaltrade.com",
    alt: "JK Global Trade's website: lentils in white bowls, in a browser and on a phone.",
    desktop,
  },
  phone,
  need: "Export buyers ask for a price, they do not fill a cart. The trader needed a site that works that way.",
  made: "A catalogue of spices and grains, sorted by range, with a quote request on every page.",
  result: "Buyers overseas see the full range and write in with what they want.",
  figures: [],
  inside: ["Product ranges", "Quote requests", "Made for phones"],
  shots: [{ image: shot1, alt: "JK Global Trade's products page, with a Request a quote button in the menu." }],
  stack: ["PHP"],
  credit: "Delivered by PixelKrafts in May 2025. Built by Shuja Ur Rahman, Co-Founder & CEO.",
  meta: {
    title: "JK Global Trade: an export catalogue",
    description: "A catalogue website for an Indian spices and grains exporter, where overseas buyers browse the ranges and ask for a quote.",
  },
} as const satisfies WorkCase;
