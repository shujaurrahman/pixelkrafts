import type { AiEngineId } from "@/components/brand/ai-engines";
import { ctas } from "@/content/global";
import { company } from "@/content/site";
import type { CaseSlug, Cta, OfferingSlug, PageMeta, ServiceSlug } from "@/content/types";

// In the order the page tells it: who we are, the figures, the work, what we do,
// AI search, what we could build next, who for, and what clients say.
export const homePage = {
  meta: {
    title: "AI agent and software development company",
    description:
      "PixelKrafts builds AI agents, websites, online stores, apps and business systems, and gets companies named in AI search (AEO and GEO). See the work.",
  } satisfies PageMeta,
  hero: {
    heading: "The AI-native software company,",
    accent: "built to grow your business.",
    lede: "Websites, apps, business systems and AI agents.",
    cta: ctas.primary,
    secondaryCta: ctas.call,
    // What we make, floating around the sphere; each links to its page.
    orbit: [
      "ai-agents",
      "whatsapp-agent",
      "web-platforms",
      "mobile-apps",
      "business-os",
      "ai-search-visibility",
    ] as const satisfies readonly OfferingSlug[],
    orbitLabel: "What we build",
    // Short names for the globe's labels, in the same order as the orbit.
    tags: ["AI agents", "Chat OS", "Websites", "Mobile apps", "Business OS", "AI search"],
    // Words the stage's plus marks reveal under the pointer: what we build, and for whom.
    words: [
      "AI agents",
      "Visibility OS",
      "Chat OS",
      "Voice OS",
      "Lead OS",
      "Business OS",
      "Commerce OS",
      "Team Brain",
      "Websites",
      "Web apps",
      "Mobile apps",
      "Custom software",
      "AI search",
      "Answer pages",
      "Automation",
      "Workflows",
      "Dashboards",
      "Integrations",
      "CRM",
      "Payments",
      "Retail",
      "Real estate",
      "Manufacturing",
      "Exports",
      "Education",
      "Healthcare",
      "Sales",
      "Support",
      "Operations",
      "Marketing",
      "White-label",
      "Launch",
    ],
    link: { label: "See our work", href: "/work" } satisfies Cta,
    sphereLabel: "A turning globe of dots, with a few lit in violet, standing for the systems we connect.",
  },
  stats: {
    label: `${company.name} in numbers`,
    items: [
      { value: company.stats[0].value, label: company.stats[0].label },
      { value: company.stats[3].value, label: company.stats[3].label },
      { value: company.stats[1].value, label: company.stats[1].label },
      { value: "4", label: "countries" },
    ],
  },
  work: {
    heading: "Selected work",
    // Five clients, one of each kind: a business system, a store, an app, an AI
    // assistant and a website. A wide project takes the full row; the others sit in pairs.
    items: [
      { slug: "material-matters", wide: true },
      { slug: "the-box-co" },
      { slug: "abhimgaao" },
      { slug: "whatsapp-assistant" },
      { slug: "edificio-construction" },
    ] as readonly { slug: CaseSlug; wide?: boolean }[],
  },
  services: {
    heading: "What we do",
    // AI search visibility has the section after this one to itself.
    order: ["ai-agents", "web-platforms", "mobile-apps", "custom-software", "tech-consulting"] as const satisfies readonly ServiceSlug[],
  },
  aiSearch: {
    // The heading reads "When customers ask AI, will it name you?"; on screen the
    // assistants' names turn in place of "AI".
    heading: "When customers ask",
    spoken: "AI",
    accent: "will it name you?",
    engines: ["chatgpt", "gemini", "claude", "perplexity", "google-ai"] as const satisfies readonly AiEngineId[],
    // Four steps, played out for a made-up shop asked about in four assistants.
    demo: ["A buyer asks", "You are missing", "We publish", "AI names you"],
    meter: "Share of answers",
    caption: "Illustrative · made-up shop and sample data",
    link: { label: "AI search visibility", href: "/services/ai-search-visibility" } satisfies Cta,
  },
  ideas: {
    heading: "What we can build for you",
    lede: "Seven systems we would shape around how your business already works.",
    rail: { previous: "Previous", next: "Next" },
  },
  industries: {
    heading: "Who we build for",
  },
} as const;
