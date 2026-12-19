import type { WorkCase } from "../types";

export const aiFeasibilityAnalyzer = {
  slug: "ai-feasibility-analyzer",
  name: "AI Feasibility Analyzer",
  type: "AI prototype",
  line: "Tells a business if it is ready for AI, and why.",
  client: "Our founder's own project",
  place: "India",
  year: "November 2024",
  kinds: ["ai"],
  services: ["tech-consulting", "ai-agents"],
  industries: [],
  status: "A prototype, trained on made-up data.",
  live: { label: "See the code on GitHub", href: "https://github.com/shujaurrahman/ai-integration-feasibility" },
  tint: "#ece7f8",
  need: "Businesses ask if AI is worth it yet, and get opinions instead of reasons.",
  made: "A short form. A model weighs 11 facts about the business and shows what pushed the answer each way.",
  result: "A yes or no that comes with its reasons.",
  figures: [],
  inside: ["11 business facts", "Reasons for every answer", "Simple form"],
  shots: [],
  stack: ["Python", "scikit-learn", "SHAP", "Flask"],
  credit: "Built solo by our founder Shuja Ur Rahman in November 2024: the data, the model and the Flask app.",
  meta: {
    title: "AI Feasibility Analyzer: is a business ready for AI?",
    description: "A prototype that tells a business if it is ready for AI and shows the reasons. Trained on made-up data for 1,000 businesses.",
  },
} as const satisfies WorkCase;
