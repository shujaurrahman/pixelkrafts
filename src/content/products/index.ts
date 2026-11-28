import { aiVisibility } from "./ai-visibility";
import { businessOs } from "./business-os";
import type { ProductPage } from "./detail-types";
import { leadDesk } from "./lead-desk";
import { storeEngine } from "./store-engine";
import { teamAssistant } from "./team-assistant";
import { voiceAgent } from "./voice-agent";
import { whatsappAgent } from "./whatsapp-agent";

export type { ProductDetail, ProductPage } from "./detail-types";
export { productsHub } from "./hub";

// In menu order: AI Visibility first, WhatsApp second, then the rest.
export const products = [
  aiVisibility,
  whatsappAgent,
  voiceAgent,
  leadDesk,
  businessOs,
  storeEngine,
  teamAssistant,
] as const satisfies readonly ProductPage[];
