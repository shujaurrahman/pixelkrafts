import shot1 from "@/assets/work/sanatan-gifts/gallery-1.webp";
import shot2 from "@/assets/work/sanatan-gifts/gallery-2.webp";
import desktop from "@/assets/work/sanatan-gifts/page.webp";
import phone from "@/assets/work/sanatan-gifts/page-phone.webp";
import type { WorkCase } from "../types";

export const sanatanGifts = {
  slug: "sanatan-gifts",
  name: "Sanatan Gifts",
  type: "Online store",
  line: "Handcrafted idols, with guides that help people choose.",
  client: "Sanatan Gifts",
  place: "India",
  year: "2026",
  kinds: ["stores"],
  services: ["web-platforms"],
  industries: ["retail"],
  live: { label: "Visit the store", href: "https://sanatangifts.com/" },
  look: {
    frame: "site",
    background: "linear-gradient(#ffdcae, #f7ab4f)",
    address: "sanatangifts.com",
    alt: "The Sanatan Gifts store: Divine Idols and Heritage Statues, in a browser and on a phone.",
    desktop,
  },
  phone,
  need: "People buying an idol have questions first: which one, where to place it, what suits the festival.",
  made: "A store with gift pages for each festival, and simple guides that answer those questions.",
  result: "Buyers get their answer and the right idol in one visit.",
  figures: [],
  inside: ["Festival gift pages", "Buying guides", "FAQ", "Newsletter"],
  shots: [
    { image: shot1, alt: "The Ram Darbar collection, with a short note on what it shows above the products." },
    { image: shot2, alt: "Sanatan Gifts' guides on Vastu and Hindu festivals." },
  ],
  stack: ["WordPress", "WooCommerce"],
  credit: "Store built by Shuja Ur Rahman, Co-Founder & CEO.",
  meta: {
    title: "Sanatan Gifts: a store for handcrafted idols",
    description: "An online store for handcrafted idols and heritage statues in India, with festival gift pages and guides that help people choose.",
  },
} as const satisfies WorkCase;
