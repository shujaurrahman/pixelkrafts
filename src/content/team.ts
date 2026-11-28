import monisParvez from "@/assets/team/monis-parvez.webp";
import rushilMunjal from "@/assets/team/rushil-munjal.webp";
import shujaUrRahman from "@/assets/team/shuja-ur-rahman.webp";
import syedFaizanJeelani from "@/assets/team/syed-faizan-jeelani.webp";
import type { Leader } from "@/content/types";

/**
 * Zooms a photo into its tile: the point that stays fixed, in percent of the
 * tile, and the zoom factor. Tuned for the 4:5 tiles on /about. Photos without
 * one fill the tile from the centre.
 */
export type PhotoCrop = { x: number; y: number; zoom: number };

export type TeamMember = Leader & { crop?: PhotoCrop };

// The founders, then the leads. Rushil's and Monis's photos are cut to the
// tiles' 4:5 already, so they need no crop. Anyone added without a photo and a
// title shows as a compact entry with their initials (the monogram) instead.
export const leadership = [
  {
    name: "Shuja Ur Rahman",
    title: "Co-Founder & Technical Lead",
    bio: "Full-stack developer. Leads engineering, AI integration and system architecture.",
    photo: { image: shujaUrRahman, alt: "Shuja Ur Rahman" },
    crop: { x: 55, y: 38, zoom: 2.7 },
    links: [{ label: "LinkedIn", href: "https://www.linkedin.com/in/shujaurrahman/" }],
  },
  {
    name: "Syed Faizan Jeelani",
    title: "Co-Founder & Creative Director",
    bio: "Creative technologist. Leads UI/UX and product design.",
    photo: { image: syedFaizanJeelani, alt: "Syed Faizan Jeelani" },
    links: [{ label: "LinkedIn", href: "https://www.linkedin.com/in/syed-faizan-jeelani-811378250/" }],
  },
  {
    name: "Rushil Munjal",
    title: "Head of Client Partnerships",
    bio: "Leads client relationships and partnerships.",
    photo: { image: rushilMunjal, alt: "Rushil Munjal" },
    links: [{ label: "LinkedIn", href: "https://www.linkedin.com/in/rushil-munjal-a952b6148/" }],
  },
  {
    name: "Monis Parvez",
    title: "Project Lead",
    bio: "Plans and runs client projects, from kickoff to each weekly release.",
    photo: { image: monisParvez, alt: "Monis Parvez" },
    links: [{ label: "LinkedIn", href: "https://www.linkedin.com/in/monis-parvez-061684224/" }],
  },
] as const satisfies readonly TeamMember[];

export const leadersLine = "You hear from one of these people, not a sales queue.";
