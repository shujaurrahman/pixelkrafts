import coverImage from "@/assets/work/gler/cover.webp";
import type { CaseStudy, Figure } from "@/content/types";

const cover = {
  image: coverImage,
  alt: "61gler.com on a dark background: an exploded product render under a GLER PowerTrack hero, a series menu on the right and an EN/RU language switch.",
  caption: "Product award shown on the client's site",
} satisfies Figure;

export const gler = {
  slug: "gler",
  featured: false,
  meta: {
    title: "GLER: a bilingual site for premium power tracks",
    description:
      "61gler.com for GLER, The Sixty One's premium power-track brand: React and Vite, six series pages on one template, in English and Russian.",
  },
  title: "GLER: a video-led brand site in English and Russian",
  client: "GLER",
  clientNote: "Premium power-track brand of The Sixty One, Dubai",
  industry: "Premium electrical power-track hardware",
  location: "Dubai, UAE",
  services: ["Websites & web apps"],
  platform: "Website in English and Russian",
  stack: ["React 18", "Vite", "React Router", "i18next", "CSS Modules", "Vercel", "Bunny CDN"],
  year: "2026–present",
  status: "live",
  liveLink: { label: "Visit the site", href: "https://www.61gler.com/" },
  summary:
    "61gler.com is the brand site for GLER, The Sixty One's premium power-track line. It is led by video, fully translated into Russian, and hands buyers to the store, the catalog or WhatsApp.",
  problem:
    "How does a premium product line present six series in two languages without six separate builds?",
  approach: [
    {
      label: "Scope",
      title: "One template for six series",
      body: "Hero film, feature cards, video, finishes, photography, specs and a shop link, in the same order on every series page.",
      signOff: "Client approves the template",
    },
    {
      label: "Build",
      title: "Translate everything",
      body: "481 text items per language, in six groups, with Russian pages at their own addresses.",
      signOff: "Lead engineer reviews each preview",
    },
    {
      label: "Release",
      title: "Load media only when needed",
      body: "180+ images and 30 videos from Bunny CDN in lazy grids and a lightbox, with the code split into 10 parts that load only when needed.",
      signOff: "Client approves go-live",
    },
  ],
  whatWeBuilt: [
    "A brand site whose series rail becomes a full-height drawer on mobile",
    "Six series pages on one shared template",
    "English and Russian versions: 481 text items per language",
    "Hand-offs to the PowerTrack store, the catalog PDF and WhatsApp",
  ],
  outcomes: [
    { text: "Live in two languages, with six series pages on one template", selfReported: false },
    { text: "Current build live by April 2026", selfReported: false },
  ],
  // The whole cover fits the card's window with the PowerTrack title in view.
  card: { fact: "481 text items, each in English and Russian", image: cover },
  media: { cover, gallery: [] },
  attribution:
    "Built for GLER through The Sixty One (61 FZCO). Engineering led by Shuja Ur Rahman, Co-Founder & Technical Lead. Product, film and photography are GLER's own.",
} as const satisfies CaseStudy;
