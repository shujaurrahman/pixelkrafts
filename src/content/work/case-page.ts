import { nextSteps } from "@/content/global";
import type { CaseStatus, CaseStudy, Cta, NextSteps } from "@/content/types";

// "prototype" marks a proof of concept on sample or synthetic data, never run for a client.
// CaseStatus in content/types.ts has no such value, so the work pages widen it here.
export type CaseState = CaseStatus | "prototype";
export type WorkCase = Omit<CaseStudy, "status"> & { status: CaseState };

// Copy shared by every case study page; each module in cases/ supplies the rest.
type CasePage = {
  back: Cta;
  labels: Readonly<Record<string, string | Readonly<Record<string, string>>>>;
  nextSteps: NextSteps;
};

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
    // Over the facts beside the story.
    factsHeading: "How it was built",
    facts: {
      client: "Client",
      industry: "Industry",
      location: "Location",
      services: "Services",
      platform: "Platform",
      year: "When",
      status: "Status",
    },
    problem: "The question",
    // Eyebrows over the story's sections, read in order after the question.
    sections: { approach: "The plan", built: "The build", outcomes: "The result" },
    approach: "How we approached it",
    signOff: "Sign-off",
    built: "What we built",
    outcomes: "Results so far",
    selfReported: "Self-reported",
    selfReportedHint: "Reported by our team, not independently verified.",
    stack: "Stack",
    credits: "Credits",
    gallery: "From the project",
    // Under an illustrative diagram, which opens on its own at full size.
    openImage: "Open full size",
    playFilm: "Play film",
    pauseFilm: "Pause film",
    moreWorkEyebrow: "Keep reading",
    moreWork: "More work",
    pager: "Previous and next case",
    previous: "Previous case",
    next: "Next case",
  },
  nextSteps,
} as const satisfies CasePage;
