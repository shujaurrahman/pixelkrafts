import type { ComponentType } from "react";
import type { ScreenKey } from "@/content/types";
import { AgentsScreen } from "./agents-screen";
import { AiSearchScreen } from "./ai-search-screen";
import { AssistantScreen } from "./assistant-screen";
import { ErpScreen } from "./erp-screen";
import { LeadsScreen } from "./leads-screen";
import { MobileScreen } from "./mobile-screen";
import { SoftwareScreen } from "./software-screen";
import { StoreScreen } from "./store-screen";
import { WebScreen } from "./web-screen";
import { WhatsappScreen } from "./whatsapp-screen";

const screens: Record<ScreenKey, ComponentType> = {
  whatsapp: WhatsappScreen,
  leads: LeadsScreen,
  erp: ErpScreen,
  store: StoreScreen,
  assistant: AssistantScreen,
  "ai-search": AiSearchScreen,
  agents: AgentsScreen,
  web: WebScreen,
  mobile: MobileScreen,
  software: SoftwareScreen,
};

/** The animated example screen for a product or service. */
export function OfferingScreen({ screen }: { screen: ScreenKey }) {
  const Screen = screens[screen];
  return <Screen />;
}
