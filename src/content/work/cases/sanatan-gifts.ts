import coverImage from "@/assets/work/sanatan-gifts/cover.webp";
import phoneImage from "@/assets/work/sanatan-gifts/phone.webp";
import gallery1Image from "@/assets/work/sanatan-gifts/gallery-1.webp";
import gallery2Image from "@/assets/work/sanatan-gifts/gallery-2.webp";
import type { Figure } from "@/content/types";
import type { WorkCase } from "../case-page";

const cover = {
  image: coverImage,
  alt: "Sanatan Gifts home page with the heading “Divine Idols & Heritage Statues, Crafted with Love” and Shop Now and Explore Our Guides buttons.",
} satisfies Figure;

const phone = {
  image: phoneImage,
  alt: "sanatangifts.com on a phone: \"Divine Idols & Heritage Statues, Crafted with Love\", with Shop now and Explore our guides.",
} satisfies Figure;

const gallery1 = {
  image: gallery1Image,
  alt: "sanatangifts.com Ram Darbar collection page: a short answer on what the idol depicts, above the collection's product cards.",
} satisfies Figure;

const gallery2 = {
  image: gallery2Image,
  alt: "sanatangifts.com Guides & Resources: guide cards for Vastu, Hindu festivals in 2026 and Ganesh Chaturthi.",
} satisfies Figure;

export const sanatanGifts = {
  slug: "sanatan-gifts",
  featured: false,
  meta: {
    title: "Sanatan Gifts: a store for handcrafted idols",
    description:
      "A WooCommerce store for Sanatan Gifts, which sells handcrafted idols and heritage statues, with festival gift pages, buying guides, an FAQ and newsletter.",
  },
  title: "Sanatan Gifts: a store for handcrafted idols, with gift pages and buying guides",
  client: "Sanatan Gifts",
  clientNote: "Seller of handcrafted idols and heritage statues",
  industry: "Handcrafted idols and gifts, direct to consumer",
  location: "India",
  services: ["Websites & web apps"],
  platform: "Online store on WordPress and WooCommerce",
  stack: ["WordPress", "WooCommerce"],
  year: "2026",
  status: "live",
  liveLink: { label: "Visit the store", href: "https://sanatangifts.com/" },
  summary:
    "sanatangifts.com sells handcrafted idols and heritage statues. Beside the shop it has festival gift pages, buying guides, an FAQ and a newsletter sign-up.",
  problem: "How does a seller of handcrafted idols help people choose a piece, as well as buy one, online?",
  approach: [
    {
      label: "Scope",
      title: "A shop with guides beside it",
      body: "A shop for idols and heritage statues, with festival gift pages and buying guides alongside it.",
      signOff: "Client approves the written scope",
    },
    {
      label: "Build",
      title: "On WordPress and WooCommerce",
      body: "The store, an FAQ and a newsletter sign-up, built on WordPress and WooCommerce.",
      signOff: "Lead engineer reviews each preview",
    },
    {
      label: "Release",
      title: "Live in 2026",
      body: "Launched at sanatangifts.com.",
      signOff: "Client approves go-live",
    },
  ],
  whatWeBuilt: [
    { icon: "cart", title: "WooCommerce store", body: "Online store on WordPress and WooCommerce" },
    { icon: "bag", title: "Idols and statues", body: "Shop for handcrafted idols and heritage statues" },
    { icon: "star", title: "Festival gifts", body: "Festival gift pages" },
    { icon: "book", title: "Guides and FAQ", body: "Buying guides and an FAQ" },
    { icon: "mail", title: "Newsletter", body: "Newsletter sign-up" },
  ],
  outcomes: [{ text: "Live at sanatangifts.com", selfReported: false }],
  card: { fact: "A shop, festival gift pages and buying guides in one store", image: cover },
  screens: { phone },
  media: { cover, gallery: [gallery1, gallery2] },
  attribution: "Store built by Shuja Ur Rahman, Co-Founder & Technical Lead.",
} as const satisfies WorkCase;
