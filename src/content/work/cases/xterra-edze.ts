import coverImage from "@/assets/work/xterra-edze/cover.webp";
import phoneImage from "@/assets/work/xterra-edze/phone.webp";
import gallery1Image from "@/assets/work/xterra-edze/gallery-1.webp";
import gallery2Image from "@/assets/work/xterra-edze/gallery-2.webp";
import type { Figure } from "@/content/types";
import type { WorkCase } from "../case-page";

const cover = {
  image: coverImage,
  alt: 'xterraedze.com hero, "We build things that matter — to businesses, and to everyone they touch.", with floating cards and a Book a call button.',
} satisfies Figure;

const phone = {
  image: phoneImage,
  alt: "xterraedze.com on a phone: the home page's opening line with Book a call and See the work buttons.",
} satisfies Figure;

const gallery1 = {
  image: gallery1Image,
  alt: "xterraedze.com Technology & Intelligence page: \"Your software and AI, built securely and kept running\", beside an illustrative map of the layers.",
} satisfies Figure;

const gallery2 = {
  image: gallery2Image,
  alt: "An xterraedze.com service page, Websites & Apps: \"Websites, shops and apps that stay fast on your customers' phones\".",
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
  clientNote: "Our parent company",
  industry: "Brand, technology and AI firm in New Delhi, Ludhiana and Saint John",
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
    { icon: "code", title: "The company site", body: "A company site in plain PHP with clean URLs, assembled from shared partials and sections" },
    { icon: "layers", title: "Capability menu", body: "A capability menu with a page per service, 40 in all" },
    { icon: "book", title: "Cases and journal", body: "Anonymized case studies, a journal and an RSS feed" },
    { icon: "bolt", title: "Instant navigation", body: "Internal links that start loading before the click" },
    { icon: "mail", title: "Newsletter", body: "A double opt-in newsletter" },
  ],
  outcomes: [
    { text: "Live with 40 capability pages, a journal and an RSS feed", selfReported: false },
  ],
  card: { fact: "40 capabilities, a page for each", image: cover },
  screens: { phone },
  media: { cover, gallery: [gallery1, gallery2] },
  attribution:
    "Built for our parent company, Xterra Edze Private Limited; PixelKrafts is its software and AI vertical. Engineering by Shuja Ur Rahman.",
} as const satisfies WorkCase;
