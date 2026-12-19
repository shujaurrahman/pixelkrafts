import type { WorkCase } from "../types";

export const amuPapers = {
  slug: "amu-papers",
  name: "AMU Papers",
  type: "AI study tool",
  line: "Past exam papers, with an AI-drafted answer to every question.",
  client: "Students of Aligarh Muslim University",
  place: "Aligarh, India",
  year: "2024",
  kinds: ["ai"],
  services: ["ai-agents", "web-platforms"],
  industries: ["education"],
  status: "No longer online.",
  tint: "#e9e6f2",
  need: "Past papers were scattered, and none came with answers.",
  made: "Students upload a paper. The site reads the questions and an AI drafts the answers.",
  result: "Over a thousand students used it.",
  figures: [{ value: "1,000+", label: "students", ours: true }],
  inside: ["Reads scanned papers", "Drafts answers", "Pays contributors by UPI"],
  shots: [],
  stack: ["PHP", "MySQL", "OCR", "Mixtral-8x7B"],
  credit: "Built solo by our founder Shuja Ur Rahman in 2024, from product to backend and admin.",
  meta: {
    title: "AMU Papers: past papers with AI answers",
    description: "Past exam papers for students of Aligarh Muslim University, with an AI-drafted answer to every question. Built in 2024.",
  },
} as const satisfies WorkCase;
