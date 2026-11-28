import type { WorkCase } from "../case-page";

// Offline, with no screenshots: the page is text only.
export const amuPapers = {
  slug: "amu-papers",
  featured: false,
  meta: {
    title: "AMU Papers: past papers with AI answers",
    description:
      "An exam-paper platform used by 1,000+ AMU students: questions pulled from uploaded papers, answers drafted by Mixtral-8x7B, contributors paid via UPI.",
  },
  title: "AMU Papers: past exam papers, with a drafted answer to every question",
  client: "AMU Papers",
  clientNote: "Our co-founder's own product, for students of Aligarh Muslim University",
  industry: "Education",
  location: "Aligarh, India",
  services: ["AI agents & automation", "Websites & web apps"],
  platform: "Web platform with an admin",
  stack: ["PHP", "MySQL", "JavaScript (AJAX)", "OCR", "Mixtral-8x7B", "UPI"],
  year: "2024",
  status: "offline",
  statusNote: "The site and its repository are no longer online, so there are no screenshots.",
  summary:
    "An exam-paper platform for students of Aligarh Muslim University, built solo by our co-founder in 2024. Students contributed past papers, the system pulled out the questions, a language model drafted answers, and admins checked every upload before it went live.",
  problem: "How do students get past exam papers, question by question, with a drafted answer beside each one?",
  approach: [
    {
      label: "Collect",
      title: "Students contribute papers",
      body: "Students upload past papers as PDFs, and contributors are paid via UPI.",
      signOff: "Admins pay each contributor via UPI",
    },
    {
      label: "Extract",
      title: "Questions come from the paper",
      body: "OCR and regular expressions pull the questions out of each upload, so every question comes from the paper itself, not from the model.",
      signOff: "Admins review each upload",
    },
    {
      label: "Answer",
      title: "A model drafts the answers",
      body: "Mixtral-8x7B has one job: drafting answers. Students get a published archive of past papers, with a drafted answer beside each question.",
      signOff: "Published only after admin review",
    },
  ],
  whatWeBuilt: [
    { icon: "document", title: "Paper uploads", body: "Contributor side: uploading past papers as PDFs" },
    { icon: "search", title: "Question extraction", body: "Question extraction from each upload, with OCR and regex patterns" },
    { icon: "spark", title: "Drafted answers", body: "Answer drafting with Mixtral-8x7B" },
    { icon: "rupee", title: "Review and payouts", body: "Admin side: reviewing uploads and paying contributors via UPI" },
    { icon: "graduation", title: "Student pages", body: "Student pages in object-oriented PHP on MySQL, with JavaScript and AJAX" },
  ],
  outcomes: [{ text: "1,000+ AMU students used it", selfReported: true }],
  card: { fact: "Used by 1,000+ AMU students", image: null },
  media: { cover: null, gallery: [] },
  attribution: "Built solo by our co-founder Shuja Ur Rahman in 2024, from product to backend and admin.",
} as const satisfies WorkCase;
