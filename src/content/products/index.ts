import type { Product } from "@/content/types";
import { aiVisibility } from "./ai-visibility";
import { businessOs } from "./business-os";
import { leadDesk } from "./lead-desk";
import { storeEngine } from "./store-engine";
import { teamAssistant } from "./team-assistant";
import { voiceAgent } from "./voice-agent";
import { whatsappAgent } from "./whatsapp-agent";

export { productsHub } from "./hub";

// In menu order: the newest first.
export const products = [
  aiVisibility,
  whatsappAgent,
  voiceAgent,
  leadDesk,
  businessOs,
  storeEngine,
  teamAssistant,
] as const satisfies readonly Product[];
