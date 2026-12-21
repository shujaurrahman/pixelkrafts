import type { WorkCase } from "../types";

export const enquiresCrm = {
  slug: "enquires-crm",
  name: "Enquiries CRM",
  type: "AI sales system",
  line: "AI turns emails, chats and voice notes into sales leads.",
  client: "Eubiq India, SAGA and GLER",
  place: "India and UAE",
  year: "2026",
  kinds: ["systems", "ai"],
  services: ["ai-agents", "custom-software"],
  industries: ["manufacturing", "retail"],
  status: "In daily use. A private system.",
  look: {
    frame: "drawn",
    background: "linear-gradient(#e4eef8, #b3cdea)",
    address: "Enquiries CRM",
    alt: "An example lead inbox: enquiries from email, chat and voice, each turned into a lead.",
    screen: "leads",
  },
  need: "Three brands were copying enquiries by hand from email, chat and voice notes.",
  made: "One shared system where AI reads each message and fills in the lead.",
  result: "No more retyping. If one AI service goes down, another takes over by itself.",
  figures: [
    { value: "3", label: "brands on one system" },
    { value: "3", label: "ways in: email, chat, voice" },
  ],
  inside: ["Reads email, chat and voice", "Fills in the lead", "Shared by three brands", "Backup AI"],
  shots: [],
  stack: ["Next.js", "TypeScript", "Gemini", "Hugging Face"],
  credit: "Built for The Sixty One's brands. Engineering by Shuja Ur Rahman, Co-Founder & CEO.",
  meta: {
    title: "Enquiries CRM: AI that fills in the leads",
    description: "A shared sales system for Eubiq India, SAGA and GLER. AI reads emails, chats and voice notes and fills in each lead.",
  },
} as const satisfies WorkCase;
