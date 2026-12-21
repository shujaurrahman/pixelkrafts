import narrow from "@/assets/work/edificio-construction/card-narrow.webp";
import wide from "@/assets/work/edificio-construction/card-wide.webp";
import shot1 from "@/assets/work/edificio-construction/gallery-2.webp";
import shot2 from "@/assets/work/edificio-construction/gallery-3.webp";
import phone from "@/assets/work/edificio-construction/page-phone.webp";
import type { WorkCase } from "../types";

export const edificioConstruction = {
  slug: "edificio-construction",
  name: "Edificio Construction",
  type: "Company website",
  line: "A design-build firm's finished work, one page per job.",
  client: "Edificio Construction Management Inc.",
  place: "Canada and the US",
  year: "2026, with ongoing support",
  kinds: ["websites"],
  services: ["web-platforms"],
  industries: ["real-estate"],
  live: { label: "Visit the site", href: "https://edificiocmi.com/" },
  look: {
    frame: "full",
    background: "#fbe9c0",
    alt: "Edificio's website running off a laptop and down over a ledge, from Building the Future to the industries they build for.",
    wide,
    narrow,
  },
  phone,
  need: "A construction firm wanted its finished jobs to do the talking, on a site that opens fast anywhere.",
  made: "A new website with a page for each job, a photo gallery and a catalogue to download.",
  result: "Clients see real jobs in a tap. The old web links still work, and we still look after the site.",
  figures: [
    { value: "44", label: "photos of finished work" },
    { value: "3", label: "cities served: Mississauga, Saint John, Atlanta" },
  ],
  inside: ["Job pages", "Photo gallery", "PDF catalogue", "Hero film", "Ongoing support"],
  shots: [
    { image: shot1, alt: "Edificio's strengths beside a photo of a finished restaurant." },
    { image: shot2, alt: "The industries Edificio builds for, as a grid of icons." },
  ],
  stack: ["PHP", "Bootstrap", "JavaScript", "Bunny CDN"],
  credit: "Delivered by PixelKrafts, with ongoing IT partner support. Built by Shuja Ur Rahman, Co-Founder & CEO.",
  meta: {
    title: "Edificio: a website for a design-build firm",
    description: "A website for a design-build firm in Canada and the US: a page per finished job, a 44-photo gallery and a catalogue to download.",
  },
} as const satisfies WorkCase;
