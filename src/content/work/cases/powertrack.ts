import shot1 from "@/assets/work/powertrack/gallery-1.webp";
import shot2 from "@/assets/work/powertrack/gallery-2.webp";
import desktop from "@/assets/work/powertrack/page.webp";
import phone from "@/assets/work/powertrack/page-phone.webp";
import type { WorkCase } from "../types";

export const powertrack = {
  slug: "powertrack",
  name: "PowerTrack",
  type: "Online store",
  line: "SAGA's own store for India, where shoppers build a pack and pay online.",
  client: "SAGA, a power-track brand from Dubai",
  place: "India",
  year: "2025 to now",
  kinds: ["stores"],
  services: ["web-platforms", "custom-software"],
  industries: ["retail", "manufacturing"],
  live: { label: "Visit the store", href: "https://www.powertrack.online/" },
  look: {
    frame: "site",
    background: "linear-gradient(#071a38, #10457f)",
    dark: true,
    address: "powertrack.online",
    alt: "The PowerTrack store: a black power track with round sockets, in a browser and on a phone.",
    desktop,
  },
  phone,
  need: "SAGA wanted to sell mixed product packs online without the cart, the payment or the delivery going wrong.",
  made: "A store with Razorpay checkout, a pack builder that only lets a complete pack into the cart, and an admin the team runs it from.",
  result: "SAGA sells direct to buyers across India. Every release is tested before it goes live, checkout first.",
  figures: [
    { value: "1,043", label: "automatic tests before each release", ours: true },
    { value: "538", label: "of them on checkout and payment", ours: true },
    { value: "18", label: "admin screens", ours: true },
  ],
  inside: ["Pack builder", "Razorpay checkout", "Abandoned-cart emails", "Shipping labels", "Google Shopping feed", "Store admin"],
  shots: [
    { image: shot1, alt: "PowerTrack's page on the system, with the product in three photos." },
    { image: shot2, alt: "PowerTrack's product list with prices, stock and Add to Cart buttons." },
  ],
  stack: ["Next.js", "TypeScript", "Sanity", "Clerk", "Razorpay", "Bunny CDN", "Vercel"],
  credit: "Built for SAGA through The Sixty One (61 FZCO), run with Material Matters. Engineering led by Shuja Ur Rahman, Co-Founder & CEO.",
  meta: {
    title: "PowerTrack: SAGA's online store for India",
    description: "SAGA's own online store for India, with a pack builder, Razorpay checkout, a full store admin and tests before every release.",
  },
} as const satisfies WorkCase;
