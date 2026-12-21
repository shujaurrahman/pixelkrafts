import shot1 from "@/assets/work/material-matters-estore/gallery-1.webp";
import shot2 from "@/assets/work/material-matters-estore/gallery-2.webp";
import desktop from "@/assets/work/material-matters-estore/page.webp";
import phone from "@/assets/work/material-matters-estore/page-phone.webp";
import type { WorkCase } from "../types";

export const materialMattersEstore = {
  slug: "material-matters-estore",
  name: "Material Matters eStore",
  type: "Online store",
  line: "An office-chair store with GST prices, delivery and installation.",
  client: "Material Matters",
  place: "New Delhi, India",
  year: "2026",
  kinds: ["stores"],
  services: ["web-platforms"],
  industries: ["retail"],
  live: { label: "Visit the store", href: "https://estore.materialmatters.in/" },
  look: {
    frame: "site",
    background: "linear-gradient(#e2e7e1, #b7c6b6)",
    address: "estore.materialmatters.in",
    alt: "The Material Matters chair store: a row of office chairs, in a browser and on a phone.",
    desktop,
  },
  phone,
  need: "A company that furnishes offices wanted to sell chairs online, with a proper GST invoice and someone to install them.",
  made: "A chair store with prices that include GST, delivery worked out from the pincode, and a price for every frame, seat and base.",
  result: "Offices and homes across India choose, pay and track a chair without a phone call.",
  figures: [
    { value: "4", label: "chair collections" },
    { value: "12", label: "city pages with delivery times" },
  ],
  inside: ["GST prices", "GST invoice on every order", "Delivery by pincode", "Order tracking", "Bulk orders", "Razorpay"],
  shots: [
    { image: shot1, alt: "The Verta High Back chair's page, with photos, the GST price and its options." },
    { image: shot2, alt: "All office chairs, with filters for use, price and back height." },
  ],
  stack: ["Next.js", "Supabase", "Clerk", "Razorpay", "Vercel"],
  credit: "Store built by Shuja Ur Rahman, Co-Founder & CEO.",
  meta: {
    title: "Material Matters eStore: office chairs online",
    description: "An online store for office chairs: prices with GST, an invoice on every order, delivery by pincode, installation and order tracking.",
  },
} as const satisfies WorkCase;
