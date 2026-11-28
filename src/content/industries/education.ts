import photo from "@/assets/industries/education.webp";
import { commonFaq } from "@/content/products/shared";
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
    accent: "Searchable sites, and answers from your own documents.",
    lede: "A simple website where students and parents find things, a WhatsApp agent that answers from your notices, and an assistant staff can ask about your rules.",
  },
  problems: {
    heading: "Where the term gets busy",
    items: [
      {
        icon: "search",
        title: "Hard to find anything",
        body: "Notices, papers and forms hide deep in old pages.",
        fix: "A simple site with search that works.",
      },
      {
        icon: "chat",
        title: "Same questions every term",
        body: "Fees, dates and forms, asked again by every batch.",
        fix: "Answered on WhatsApp from your own notices.",
      },
      {
        icon: "book",
        title: "Rules only a few know",
        body: "Staff wait for the one person who knows the policy.",
        fix: "Staff ask and see the source.",
      },
      {
        icon: "lock",
        title: "Records shared too widely",
        body: "Marks and personal details sit in shared folders.",
        fix: "Each person sees only what their role allows.",
      },
    ],
  },
  build: [
    { slug: "web-platforms", why: "A fast, simple site where notices, papers and forms are easy to search." },
    { slug: "whatsapp-agent", why: "Answers students and parents from your notices, and passes hard questions to the office." },
    { slug: "team-assistant", why: "Staff ask about rules and records, and see the page each answer came from." },
  ],
  day: {
    heading: "A busy day at the office, made lighter.",
    lede: "A normal day once it all works together. Names, dates and documents are made up.",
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
  cases: ["iitr-built-environment-lab", "amu-papers", "lab-tracker"],
  sectors: ["Education", "Research"],
  faq: {
    heading: "Questions schools and labs ask",
    items: [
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
      commonFaq.cost,
    ],
  },
  problem: "Students and researchers cannot find what they need, and staff answer the same questions every term.",
  first: "A simple, searchable website, and an assistant that answers from your own documents.",
};
