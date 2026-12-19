import type { Service } from "@/content/types";
import { aiAgents } from "./ai-agents";
import { aiSearchVisibility } from "./ai-search-visibility";
import { customSoftware } from "./custom-software";
import { mobileApps } from "./mobile-apps";
import { techConsulting } from "./tech-consulting";
import { webPlatforms } from "./web-platforms";

export { aiSearchStory } from "./ai-search-visibility";
export { servicesHub } from "./hub";

// In menu order: AI search visibility leads.
export const services = [
  aiSearchVisibility,
  aiAgents,
  webPlatforms,
  mobileApps,
  customSoftware,
  techConsulting,
] as const satisfies readonly Service[];
