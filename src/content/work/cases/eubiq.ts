import coverImage from "@/assets/work/eubiq/cover.webp";
import cardImage from "@/assets/work/eubiq/card.webp";
import gallery1 from "@/assets/work/eubiq/gallery-1.webp";
import gallery2 from "@/assets/work/eubiq/gallery-2.webp";
import type { CaseStudy, Figure } from "@/content/types";

const cover = {
  image: coverImage,
  alt: "Eubiq home page with the brand's healthcare headline, on soft grey beside a photo of a hospital bed-head panel.",
} satisfies Figure;

export const eubiq = {
  slug: "eubiq",
  featured: false,
  meta: {
    title: "Eubiq India: a product site for hospital panels",
    description:
      "eubiq.in went from an empty domain to a Next.js 15 product site for hospital bed-head panels, live since March 2025, with a seven-finish color picker.",
  },
  title: "Eubiq India: hospitals see every panel and finish before they call sales",
  client: "Eubiq India",
  clientNote: "Hospital bed-head panels",
  industry: "Healthcare infrastructure",
  location: "India",
  services: ["Websites & web apps"],
  platform: "Website",
  stack: [
    "Next.js 15",
    "React 19",
    "TypeScript",
    "Tailwind CSS",
    "Framer Motion",
    "Swiper",
    "hls.js",
    "Bunny CDN",
    "Bunny Stream",
    "Vercel",
  ],
  year: "Live since March 2025",
  status: "live",
  liveLink: { label: "Visit the site", href: "https://www.eubiq.in/" },
  summary:
    "eubiq.in went from an empty domain to a Next.js 15 product site for hospital bed-head panels, live by March 2025. Buyers compare every panel and finish before they contact sales.",
  problem:
    "How do hospital buyers compare panel configurations and finishes online, before they speak to sales?",
  approach: [
    {
      label: "Scope",
      title: "One template per product family",
      body: "Surface, Recess and Modular panels share one template with tabbed technical views, so every new product follows the same pattern.",
      signOff: "Client approves the page structure",
    },
    {
      label: "Build",
      title: "Serve heavy media fast",
      body: "Renders, the 54-page catalog and product films stream from Bunny CDN; 13 pages are built ahead of time and served from Vercel's Mumbai servers.",
      signOff: "Lead engineer reviews each preview",
    },
    {
      label: "Release",
      title: "Keep selling off the brand site",
      body: "A sticky Shop Now sends PowerTrack buyers to powertrack.online. Panel inquiries go to phone, email or WhatsApp.",
      signOff: "Client approves go-live",
    },
  ],
  whatWeBuilt: [
    "13 pages built ahead of time and served from Vercel's Mumbai servers",
    "One product-family template with tabbed technical views and a live seven-finish color picker",
    "Renders, the 54-page catalog and product films on Bunny CDN and Bunny Stream",
    "A dedicated mobile hero and a full-screen numbered menu",
  ],
  outcomes: [
    { text: "Bounce rate cut by 31%", selfReported: true },
    { text: "Inquiries up 22%", selfReported: true },
    { text: "Live since March 2025 and still in production", selfReported: false },
  ],
  card: {
    fact: "From an empty domain to a live product site by March 2025",
    image: {
      image: cardImage,
      alt: "Eubiq home page with the brand's healthcare headline above a close-up of a bed-head panel with a row of sockets.",
    },
  },
  media: {
    cover,
    gallery: [
      {
        image: gallery1,
        alt: 'Eubiq "Discover Your Perfect Fit" section with three cards on installation, custom builds and power management.',
      },
      {
        image: gallery2,
        alt: "Eubiq Surface Bed Head Panels section: a hospital room photo beside a dark navy description card.",
      },
    ],
  },
  attribution:
    "Built for Eubiq India through The Sixty One (61 FZCO). Engineering led by Shuja Ur Rahman, Co-Founder & Technical Lead.",
} as const satisfies CaseStudy;
