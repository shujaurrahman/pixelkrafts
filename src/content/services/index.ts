import type { Offering } from "@/content/types";
import { aiAgents } from "./ai-agents";
import { aiSearchVisibility } from "./ai-search-visibility";
import { customSoftware } from "./custom-software";
import { mobileApps } from "./mobile-apps";
import { webPlatforms } from "./web-platforms";

export { servicesHub } from "./hub";

// In menu order.
export const services = [
  aiAgents,
  webPlatforms,
  mobileApps,
  customSoftware,
  aiSearchVisibility,
] as const satisfies readonly Offering[];

// Under every list of tools, so a tool's name never reads as a partnership.
export const stackNote =
  "Tools we have used on client builds. We choose per project; no partner status is implied.";
