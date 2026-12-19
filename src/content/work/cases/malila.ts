import cover from "@/assets/work/malila/cover.webp";
import shot1 from "@/assets/work/malila/gallery-1.webp";
import shot2 from "@/assets/work/malila/gallery-2.webp";
import type { WorkCase } from "../types";

export const malila = {
  slug: "malila",
  name: "Malila & Co.",
  type: "App and launch film",
  line: "A nutrition app built around Indian meals.",
  client: "Malila & Co., healthy restaurants",
  place: "India",
  year: "2026",
  kinds: ["apps"],
  services: ["mobile-apps", "web-platforms"],
  industries: ["healthcare", "retail"],
  status: "A working prototype, before launch.",
  tint: "#f2dfcf",
  look: {
    frame: "picture",
    alt: "The launch film's title: India eats by the katori, beside a line drawing of a bowl.",
    picture: cover,
    edge: "#000000",
  },
  need: "Nutrition apps count in grams and cups. Indian homes cook in katoris, rotis and tadka.",
  made: "An app that logs a meal typed in Hinglish, in Indian portions, and works offline. And the film to launch it.",
  result: "A brand with a working app and a film to show, before it opens.",
  figures: [],
  inside: ["Katori and roti portions", "Type meals in Hinglish", "Tadka adjuster", "Barcode scan", "Recipes read aloud in Hindi", "Works offline"],
  shots: [
    { image: shot1, alt: "Film frame: Same dal, different tadka, with four oil levels on a katori of dal." },
    { image: shot2, alt: "Film frame: Log it in Hinglish, with a typed meal split into foods." },
  ],
  film: {
    label: "From the launch film",
    caption: "Some screens in the film differ from the current prototype.",
    loopSrc: "/media/malila-loop.mp4",
    poster: { image: cover, alt: "Title card from the launch film: India eats by the katori." },
  },
  stack: ["HTML", "CSS", "JavaScript", "Service worker", "Open Food Facts", "Web Speech API"],
  credit: "PixelKrafts, for Malila & Co.",
  meta: {
    title: "Malila & Co.: a nutrition app for Indian meals",
    description: "A nutrition app that counts in katoris and rotis and understands Hinglish, with a launch film. A working prototype, before launch.",
  },
} as const satisfies WorkCase;
