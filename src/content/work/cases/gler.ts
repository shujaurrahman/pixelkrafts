import desktop from "@/assets/work/gler/cover.webp";
import shot1 from "@/assets/work/gler/gallery-1.webp";
import phone from "@/assets/work/gler/phone.webp";
import type { WorkCase } from "../types";

export const gler = {
  slug: "gler",
  name: "GLER",
  type: "Brand website",
  line: "A premium brand site in English and Russian.",
  client: "GLER, a premium power-track brand",
  place: "Dubai, UAE",
  year: "2026",
  kinds: ["websites"],
  services: ["web-platforms"],
  industries: ["manufacturing", "retail"],
  live: { label: "Visit the site", href: "https://www.61gler.com/" },
  look: {
    frame: "site",
    background: "linear-gradient(#12181b, #2b3a41)",
    dark: true,
    address: "61gler.com",
    alt: "GLER's website: the parts of a power track floating apart on a dark background, in a browser and on a phone.",
    desktop,
  },
  phone,
  need: "A premium line had six product series to show, in two languages.",
  made: "A video-led website with one design shared by all six series, fully in English and Russian.",
  result: "New text or a new series goes in once and shows up right in both languages.",
  figures: [
    { value: "6", label: "product series" },
    { value: "2", label: "languages" },
  ],
  inside: ["Film on every series", "English and Russian", "Made for phones", "Catalogue", "One tap to the store"],
  shots: [{ image: shot1, alt: "GLER's Linear Series page: a full-height film and the menu of series." }],
  stack: ["React", "Vite", "i18next", "Bunny CDN", "Vercel"],
  credit:
    "Built for GLER through The Sixty One (61 FZCO). Engineering led by Shuja Ur Rahman, Co-Founder & CEO. Product, film and photography are GLER's own.",
  meta: {
    title: "GLER: a brand website in two languages",
    description: "A video-led website for GLER, a premium power-track brand from Dubai: six product series, in English and Russian.",
  },
} as const satisfies WorkCase;
