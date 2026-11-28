import coverImage from "@/assets/work/xterra-edze/cover.webp";
import type { CaseStudy, Figure } from "@/content/types";

const cover = {
  image: coverImage,
  alt: 'xterraedze.com hero, "We build things that matter — to businesses, and to everyone they touch.", with floating cards and a Book a call button.',
} satisfies Figure;

export const xterraEdze = {
  slug: "xterra-edze",
  featured: false,
  meta: {
    title: "Xterra Edze: a 40-capability company site",
    description:
      "xterraedze.com for a brand, technology and AI firm: plain PHP pages, a page per capability, a journal with RSS and a double opt-in newsletter.",
  },
  title: "Xterra Edze: 40 capabilities, one clear company site",
  client: "Xterra Edze",
  clientNote: "Brand, technology and AI firm in New Delhi, Ludhiana and Saint John",
  industry: "Brand, technology and AI consultancy",
  location: "India and Canada",
  services: ["Websites & web apps"],
  platform: "Website",
  stack: ["PHP", "JavaScript", "CSS", "LiteSpeed"],
  year: "2026",
  status: "live",
  liveLink: { label: "Visit the site", href: "https://xterraedze.com/" },
  summary:
    "xterraedze.com, from architecture to launch: plain PHP pages built from shared parts, a page for each of 40 capabilities, and one form for questions, briefs and requests for quotes.",
  problem:
    "How does a firm with 40 capabilities present them so each buyer finds the one they need?",
  approach: [
    {
      label: "Scope",
      title: "One menu, a page per capability",
      body: "Every service gets its own page under one capability menu, so visitors go straight to what they need.",
      signOff: "Client approves the capability list",
    },
    {
      label: "Build",
      title: "Shared parts, no framework",
      body: "Pages assembled from shared partials and sections, with clean URLs. Internal links start loading before the click.",
      signOff: "Lead engineer reviews each preview",
    },
    {
      label: "Release",
      title: "One way in",
      body: "One contact form takes questions, briefs and requests for quotes. Newsletter sign-ups confirm by email within seven days, and every email can unsubscribe.",
      signOff: "Client approves go-live",
    },
  ],
  whatWeBuilt: [
    "A company site in plain PHP with clean URLs, assembled from shared partials and sections",
    "A capability menu with a page per service, 40 in all",
    "Anonymized case studies, a journal and an RSS feed",
    "Internal links that start loading before the click",
    "A double opt-in newsletter",
  ],
  outcomes: [
    { text: "Live with 40 capability pages, a journal and an RSS feed", selfReported: false },
  ],
  card: { fact: "40 capabilities, a page for each", image: cover },
  media: { cover, gallery: [] },
  attribution:
    "Consulting role (Xterra Edze · PixelKrafts). Built by Shuja Ur Rahman as technical consultant.",
} as const satisfies CaseStudy;
