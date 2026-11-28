import type { Href } from "@/content/types";

/**
 * What clients said about working with us, word for word. These quotes come from the previous
 * pixelkrafts.in site (git d857bed, src/constant/TestimonialVariant.js) and are kept as written.
 * No photos, ratings or stars: only what each client wrote, their name and their role.
 */
export type Voice = {
  quote: string;
  name: string;
  role: string;
  // The case study of the work the client is speaking about, where we have one.
  caseHref?: Href;
};

export const voicesBand = {
  eyebrow: "Client voices",
  heading: "In our clients'",
  accent: "own words.",
  caseLabel: "Read the case",
} as const;

export const voices = [
  {
    quote:
      "Working with PixelKrafts was an excellent experience. They delivered the project on time with exceptional quality. Their professionalism, clear communication, and dedication truly stood out. I would definitely recommend them.",
    name: "Vikram Dhawan",
    role: "Founder, OneVizion",
  },
  {
    quote:
      "Very professional and always on time. Their customer support is excellent. I highly recommend PixelKrafts for any web development work.",
    name: "Afnan Ghani",
    role: "Managing Director, J.K. Global Trading",
    caseHref: "/work/jk-global-trade",
  },
  {
    quote: "Great experience totally satisfied. Thank you for the high-quality and timely delivery.",
    name: "R.A. Malik",
    role: "Director, Truelite Technologies Pvt. Ltd.",
  },
] as const satisfies readonly Voice[];
