import { nextSteps } from "@/content/global";
import type { CaseStatus, CaseStudy, Cta, Figure, IconName, NextSteps } from "@/content/types";

export type CaseState = CaseStatus | "prototype";

/** One part of the build: a short name with an icon, then the sentence that says what it does. */
export type BuiltItem = { icon: IconName; title: string; body: string };

/** A box on a case's system map. */
export type SystemNode = { icon: IconName; label: string; note?: string };

/**
 * How the work fits together, drawn as a map: what comes in on the left, the system we built
 * in the middle with its main parts, and what it sends out on the right. Every box names
 * something the case itself describes.
 */
export type CaseSystem = {
  inputs: { heading: string; nodes: readonly SystemNode[] };
  core: { name: string; parts: readonly string[] };
  outputs: { heading: string; nodes: readonly SystemNode[] };
};

export type WorkCase = Omit<CaseStudy, "status" | "whatWeBuilt"> & {
  status: CaseState;
  whatWeBuilt: readonly BuiltItem[];
  /** The live site captured on a phone, stood beside the desktop screen. */
  screens?: { phone?: Figure };
  system?: CaseSystem;
  /** What the work changed for the client, in plain words, where it has few or no figures. */
  changes?: readonly string[];
};

// The stack in groups, so a long list reads as layers of the build. A tool not named here
// counts as part of the app or site itself.
export type StackGroup = { label: string; icon: IconName; tools: readonly string[] };

export const stackGroups = [
  {
    label: "AI and data",
    icon: "spark",
    tools: [
      "Gemini",
      "GPT",
      "DeepSeek",
      "OpenAI",
      "Hugging Face",
      "Mixtral-8x7B",
      "Keyword search (BM25)",
      "OCR",
      "MediaPipe",
      "OpenCV",
      "scikit-learn",
      "TensorFlow",
      "SHAP",
      "pandas",
      "NumPy",
      "joblib",
      "matplotlib",
      "seaborn",
      "Google Colab",
      "Python",
    ],
  },
  {
    label: "Back end and data",
    icon: "database",
    tools: [
      "PHP",
      "PHP 8.2",
      "MySQL",
      "PostgreSQL",
      "PostgreSQL (Supabase)",
      "Supabase",
      "Supabase Storage",
      "Firebase",
      "Django",
      "Celery",
      "Redis",
      "Flask",
      "Sanity",
      "Clerk",
      "PHPMailer",
      "GitHub API",
      "WhatsApp Cloud API",
      "Open Food Facts API",
      "Google Maps",
    ],
  },
  { label: "Payments", icon: "rupee", tools: ["Razorpay", "Razorpay REST API", "UPI"] },
  {
    label: "Hosting and media",
    icon: "cloud",
    tools: ["Vercel", "Bunny CDN", "Bunny Stream", "LiteSpeed", "LiteSpeed on Hostinger"],
  },
  { label: "Testing", icon: "shield", tools: ["Vitest"] },
] as const satisfies readonly StackGroup[];

const appGroup = { label: "App and site", icon: "browser" } as const;

/** A case's stack in its groups, the app and site first, each group in the case's own order. */
export function groupStack(stack: readonly string[]) {
  const groups = [appGroup, ...stackGroups].map(({ label, icon }) => ({ label, icon, tools: [] as string[] }));
  for (const tool of stack) {
    const at = stackGroups.findIndex((group) => (group.tools as readonly string[]).includes(tool));
    groups[at + 1].tools.push(tool);
  }
  return groups.filter((group) => group.tools.length > 0);
}

type CasePage = { back: Cta; labels: Readonly<Record<string, string | Readonly<Record<string, string>>>>; nextSteps: NextSteps };

export const caseStatusLabels = {
  live: "Live",
  "in-production": "In production",
  "pre-launch": "Pre-launch",
  offline: "Offline",
  prototype: "Prototype",
} as const satisfies Record<CaseState, string>;

export const casePage = {
  back: { label: "All work", href: "/work" },
  labels: {
    eyebrow: "Case study",
    snapshot: "The project at a glance",
    facts: {
      client: "Client",
      industry: "Sector",
      location: "Location",
      services: "Services",
      platform: "Platform",
      year: "When",
      status: "Status",
    },
    // Each section's eyebrow, then its heading where the heading is not the case's own words.
    eyebrows: {
      challenge: "The challenge",
      approach: "Our approach",
      built: "The build",
      system: "How it fits together",
      gallery: "Screens",
      results: "The result",
      stack: "Stack",
      related: "Keep reading",
    },
    headings: {
      approach: "How we approached it",
      built: "What we built",
      system: "From what comes in to what goes out",
      gallery: "From the project",
      results: "Results so far",
      changes: "What changed",
      stack: "Built with",
      related: "Related work",
    },
    systemCore: "What we built",
    signOff: "Sign-off",
    selfReported: "Self-reported",
    selfReportedHint: "Reported by our team, not independently verified.",
    credits: "Credits",
    openImage: "Open full size",
    playFilm: "Play film",
    pauseFilm: "Pause film",
    pager: "Previous and next case",
    previous: "Previous case",
    next: "Next case",
  },
  nextSteps,
} as const satisfies CasePage;
