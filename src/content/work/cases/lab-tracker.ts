import type { WorkCase } from "../types";

export const labTracker = {
  slug: "lab-tracker",
  name: "Lab Tracker",
  type: "Teaching system",
  line: "Follows students' lab work through GitHub and reports to teachers.",
  client: "Computer Science, Aligarh Muslim University",
  place: "Aligarh, India",
  year: "October 2024",
  kinds: ["systems"],
  services: ["custom-software"],
  industries: ["education"],
  status: "Archived.",
  live: { label: "See the code on GitHub", href: "https://github.com/azmisaud/LabTracker" },
  tint: "#e1e8ee",
  need: "Teachers were checking each student's weekly lab work by hand.",
  made: "A system that reads the work from each student's GitHub and writes the report.",
  result: "Teachers spend far less time on reports.",
  figures: [{ value: "60%", label: "less reporting by hand", ours: true }],
  inside: ["GitHub sync", "Weekly problems", "Teacher reports"],
  shots: [],
  stack: ["Django", "Celery", "Redis", "PostgreSQL", "GitHub API"],
  credit:
    "Built by a student team at Aligarh Muslim University in October 2024; our founder Shuja Ur Rahman built the navigation UI.",
  meta: {
    title: "Lab Tracker: lab work followed through GitHub",
    description: "A system that follows students' lab work through GitHub and writes reports for teachers. Built at Aligarh Muslim University in 2024.",
  },
} as const satisfies WorkCase;
