import type { WorkCase } from "../case-page";

// Offline, with no screenshots: the page is text only.
export const covisurance = {
  slug: "covisurance",
  featured: false,
  meta: {
    title: "Covisurance: a health-insurance web app",
    description:
      "A health-insurance web app built solo in 2022: users apply for cover, pay premiums through Razorpay and file claims, with admin approval and emails.",
  },
  title: "Covisurance: apply for health cover, pay and claim, all online",
  client: "Covisurance",
  clientNote: "A health-insurance web app, built solo by our co-founder",
  industry: "Health insurance",
  location: "India",
  services: ["Websites & web apps", "Custom software"],
  platform: "Web app with an admin",
  stack: ["PHP", "MySQL", "Razorpay", "PHPMailer"],
  year: "2022",
  status: "offline",
  statusNote: "No longer online, so there are no screenshots.",
  summary:
    "A health-insurance web app built solo by our co-founder in 2022. Users apply for health cover, pay premiums through Razorpay and file claims, with admin approval and email notifications.",
  problem: "How does someone apply for health cover, pay the premium and file a claim without paperwork?",
  approach: [
    {
      label: "Apply",
      title: "Apply and pay online",
      body: "Users apply for health cover and pay their premiums through Razorpay.",
      signOff: "Admin approval, with an email notification",
    },
    {
      label: "Claim",
      title: "File a claim",
      body: "Users file claims on the same platform.",
      signOff: "Admin approval, with an email notification",
    },
  ],
  whatWeBuilt: [
    { icon: "heart", title: "Cover applications", body: "Applications for health cover" },
    { icon: "rupee", title: "Premium payments", body: "Premium payments through Razorpay" },
    { icon: "document", title: "Claims filing", body: "Claims filing" },
    { icon: "check", title: "Admin approval", body: "Admin approval" },
    { icon: "mail", title: "Email updates", body: "Email notifications through PHPMailer" },
  ],
  outcomes: [],
  card: { fact: "Apply, pay through Razorpay and claim, with admin approval", image: null },
  media: { cover: null, gallery: [] },
  attribution: "Built solo by our co-founder Shuja Ur Rahman in 2022.",
} as const satisfies WorkCase;
