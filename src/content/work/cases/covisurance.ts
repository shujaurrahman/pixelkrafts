import type { WorkCase } from "../types";

export const covisurance = {
  slug: "covisurance",
  name: "Covisurance",
  type: "Insurance web app",
  line: "Apply for health cover, pay and claim, all online.",
  client: "Our founder's own project",
  place: "India",
  year: "2022",
  kinds: ["systems"],
  services: ["custom-software", "web-platforms"],
  industries: ["healthcare"],
  status: "No longer online.",
  tint: "#dfeaf0",
  need: "Health cover meant forms, visits and waiting for an answer.",
  made: "A web app to apply, pay the premium and file a claim, with an admin who approves each step.",
  result: "The whole journey, from form to claim, in one place.",
  figures: [],
  inside: ["Applications", "Premium payments", "Claims", "Admin approval", "Email updates"],
  shots: [],
  stack: ["PHP", "MySQL", "Razorpay", "PHPMailer"],
  credit: "Built solo by our founder Shuja Ur Rahman in 2022.",
  meta: {
    title: "Covisurance: a health-insurance web app",
    description: "A web app to apply for health cover, pay the premium and file a claim, with admin approval. Built in 2022.",
  },
} as const satisfies WorkCase;
