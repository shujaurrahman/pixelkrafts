import coverImage from "@/assets/work/lab-tracker/cover.webp";
import type { Figure } from "@/content/types";
import type { WorkCase } from "../case-page";

const cover = {
  image: coverImage,
  alt: 'Lab Tracker home page for the Department of Computer Science, Aligarh Muslim University, with Student, Faculty, Instructor and Resources buttons and a photo of the department.',
} satisfies Figure;

export const labTracker = {
  slug: "lab-tracker",
  featured: false,
  meta: {
    title: "Lab Tracker: GitHub-synced lab work for AMU",
    description:
      "A lab tracker for AMU's computer science department: it follows students' lab work through their GitHub repositories, with weekly problems and reports.",
  },
  title: "Lab Tracker: students' lab work followed through GitHub, with reports for teachers",
  client: "Department of Computer Science, Aligarh Muslim University",
  clientNote: "Built by a student team; our co-founder built the navigation UI",
  industry: "Education",
  location: "Aligarh, India",
  services: ["Custom software", "Websites & web apps"],
  platform: "Web app on Django",
  stack: ["Django", "Celery", "Redis", "PostgreSQL", "GitHub API"],
  year: "October 2024",
  status: "offline",
  statusNote: "An archived project; the code is public on GitHub.",
  liveLink: { label: "Code on GitHub", href: "https://github.com/azmisaud/LabTracker" },
  summary:
    "A lab tracker for the computer science department at Aligarh Muslim University. It follows each student's lab work through their GitHub repository, sets weekly problems and gives teachers reports, so no one has to collect and count submissions by hand.",
  problem: "How do teachers follow every student's weekly lab work without collecting and counting it by hand?",
  approach: [
    {
      label: "Sync",
      title: "Read the work where it lives",
      body: "Students already push their lab work to GitHub. Background jobs on Celery and Redis read each repository through the GitHub API.",
      signOff: "Read from each student's own repository",
    },
    {
      label: "Report",
      title: "Weekly problems and teacher reports",
      body: "Teachers set the week's problems and get reports on who has done what, instead of tallying it themselves.",
      signOff: "Reports go to the teachers",
    },
    {
      label: "Navigate",
      title: "One door per role",
      body: "Separate ways in for students, faculty and instructors, plus a resources section. Our co-founder built this navigation UI.",
      signOff: "Built by our co-founder",
    },
  ],
  whatWeBuilt: [
    { icon: "code", title: "GitHub sync", body: "Lab work synced from students' GitHub repositories" },
    { icon: "clock", title: "Weekly problems", body: "Weekly problems set by teachers" },
    { icon: "chart", title: "Teacher reports", body: "Automated reports for teachers" },
    { icon: "compass", title: "Role-based navigation", body: "Navigation for students, faculty and instructors (our co-founder's part)" },
  ],
  outcomes: [{ text: "Automated reports cut teachers' manual reporting effort by 60%", selfReported: true }],
  card: { fact: "60% less manual reporting for teachers", image: cover },
  media: { cover, gallery: [] },
  attribution:
    "Built by a student team at Aligarh Muslim University in October 2024; our co-founder Shuja Ur Rahman built the navigation UI.",
} as const satisfies WorkCase;
