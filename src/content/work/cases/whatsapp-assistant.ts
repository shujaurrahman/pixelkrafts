import type { WorkCase } from "../types";

export const whatsappAssistant = {
  slug: "whatsapp-assistant",
  name: "WhatsApp assistant",
  type: "AI assistant",
  line: "Sends product updates and answers customers in the same chat.",
  client: "The Sixty One",
  place: "Dubai, UAE",
  kinds: ["ai"],
  services: ["ai-agents"],
  industries: ["retail", "manufacturing"],
  status: "In daily use. A private system.",
  look: {
    frame: "drawn-phones",
    background: "linear-gradient(#e2f6de, #b4e2af)",
    alt: "Example WhatsApp chats: a product update sent to a customer, and a product question answered.",
    screens: ["whatsapp-update", "whatsapp-faq"],
  },
  need: "The support team was typing the same answers on WhatsApp all day.",
  made: "An assistant that sends product updates and answers the common questions by itself, in the same chat.",
  result: "The team types far less, and most customers open what they are sent.",
  figures: [
    { value: "1,000+", label: "people reached a day", ours: true },
    { value: "78%", label: "of updates opened", ours: true },
    { value: "60%", label: "less typing for support", ours: true },
  ],
  inside: ["Product updates", "Instant answers", "Official WhatsApp API"],
  shots: [],
  stack: ["WhatsApp Cloud API", "OpenAI"],
  credit: "Built for The Sixty One (61 FZCO), Dubai. Engineering by Shuja Ur Rahman, Co-Founder & CEO.",
  meta: {
    title: "The Sixty One: a WhatsApp customer assistant",
    description: "A WhatsApp assistant for a Dubai hardware group. It sends product updates and answers common customer questions in the same chat.",
  },
} as const satisfies WorkCase;
