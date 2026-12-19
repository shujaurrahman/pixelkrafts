import type { Team } from "./types";

export const teams: readonly Team[] = [
  { id: "sales", label: "Sales", icon: "target", offerings: ["lead-desk", "whatsapp-agent", "ai-agents"] },
  { id: "support", label: "Customer support", icon: "chat", offerings: ["whatsapp-agent", "voice-agent", "team-assistant"] },
  { id: "operations", label: "Operations", icon: "repeat", offerings: ["business-os", "custom-software", "ai-agents"] },
  { id: "marketing", label: "Marketing", icon: "chart", offerings: ["ai-visibility", "ai-search-visibility", "web-platforms"] },
];
