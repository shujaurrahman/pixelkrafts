import type { ComponentType } from "react";
import { PlayGate } from "@/components/motion/play-gate";
import type { ScreenKey } from "@/content/types";
import { AgentsScreen } from "./agents-screen";
import { AiSearchScreen } from "./ai-search-screen";
import { AssistantScreen } from "./assistant-screen";
import { ConsultingScreen } from "./consulting-screen";
import { ErpScreen } from "./erp-screen";
import { LeadsScreen } from "./leads-screen";
import { MobileScreen } from "./mobile-screen";
import { SoftwareScreen } from "./software-screen";
import { StoreScreen } from "./store-screen";
import { VisibilityScreen } from "./visibility-screen";
import { VoiceScreen } from "./voice-screen";
import { WebScreen } from "./web-screen";
import { WhatsappScreen } from "./whatsapp-screen";

const screens: Record<ScreenKey, ComponentType> = {
  whatsapp: WhatsappScreen,
  voice: VoiceScreen,
  "whatsapp-restaurant": () => <WhatsappScreen chat="restaurant" />,
  "voice-restaurant": () => <VoiceScreen call="restaurant" />,
  leads: LeadsScreen,
  erp: ErpScreen,
  store: StoreScreen,
  assistant: AssistantScreen,
  "ai-search": AiSearchScreen,
  agents: AgentsScreen,
  web: WebScreen,
  mobile: MobileScreen,
  software: SoftwareScreen,
  consulting: ConsultingScreen,
  visibility: VisibilityScreen,
};

/**
 * The animated example screen for a product or service. The gate sits above
 * the screen because each screen reads its step from the nearest gate above
 * it; a gate inside the screen's own window would leave it on its last step.
 */
export function OfferingScreen({ screen }: { screen: ScreenKey }) {
  const Screen = screens[screen];
  return (
    <PlayGate>
      <Screen />
    </PlayGate>
  );
}
