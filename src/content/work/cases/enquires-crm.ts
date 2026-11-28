import coverImage from "@/assets/work/enquires-crm/cover.webp";
import type { CaseStudy, Figure } from "@/content/types";

// A diagram drawn from the facts below, as the system is private.
const cover = {
  image: coverImage,
  alt: "Diagram: emails, chats and voice messages become lead records for Eubiq India, SAGA and GLER, read by Gemini with Hugging Face taking over if it fails.",
  illustrative: true,
} satisfies Figure;

export const enquiresCrm = {
  slug: "enquires-crm",
  featured: false,
  meta: {
    title: "Enquires CRM: AI lead entry for three brands",
    description:
      "A lead CRM for Eubiq India, SAGA and GLER: AI turns emails, chats and voice into lead records, and switches models if one fails.",
  },
  title: "Enquires CRM: AI turns emails, chats and voice into lead records",
  client: "Eubiq India, SAGA and GLER",
  clientNote: "Brands of The Sixty One",
  industry: "Sales and lead management",
  location: "India and UAE",
  services: ["AI agents & automation", "Custom software"],
  platform: "Internal web app",
  stack: ["Next.js", "TypeScript", "Gemini", "Hugging Face"],
  year: "2026",
  status: "in-production",
  statusNote: "Private system.",
  summary:
    "A lead CRM shared by three brands. An AI model reads leads that arrive by email, chat or voice and enters them as records. If Gemini fails, Hugging Face takes over automatically.",
  problem:
    "How do three brands capture every lead from email, chat and voice without retyping them?",
  approach: [
    {
      label: "Scope",
      title: "One CRM for three brands",
      body: "Eubiq India, SAGA and GLER work from one lead CRM.",
      signOff: "Client approves the written scope",
    },
    {
      label: "Build",
      title: "Let the model do the typing",
      body: "An AI model reads each email, chat or voice message and fills in the lead record.",
      signOff: "Lead engineer reviews every change before release",
    },
    {
      label: "Release",
      title: "Plan for model outages",
      body: "If Gemini fails, requests move to Hugging Face automatically, so lead entry keeps working.",
      signOff: "Client accepts the release",
    },
  ],
  whatWeBuilt: [
    "AI lead entry from emails, chats and voice",
    "Keeps working if one AI provider goes down",
    "A Next.js and TypeScript web app shared by three brands",
  ],
  outcomes: [
    { text: "Built in 2026 for three brands. No figures published yet.", selfReported: false },
  ],
  card: { fact: "Keeps working if one AI provider goes down", image: cover },
  media: { cover, gallery: [] },
  attribution:
    "Built for The Sixty One's brands. Engineering by Shuja Ur Rahman, Co-Founder & Technical Lead.",
} as const satisfies CaseStudy;
