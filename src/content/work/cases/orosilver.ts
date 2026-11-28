import coverImage from "@/assets/work/orosilver/cover.webp";
import phoneImage from "@/assets/work/orosilver/phone.webp";
import gallery1Image from "@/assets/work/orosilver/gallery-1.webp";
import gallery2Image from "@/assets/work/orosilver/gallery-2.webp";
import type { Figure } from "@/content/types";
import type { WorkCase } from "../case-page";

const cover = {
  image: coverImage,
  alt: "OroSilver home page with two red offer banners for imitation jewellery, one starting at 299 rupees, under a menu with shop, cart, wishlist and a product search.",
} satisfies Figure;

const phone = {
  image: phoneImage,
  alt: "orosilver.in on a phone: offer banners, category icons and bracelets on sale.",
} satisfies Figure;

const gallery1 = {
  image: gallery1Image,
  alt: "orosilver.in bracelet category: bracelets in a grid, each with its sale price beside the original.",
} satisfies Figure;

const gallery2 = {
  image: gallery2Image,
  alt: "An orosilver.in product page: the Butterfly Baby Bracelet with its image gallery, sale price and Add to cart button.",
} satisfies Figure;

export const orosilver = {
  slug: "orosilver",
  featured: false,
  meta: {
    title: "OroSilver: a silver jewellery online store",
    description:
      "A WooCommerce store for OroSilver's 92.5 sterling-silver and imitation jewellery, built on WordPress and Elementor in 2025, with offers and a wishlist.",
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
    { icon: "cart", title: "WooCommerce store", body: "Online store on WordPress, WooCommerce and Elementor" },
    { icon: "star", title: "Offer banners", body: "Offer banners on the home page" },
    { icon: "rupee", title: "Sale pricing", body: "Category pages with sale pricing" },
    { icon: "eye", title: "Product galleries", body: "Product pages with image galleries" },
    { icon: "heart", title: "Wishlist", body: "A wishlist" },
  ],
  outcomes: [{ text: "Live at orosilver.in", selfReported: false }],
  card: { fact: "Offer banners, sale pricing and a wishlist", image: cover },
  screens: { phone },
  media: { cover, gallery: [gallery1, gallery2] },
  attribution: "Store built by Shuja Ur Rahman, Co-Founder & Technical Lead.",
} as const satisfies WorkCase;
