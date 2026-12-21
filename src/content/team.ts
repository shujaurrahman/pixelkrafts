import monisParvez from "@/assets/team/monis-parvez.webp";
import shujaUrRahman from "@/assets/team/shuja-ur-rahman.webp";
import syedFaizanJeelani from "@/assets/team/syed-faizan-jeelani.webp";
import { company } from "@/content/site";
import type { Cta, Figure } from "@/content/types";

/**
 * Zooms a photo into its frame: the point that stays fixed, in percent of the
 * frame, and the zoom factor.
 */
export type PhotoCrop = { x: number; y: number; zoom: number };

export type TeamMember = {
  name: string;
  title: string;
  /** What they work on, in a few words, on a tag over the photo. */
  focus: string;
  /** Someone without a photo yet shows their initials on a dotted panel instead. */
  photo?: Figure;
  /** Photos cut to 4:5 already fill their frame without one. */
  crop?: PhotoCrop;
  links: readonly Cta[];
};

/** Initials for the panel shown in place of a photo: "Akshay Sharma" → "AS". */
export function initials(name: string) {
  return name
    .split(" ")
    .map((word) => word[0])
    .join("");
}

// The people a client works with, founders first. Monis's and Syed's photos are
// cut to the frame's 4:5; Shuja's is a full-length shot, zoomed to the same
// head-and-shoulders framing.
export const team = [
  {
    name: "Shuja Ur Rahman",
    title: "Co-Founder & CEO",
    focus: "AI & engineering",
    photo: { image: shujaUrRahman, alt: "Shuja Ur Rahman" },
    crop: { x: 55, y: 38, zoom: 2.7 },
    links: [{ label: "LinkedIn", href: "https://www.linkedin.com/in/shujaurrahman/" }],
  },
  {
    name: "Syed Faizan Jeelani",
    title: "Co-Founder",
    focus: "Product & UI/UX design",
    photo: { image: syedFaizanJeelani, alt: "Syed Faizan Jeelani" },
    links: [{ label: "LinkedIn", href: "https://www.linkedin.com/in/syed-faizan-jeelani-811378250/" }],
  },
  {
    name: "Monis Parvez",
    title: "Technical Project Lead",
    focus: "Delivery & releases",
    photo: { image: monisParvez, alt: "Monis Parvez" },
    links: [{ label: "LinkedIn", href: "https://www.linkedin.com/in/monis-parvez-061684224/" }],
  },
  {
    name: "Akshay Sharma",
    title: "Business & Partnerships",
    focus: "Partners & clients",
    links: [],
  },
] as const satisfies readonly TeamMember[];

// The headcount, from the company's own figures, so it is stated once.
const people = company.stats[2];

/** The team section on /about. */
export const teamSection = {
  heading: "You work with the people who build it.",
  line: "When you write to us, you hear from one of us or the engineer building your project, not a sales team.",
  people: { value: people.value, label: "engineers, designers, AI and QA specialists" },
} as const;
