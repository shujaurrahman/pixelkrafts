import shot1 from "@/assets/work/61dxb/gallery-1.webp";
import shot2 from "@/assets/work/61dxb/gallery-2.webp";
import desktop from "@/assets/work/61dxb/page.webp";
import phone from "@/assets/work/61dxb/phone.webp";
import type { WorkCase } from "../types";

export const sixtyOneDxb = {
  slug: "61dxb",
  name: "The Sixty One",
  type: "Group website",
  line: "One home for three brands: SAGA, GLER and Eubiq.",
  client: "The Sixty One (61 FZCO)",
  place: "Dubai, UAE",
  year: "2025 to 2026",
  kinds: ["websites"],
  services: ["web-platforms"],
  industries: ["manufacturing"],
  live: { label: "Visit the site", href: "https://61dxb.com/" },
  look: {
    frame: "site",
    background: "radial-gradient(70% 50% at 70% 62%, rgb(0 229 145 / 0.2), transparent), linear-gradient(#050b08, #0c2317)",
    dark: true,
    address: "61dxb.com",
    alt: "The Sixty One's website: Power. Reimagined. in green on black, in a browser and on a phone.",
    desktop,
  },
  phone,
  need: "A Dubai group wanted its three brands in one place, each still itself.",
  made: "A bold group website with a switch between SAGA, GLER and Eubiq.",
  result: "One address for the whole group, and it loads in a blink.",
  figures: [
    { value: "3", label: "brands under one roof" },
  ],
  inside: ["Brand switch", "Product series", "Scroll motion", "Hand-written code"],
  shots: [
    { image: shot1, alt: "The group's three brands, SAGA, Eubiq and GLER, as cards on black." },
    { image: shot2, alt: "The product series of one brand, under the brand switch." },
  ],
  stack: ["HTML", "CSS", "JavaScript", "Vercel", "Bunny CDN"],
  credit: "Built for The Sixty One (61 FZCO), Dubai. Engineering led by Shuja Ur Rahman, Co-Founder & CEO.",
  meta: {
    title: "The Sixty One: one website for three brands",
    description: "A group website for The Sixty One in Dubai, with a switch between its three brands: SAGA, GLER and Eubiq.",
  },
} as const satisfies WorkCase;
