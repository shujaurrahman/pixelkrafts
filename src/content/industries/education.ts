import photo from "@/assets/industries/education.webp";
import { offeringLink } from "./shared";
import type { Industry } from "./types";

export const education: Industry = {
  slug: "education",
  label: "Education",
  icon: "graduation",
  short: "Searchable sites and answers from your documents",
  meta: {
    title: "Software for schools, colleges and research labs",
    description:
      "Simple websites with search that works, a WhatsApp agent that answers students and parents from your notices, and an assistant staff can ask about the rules.",
  },
  photo: {
    image: photo,
    alt: "A student in glasses reading a book between library shelves.",
    focus: "50% 30%",
  },
  hero: {
    heading: "Software for education.",
    lede: "Sites people can search, and answers from your own documents.",
  },
  build: [
    { slug: "web-platforms", why: "A fast, simple site where notices, papers and forms are easy to search." },
    { slug: "whatsapp-agent", why: "Answers students and parents from your notices, and passes hard questions to the office." },
    { slug: "team-assistant", why: "Staff ask about rules and records, and see the page each answer came from." },
  ],
  day: {
    heading: "A busy day at the office, made lighter.",
    steps: [
      {
        time: "08:30",
        icon: "search",
        title: "A student finds past papers",
        sample: "Search: exam papers 2024",
        by: "web-platforms",
      },
      {
        time: "13:15",
        icon: "whatsapp",
        title: "A parent asks the fee date",
        sample: "When is the last date for fees?",
        reply: "10 July. Here is the notice.",
        by: "whatsapp-agent",
      },
      {
        time: "15:40",
        icon: "users",
        title: "A hard question goes to the office",
        sample: "Handed over with the full chat",
        by: "whatsapp-agent",
      },
      {
        time: "16:00",
        icon: "book",
        title: "Staff check a rule",
        sample: "What is the re-exam policy?",
        reply: "Source: Rulebook, page 12",
        by: "team-assistant",
      },
    ],
  },
  faq: [
    {
      q: "Will it answer questions we never wrote down?",
      a: "No. It answers only from your documents and notices, and says when it does not know. Those questions go to your office.",
      link: offeringLink("whatsapp-agent"),
    },
    {
      q: "Can students, staff and admins see different things?",
      a: "Yes. Each person gets a role, and the role decides what they can see. Marks and personal details stay with the people allowed to see them.",
      link: offeringLink("team-assistant"),
    },
    {
      q: "Have you worked with colleges before?",
      a: "Yes. We built a website for a research lab at IIT Roorkee, AMU Papers, a past-papers site with AI-drafted answers, and Lab Tracker, a tool that follows students' lab work through GitHub.",
    },
  ],
};
