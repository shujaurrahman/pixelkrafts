import shujaUrRahman from "@/assets/team/shuja-ur-rahman.webp";
import syedFaizanJeelani from "@/assets/team/syed-faizan-jeelani.webp";
import type { Leader } from "@/content/types";

/**
 * Zooms a photo into its tile: the point that stays fixed, in percent of the
 * tile, and the zoom factor. Tuned for the 4:5 tiles on /about; the square
 * photos in the home people strip reuse it. Photos without one fill the tile
 * from the centre.
 */
export type PhotoCrop = { x: number; y: number; zoom: number };

export type TeamMember = Leader & { crop?: PhotoCrop };

// Monis Pervaz and Rushil Munjal have no title, photo, bio or links yet, so
// they show as compact entries with their initials. Adding a photo and a title
// here gives them a full tile like the founders'.
export const leadership = [
  {
    name: "Shuja Ur Rahman",
    title: "Co-Founder & Technical Lead",
    bio: "Full-stack developer. Leads engineering, AI integration and system architecture.",
    // A full-length 720x1280 photo, cropped chest-up with the eyes about 38% down
    // to match the other portrait, until a headshot replaces it.
    photo: { image: shujaUrRahman, alt: "Shuja Ur Rahman" },
    crop: { x: 55, y: 38, zoom: 2.7 },
    links: [{ label: "LinkedIn", href: "https://www.linkedin.com/in/shujaurrahman/" }],
  },
  {
    name: "Syed Faizan Jeelani",
    title: "Co-Founder & Creative Director",
    bio: "Creative technologist. Leads UI/UX and product design.",
    photo: { image: syedFaizanJeelani, alt: "Syed Faizan Jeelani" },
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/syed-faizan-jeelani-811378250/" },
    ],
  },
  { name: "Monis Pervaz", monogram: "MP" },
  { name: "Rushil Munjal", monogram: "RM" },
] as const satisfies readonly TeamMember[];

// Introduces the leaders on home and /about. From the approved design spec, not the copy deck.
export const leadersLine = "You hear from one of these people, not a sales queue.";
