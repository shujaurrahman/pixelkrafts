import shot1 from "@/assets/work/the-box-co/gallery-1.webp";
import shot2 from "@/assets/work/the-box-co/gallery-2.webp";
import desktop from "@/assets/work/the-box-co/page.webp";
import phone from "@/assets/work/the-box-co/page-phone.webp";
import type { WorkCase } from "../types";

export const theBoxCo = {
  slug: "the-box-co",
  name: "The Box Co",
  type: "Online store",
  line: "A Mumbai packaging factory's catalogue, now open for orders online.",
  client: "The Box Co, making boxes since 2001",
  place: "Mumbai, India",
  year: "2026",
  kinds: ["stores"],
  services: ["web-platforms"],
  industries: ["manufacturing", "retail"],
  live: { label: "Visit the store", href: "https://theboxco.co.in/" },
  look: {
    frame: "site",
    background: "linear-gradient(#b3131a, #8f0f18)",
    dark: true,
    address: "theboxco.co.in",
    alt: "The Box Co's store: boxes, hampers and packaging by range, in a browser and on a phone.",
    desktop,
  },
  phone,
  need: "Buyers had to call the factory to learn the rate, the minimum order and what was in stock.",
  made: "A store that shows the rate, minimum and stock for every size, works out shipping by weight, and takes quote requests for custom boxes.",
  result: "Bakers, sweet shops and gifting brands see real prices first, then order online.",
  figures: [
    { value: "6", label: "product ranges" },
    { value: "Every", label: "size has its own rate and minimum" },
  ],
  inside: ["Rate per size", "Stock count", "Shipping estimate", "Search by size", "Custom quotes", "Razorpay"],
  shots: [
    { image: shot1, alt: "A magnet box's page, with its rate per piece, stock, sizes and finishes." },
    { image: shot2, alt: "The Chocolate & Mithai range, with photos, rates and filters." },
  ],
  stack: ["PHP", "Razorpay", "LiteSpeed"],
  credit: "Store built by Shuja Ur Rahman, Co-Founder & CEO.",
  meta: {
    title: "The Box Co: a packaging factory's online store",
    description: "An online store for a packaging factory in Mumbai: the rate, minimum order and stock for every size, shipping estimates and custom quotes.",
  },
} as const satisfies WorkCase;
