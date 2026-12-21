import narrow from "@/assets/work/saga/card-narrow.webp";
import wide from "@/assets/work/saga/card-wide.webp";
import shot1 from "@/assets/work/saga/gallery-2.webp";
import shot2 from "@/assets/work/saga/gallery-3.webp";
import type { WorkCase } from "../types";

export const saga = {
  slug: "saga",
  name: "SAGA",
  type: "Brand website",
  line: "A film-led brand site that hands buyers to the store.",
  client: "SAGA, a power-track brand from Dubai",
  place: "UAE and India",
  year: "2025 to now",
  kinds: ["websites"],
  services: ["web-platforms"],
  industries: ["manufacturing", "retail"],
  live: { label: "Visit the site", href: "https://www.61saga.com/" },
  look: {
    frame: "full",
    background: "#06060b",
    dark: true,
    alt: "SAGA's website on a laptop and a phone in a dark room, its film playing on both screens.",
    wide,
    narrow,
    film: { wide: "/media/saga-wide.mp4", narrow: "/media/saga-narrow.mp4" },
  },
  need: "SAGA wanted its product to look its best and still send each visitor somewhere useful.",
  made: "A website led by film and product images, with one tap to the store, WhatsApp or the catalogue.",
  result: "A brand site that stands beside the big names and feeds the store.",
  figures: [
    { value: "13", label: "pages" },
    { value: "~60", label: "product images" },
    { value: "97", label: "community videos" },
  ],
  inside: ["Film hero", "Scroll effects", "Product images", "Community videos", "Catalogue", "One tap to the store"],
  shots: [
    { image: shot1, alt: "A SAGA slide headed A new era of innovation, with a photo of a kitchen." },
    { image: shot2, alt: "SAGA's reasons to buy, as a row of cards around one lit in green." },
  ],
  stack: ["Next.js", "React", "Tailwind CSS", "GSAP", "Bunny CDN", "Vercel"],
  credit:
    "Built for SAGA through The Sixty One (61 FZCO). Engineering led by Shuja Ur Rahman, Co-Founder & CEO. Film, renders and photography are SAGA's own.",
  meta: {
    title: "SAGA: a film-led brand website",
    description: "A film-led website for SAGA, a modular power-track brand from Dubai, with one tap to the store, WhatsApp or the catalogue.",
  },
} as const satisfies WorkCase;
