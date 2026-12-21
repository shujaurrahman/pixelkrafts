import back from "@/assets/work/material-matters/card-back.webp";
import front from "@/assets/work/material-matters/card-front.webp";
import shot1 from "@/assets/work/material-matters/store-1.webp";
import shot2 from "@/assets/work/material-matters/store-2.webp";
import type { WorkCase } from "../types";

export const materialMatters = {
  slug: "material-matters",
  name: "Material Matters",
  type: "Business system and store",
  line: "One system runs their quotes, GST invoices, purchasing and online store.",
  client: "Material Matters, SAGA's India distributor",
  place: "India",
  year: "2025 to now",
  kinds: ["systems", "stores", "ai"],
  services: ["custom-software", "ai-agents", "web-platforms"],
  industries: ["manufacturing", "retail"],
  status: "In daily use. The store is public, the system is private.",
  live: { label: "Visit the store", href: "https://www.materialmatters.in/" },
  look: {
    frame: "scene",
    background:
      "radial-gradient(60% 45% at 76% 40%, rgb(255 253 249 / 0.85), transparent), linear-gradient(#efebe4, #e9e3d9 55%, #d9d0c2)",
    alt: "The Material Matters site on a laptop and a phone: a furnished office, and rooms by type.",
    back,
    front,
  },
  need: "A furniture distributor wanted one product list behind every quote, invoice, purchase order and the website.",
  made: "A system for sales, purchasing, accounts and HR, a new online store on the same list, and an assistant that answers staff questions.",
  result: "A product is edited once and is right everywhere. Their old website moved over without losing a file.",
  figures: [
    { value: "917", label: "products in one list" },
    { value: "1,371", label: "files moved, none lost" },
    { value: "4", label: "teams on one system" },
  ],
  inside: ["Quotes", "GST invoices", "Purchase orders", "Accounts", "HR", "Online store", "Razorpay payments", "Staff assistant"],
  shots: [
    { image: shot1, alt: "The store's photo wall of finished offices, under the line Every space, every surface." },
    { image: shot2, alt: "Five office chairs side by side in the store, with a button to shop chairs online." },
  ],
  stack: ["Next.js", "TypeScript", "PostgreSQL", "Supabase", "Clerk", "Razorpay", "Gemini", "GPT", "DeepSeek"],
  credit: "Built for Material Matters through The Sixty One (61 FZCO). Engineering by Shuja Ur Rahman, Co-Founder & CEO.",
  meta: {
    title: "Material Matters: business system and online store",
    description:
      "One system for a furniture distributor in India: quotes, GST invoices, purchasing, accounts and HR, with an online store on the same 917-product list.",
  },
} as const satisfies WorkCase;
