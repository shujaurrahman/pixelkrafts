import photo from "@/assets/industries/healthcare.webp";
import { offeringLink } from "./shared";
import type { Industry } from "./types";

export const healthcare: Industry = {
  slug: "healthcare",
  label: "Healthcare & insurance",
  icon: "heart",
  short: "Clear answers and lighter paperwork",
  meta: {
    title: "Software for healthcare and insurance",
    description:
      "Clear websites, a voice agent that books appointments, WhatsApp answers from your own policies, and AI agents that check paperwork before your staff approve it.",
  },
  photo: {
    image: photo,
    alt: "A doctor checking a patient's blood pressure with a stethoscope in a small clinic.",
    focus: "50% 40%",
  },
  hero: {
    heading: "Software for healthcare and insurance.",
    lede: "Calls answered, visits booked and paperwork checked.",
  },
  build: [
    { slug: "web-platforms", why: "A clear, fast site with services, timings and how to book, easy to keep up to date." },
    { slug: "voice-agent", why: "Answers calls, books appointments and sends a confirmation, day and night." },
    { slug: "whatsapp-agent", why: "Answers timings, fees and insurance questions from your own policies." },
    { slug: "ai-agents", why: "Checks forms and claim papers for what is missing, so staff only approve." },
  ],
  day: {
    heading: "A morning at the front desk, made lighter.",
    steps: [
      {
        time: "08:55",
        icon: "call",
        title: "A patient calls for a slot",
        sample: "Can I see a doctor today?",
        reply: "Yes, at 11:30. Shall I book it?",
        by: "voice-agent",
      },
      { time: "08:56", icon: "check", title: "The slot is booked", sample: "11:30 · confirmation sent", by: "voice-agent" },
      {
        time: "10:10",
        icon: "whatsapp",
        title: "Someone asks on WhatsApp",
        sample: "Do you accept my insurance?",
        reply: "Here is our list of accepted insurers.",
        by: "whatsapp-agent",
      },
      {
        time: "10:40",
        icon: "document",
        title: "Claim papers are checked",
        sample: "3 of 4 documents in · 1 missing",
        by: "ai-agents",
      },
      { time: "12:00", icon: "users", title: "Staff approve", sample: "Approved · message sent", by: "ai-agents" },
    ],
  },
  faq: [
    {
      q: "Will callers know they are talking to an AI?",
      a: "Yes, if you want. We recommend it says so when it picks up. Callers can ask for a person at any time, and it passes the call on.",
      link: offeringLink("voice-agent"),
    },
    {
      q: "Does the AI give medical advice?",
      a: "No. It answers only from what you give it, such as timings, fees and policies, and hands anything medical to your team.",
    },
    {
      q: "How do you keep patient details private?",
      a: "Each person sees only what their role allows, and calls are saved only if you want them to be. Tell us the rules you must follow, and we build to them.",
      link: { label: "How we handle security", href: "/security" },
    },
  ],
};
