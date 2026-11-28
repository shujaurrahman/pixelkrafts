import coverImage from "@/assets/work/orosilver/cover.webp";
import type { CaseStudy, Figure } from "@/content/types";

const cover = {
  image: coverImage,
  alt: "OroSilver home page with two red offer banners for imitation jewellery, one starting at 299 rupees, under a menu with shop, cart, wishlist and a product search.",
} satisfies Figure;

export const orosilver = {
  slug: "orosilver",
  featured: false,
  meta: {
    title: "OroSilver: an online store for silver jewellery",
    description:
      "A WooCommerce store for OroSilver's 92.5 sterling-silver and imitation jewellery, built on WordPress and Elementor in 2025, with offers, sale pricing and a wishlist.",
  },
  title: "OroSilver: a jewellery store with offers, sale pricing and a wishlist",
  client: "OroSilver",
  clientNote: "92.5 sterling-silver and imitation jewellery",
  industry: "Jewellery, direct to consumer",
  location: "India",
  services: ["Websites & web apps"],
  platform: "Online store on WordPress and WooCommerce",
  stack: ["WordPress", "WooCommerce", "Elementor"],
  year: "2025",
  status: "live",
  liveLink: { label: "Visit the store", href: "https://orosilver.in/" },
  summary:
    "orosilver.in sells 92.5 sterling-silver and imitation jewellery. The store opens on offer banners, and has category pages with sale pricing, a wishlist and product pages with image galleries.",
  problem: "How does a jewellery brand show each piece up close and put its offers in front of shoppers?",
  approach: [
    {
      label: "Scope",
      title: "Offers up front",
      body: "Offer banners on the home page lead into category pages that show sale pricing.",
      signOff: "Client approves the written scope",
    },
    {
      label: "Build",
      title: "Every piece up close",
      body: "Product pages with image galleries, and a wishlist for pieces a shopper wants to come back to.",
      signOff: "Lead engineer reviews each preview",
    },
    {
      label: "Release",
      title: "Live in 2025",
      body: "Built on WordPress, WooCommerce and Elementor, and launched at orosilver.in.",
      signOff: "Client approves go-live",
    },
  ],
  whatWeBuilt: [
    "Online store on WordPress, WooCommerce and Elementor",
    "Offer banners on the home page",
    "Category pages with sale pricing",
    "Product pages with image galleries",
    "A wishlist",
  ],
  outcomes: [{ text: "Live at orosilver.in", selfReported: false }],
  card: { fact: "Offer banners, sale pricing and a wishlist", image: cover },
  media: { cover, gallery: [] },
  attribution: "Store built by Shuja Ur Rahman, Co-Founder & Technical Lead.",
} as const satisfies CaseStudy;
