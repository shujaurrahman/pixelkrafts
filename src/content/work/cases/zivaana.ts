import shot1 from "@/assets/work/zivaana/gallery-1.webp";
import desktop from "@/assets/work/zivaana/page.webp";
import phone from "@/assets/work/zivaana/page-phone.webp";
import type { WorkCase } from "../types";

export const zivaana = {
  slug: "zivaana",
  name: "Zivaana",
  type: "Online store",
  line: "An ethnic-wear label's own store, selling across India.",
  client: "Zivaana Fashion",
  place: "Pilibhit, India",
  year: "2026",
  kinds: ["stores"],
  services: ["web-platforms"],
  industries: ["retail"],
  live: { label: "Visit the store", href: "https://zivaanaofficial.com/" },
  look: {
    frame: "site",
    background: "linear-gradient(#ebeed6, #c8d197)",
    address: "zivaanaofficial.com",
    alt: "The Zivaana store: a cotton collection banner, in a browser and on a phone.",
    desktop,
  },
  phone,
  need: "A label that began at markets around Birmingham wanted a shop of its own for buyers in India.",
  made: "A store sorted by garment and collection, with Razorpay, cash on delivery and order tracking.",
  result: "Shoppers anywhere in India browse, pay the way they like and track the parcel.",
  figures: [
    { value: "69", label: "products", ours: true },
    { value: "21", label: "categories", ours: true },
  ],
  inside: ["Shop by collection", "Razorpay", "Cash on delivery", "Order tracking", "Wishlist", "WhatsApp chat"],
  shots: [{ image: shot1, alt: "Zivaana's new arrivals: kurtas in a grid, with filters and prices." }],
  stack: ["WordPress", "WooCommerce", "Elementor", "Razorpay", "LiteSpeed"],
  credit: "Store built by Shuja Ur Rahman, Co-Founder & CEO.",
  meta: {
    title: "Zivaana: an online store for ethnic wear",
    description: "An online store for Zivaana Fashion's women's and kids' ethnic wear, with Razorpay, cash on delivery and order tracking.",
  },
} as const satisfies WorkCase;
