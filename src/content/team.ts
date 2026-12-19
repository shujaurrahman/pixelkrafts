import shujaUrRahman from "@/assets/team/shuja-ur-rahman.webp";
import type { Cta, Figure } from "@/content/types";

/**
 * Zooms a photo into its frame: the point that stays fixed, in percent of the
 * frame, and the zoom factor.
 */
export type PhotoCrop = { x: number; y: number; zoom: number };

type TeamMember = { name: string; title: string; photo: Figure; crop: PhotoCrop; links: readonly Cta[] };

/** The founder, shown on /about. The site names no one else. */
export const founder = {
  name: "Shuja Ur Rahman",
  title: "Founder & CEO",
  photo: { image: shujaUrRahman, alt: "Shuja Ur Rahman, founder of PixelKrafts" },
  crop: { x: 55, y: 38, zoom: 2.7 },
  links: [{ label: "LinkedIn", href: "https://www.linkedin.com/in/shujaurrahman/" }],
} as const satisfies TeamMember;

/** The founder's note, in the founder's own words, for the founder block. */
export const founderNote = {
  heading: "You work with the people who build it.",
  note: [
    "I started PixelKrafts to build software that businesses actually use every day: orders that come in on WhatsApp and reach the stock book, quotes that go out in minutes, invoices nobody has to type twice.",
    "When you write to us, you hear from me or the engineer building your project, not a sales team. We agree the plan and the price in writing before any work starts.",
  ],
} as const;
