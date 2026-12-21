import narrow from "@/assets/work/office-clinicals/card-narrow.webp";
import wide from "@/assets/work/office-clinicals/card-wide.webp";
import receptionDay from "@/assets/work/office-clinicals/kalliope-day.webp";
import receptionEvening from "@/assets/work/office-clinicals/kalliope-evening.webp";
import boardroom from "@/assets/work/office-clinicals/neetibagh-evening.webp";
import sitePoster from "@/assets/work/office-clinicals/site.webp";
import breakout from "@/assets/work/office-clinicals/sweco-day.webp";
import type { WorkCase } from "../types";

export const officeClinicals = {
  slug: "office-clinicals",
  name: "Office Clinicals",
  type: "3D website",
  line: "A 3D website for an interiors firm. Scroll, and an office gets built.",
  client: "Office Clinicals, office interiors",
  place: "New Delhi, India",
  year: "December 2026",
  kinds: ["websites"],
  services: ["web-platforms"],
  industries: ["real-estate"],
  live: { label: "Visit the site", href: "https://officeclinical.com/" },
  look: {
    frame: "full",
    background: "#efe9dd",
    alt: "An office floor in 3D, seen from above, going up from bare slab to finished rooms.",
    wide,
    narrow,
    film: { wide: "/media/office-clinicals-wide.mp4", narrow: "/media/office-clinicals-narrow.mp4" },
  },
  need: "An interiors firm sells rooms that do not exist yet. Photos cannot show how a floor comes together.",
  made: "A site that builds one office floor as you scroll, from survey to handover. Then 13 of their projects open as 3D rooms.",
  result: "Visitors turn a room, step inside it and switch day to evening. All in a normal browser, with nothing to install.",
  figures: [
    { value: "16", label: "building stages in one scroll" },
    { value: "13", label: "projects to walk through in 3D" },
    { value: "28", label: "pages" },
  ],
  inside: ["An office built by scrolling", "3D rooms to step into", "Day and evening light", "Material samples", "Site-visit form", "Desk for new enquiries"],
  shots: [
    { image: receptionDay, alt: "A reception as a small 3D room in daylight, its wooden ceiling lifted off to show the inside.", caption: "A project in 3D, by day", bleed: true },
    { image: receptionEvening, alt: "The same reception in the evening, with warm lights on.", caption: "The same room, in the evening", bleed: true },
    { image: breakout, alt: "A breakout space in 3D, with orange seats, plants and a blue stepped ceiling light.", caption: "Drag to turn it", bleed: true },
    { image: boardroom, alt: "A boardroom in 3D in the evening, with people around a long table.", caption: "Then walk through it", bleed: true },
  ],
  film: {
    label: "The site, from first scroll to last",
    caption: "Recorded on the live site. The floor it builds is a sample scheme.",
    loopSrc: "/media/office-clinicals-site.mp4",
    poster: { image: sitePoster, alt: "The site's first screen: Spaces that work, over a 3D model of a city block." },
  },
  stack: ["Next.js", "React", "TypeScript", "Three.js", "GSAP", "Supabase", "Vercel"],
  credit: "Website built by Shuja Ur Rahman, Co-Founder & CEO.",
  meta: {
    title: "Office Clinicals: a 3D website for an interiors firm",
    description:
      "A 3D website for an office interiors firm in New Delhi: a floor that gets built as you scroll, and 13 projects to walk through in the browser.",
  },
} as const satisfies WorkCase;
