import { aiAgents } from "./ai-agents";
import { aiSearchVisibility } from "./ai-search-visibility";
import { customSoftware } from "./custom-software";
import { mobileApps } from "./mobile-apps";
import { techConsulting } from "./tech-consulting";
import type { Service } from "./types";
import { webPlatforms } from "./web-platforms";

export { aiSearchStory } from "./ai-search-visibility";
export { servicesHub } from "./hub";
export type { Service } from "./types";

// In menu order: AI search visibility leads.
export const services = [
  aiSearchVisibility,
  aiAgents,
  techConsulting,
  webPlatforms,
  mobileApps,
  customSoftware,
] as const satisfies readonly Service[];

// Under every list of tools, so a tool's name never reads as a partnership.
export const stackNote =
  "Tools we have used on client builds. We choose per project; no partner status is implied.";
