import coverImage from "@/assets/work/whatsapp-assistant/cover.webp";
import type { CaseStudy, Figure } from "@/content/types";

const cover = {
  image: coverImage,
  alt: 'Illustrative diagram, "Product updates and FAQs, handled on WhatsApp": OpenAI and the WhatsApp Cloud API with outbound and inbound message flows.',
  illustrative: true,
} satisfies Figure;

export const whatsappAssistant = {
  slug: "whatsapp-assistant",
  featured: false,
  meta: {
    title: "The Sixty One: a WhatsApp customer assistant",
    description:
      "An assistant on the WhatsApp Cloud API and OpenAI that sends product updates and answers common questions for The Sixty One's customers.",
  },
  title: "The Sixty One: product updates and FAQs, handled on WhatsApp",
  client: "The Sixty One (61 FZCO)",
  clientNote: "Dubai group behind SAGA, GLER and Eubiq",
  industry: "Electrical hardware brands",
  location: "Dubai, UAE",
  services: ["AI agents & automation"],
  platform: "WhatsApp",
  stack: ["WhatsApp Cloud API", "OpenAI"],
  status: "in-production",
  statusNote: "Private system.",
  summary:
    "An assistant on the WhatsApp Cloud API and OpenAI. It sends product updates to customers and answers their common questions in the same chat.",
  problem:
    "How do you keep customers informed and answer routine questions on WhatsApp without the support team typing every reply?",
  approach: [
    {
      label: "Scope",
      title: "Two jobs only",
      body: "Send product updates out. Answer frequent questions coming in. Nothing else.",
      signOff: "Client approves the written scope",
    },
    {
      label: "Build",
      title: "One channel for both",
      body: "Updates go out through the WhatsApp Cloud API; inbound questions are answered with OpenAI in the same thread.",
      signOff: "Lead engineer reviews every change before release",
    },
    {
      label: "Release",
      title: "Daily use",
      body: "The assistant runs every day and, by our own count, reaches more than a thousand recipients.",
      signOff: "Client approves outbound updates",
    },
  ],
  whatWeBuilt: [
    "Outbound product updates through the WhatsApp Cloud API",
    "Inbound answers to frequent questions, generated with OpenAI",
  ],
  outcomes: [
    { text: "Reaches 1,000+ recipients a day", selfReported: true },
    { text: "78% open rate on updates", selfReported: true },
    { text: "Manual support work cut by 60%", selfReported: true },
  ],
  card: { fact: "1,000+ recipients a day, 78% open rate (self-reported)", image: cover },
  media: { cover, gallery: [] },
  attribution:
    "Built for The Sixty One (61 FZCO), Dubai. Engineering by Shuja Ur Rahman, Co-Founder & Technical Lead.",
} as const satisfies CaseStudy;
