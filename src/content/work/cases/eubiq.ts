import back from "@/assets/work/eubiq/card-back.webp";
import front from "@/assets/work/eubiq/card-front.webp";
import shot1 from "@/assets/work/eubiq/gallery-1.webp";
import shot2 from "@/assets/work/eubiq/gallery-2.webp";
import type { WorkCase } from "../types";

export const eubiq = {
  slug: "eubiq",
  name: "Eubiq India",
  type: "Product website",
  line: "Hospital bed-head panels, shown in every finish.",
  client: "Eubiq India",
  place: "India",
  year: "2025 to now",
  kinds: ["websites"],
  services: ["web-platforms"],
  industries: ["healthcare", "manufacturing"],
  live: { label: "Visit the site", href: "https://www.eubiq.in/" },
  look: {
    frame: "scene",
    background:
      "radial-gradient(60% 45% at 80% 30%, rgb(92 104 196 / 0.42), transparent), linear-gradient(#15183a, #1d2350 50%, #2a3270)",
    dark: true,
    alt: "Eubiq India's website on a laptop and a phone: a socket glowing blue, and a hospital room with a bed-head panel.",
    back,
    front,
  },
  need: "Hospital buyers could not compare panels and finishes before they spoke to sales.",
  made: "A product website with a page per panel family, technical views and a picker that changes the finish live.",
  result: "Fewer visitors leave at once, and more of them send an enquiry.",
  figures: [
    { value: "22%", label: "more enquiries", ours: true },
    { value: "31%", label: "fewer visitors leaving at once", ours: true },
    { value: "7", label: "finishes to try live" },
  ],
  inside: ["Panel families", "Live finish picker", "Product films", "54-page catalogue", "Made for phones"],
  shots: [
    { image: shot1, alt: "Three Eubiq panel types, each with a photo of a hospital room." },
    { image: shot2, alt: "Eubiq's surface bed-head panels beside a hospital room photo." },
  ],
  stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Bunny CDN", "Vercel"],
  credit: "Built for Eubiq India through The Sixty One (61 FZCO). Engineering led by Shuja Ur Rahman, Co-Founder & CEO.",
  meta: {
    title: "Eubiq India: a website for hospital panels",
    description: "A product website for hospital bed-head panels, live since March 2025, with a page per panel family and seven finishes to try live.",
  },
} as const satisfies WorkCase;
