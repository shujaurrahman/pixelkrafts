import type { OfferingSlug } from "@/content/types";
import { resolveOffering } from "./shared";
import type { Team } from "./types";

// The product's own name, read from its page, so a rename reaches every line here.
const named = (slug: OfferingSlug) => resolveOffering(slug)?.name ?? "";

// Teams have no page of their own; each is a card on the industries hub, at /industries#<id>.
export const teams: readonly Team[] = [
  {
    id: "sales",
    label: "Sales",
    icon: "target",
    problem: "Leads hide in inboxes and nobody follows up in time.",
    first: `${named("lead-desk")}: every enquiry in one list, typed in by AI, with follow-up reminders.`,
    offerings: ["lead-desk", "whatsapp-agent", "ai-agents"],
    cases: ["enquires-crm"],
  },
  {
    id: "support",
    label: "Customer support",
    icon: "chat",
    problem: "The same questions arrive all day, and customers wait overnight for answers.",
    first: `${named("whatsapp-agent")}, a WhatsApp agent that answers from your own documents and hands hard chats to a person.`,
    offerings: ["whatsapp-agent", "voice-agent", "team-assistant", "ai-agents"],
    cases: ["whatsapp-assistant"],
  },
  {
    id: "operations",
    label: "Operations",
    icon: "repeat",
    problem: "Work moves by copy and paste, and nobody sees the real picture until month end.",
    first: `${named("business-os")}, so quotes, orders, stock and invoices run on one screen.`,
    offerings: ["business-os", "custom-software", "ai-agents"],
    cases: ["material-matters", "powertrack"],
  },
  {
    id: "marketing",
    label: "Marketing",
    icon: "chart",
    problem: "Your website does not convert, and AI tools recommend your competitors.",
    first: "A faster, clearer website, then monthly work to get you named in AI answers.",
    offerings: ["ai-visibility", "ai-search-visibility", "web-platforms"],
    cases: ["eubiq", "edificio-construction"],
  },
];
