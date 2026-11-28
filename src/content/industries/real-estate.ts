import photo from "@/assets/industries/real-estate.webp";
import { commonFaq } from "@/content/products/shared";
import { offeringLink } from "./shared";
import type { Industry } from "./types";

export const realEstate: Industry = {
  slug: "real-estate",
  label: "Real estate & construction",
  icon: "building",
  short: "Project-led sites and one list of enquiries",
  meta: {
    title: "Software for real estate and construction",
    description:
      "Project-led websites, one list for every enquiry and a voice agent that books site visits, for builders, developers and construction firms.",
  },
  photo: {
    image: photo,
    alt: "Three men at a building site reading a floor plan spread on a car bonnet, with a half-built brick house behind them.",
    focus: "50% 45%",
  },
  hero: {
    heading: "Software for real estate and construction.",
    accent: "Show your projects, catch every enquiry, book site visits.",
    lede: "A website with a page for every project, one list that catches enquiries from every channel, and a voice agent that answers calls after hours.",
  },
  problems: {
    heading: "Where builders lose buyers",
    items: [
      {
        icon: "building",
        title: "Projects hard to see",
        body: "Buyers cannot find photos, plans or progress of your work.",
        fix: "A page for every project, easy to update.",
      },
      {
        icon: "inbox",
        title: "Enquiries everywhere",
        body: "Portals, email, WhatsApp and calls, each in a different place.",
        fix: "One list, filled in by AI from every message.",
      },
      {
        icon: "call",
        title: "Missed calls after hours",
        body: "Buyers call in the evening, and nobody picks up.",
        fix: "A voice agent answers and books the visit.",
      },
      {
        icon: "clock",
        title: "Slow follow-ups",
        body: "A warm lead goes cold while the team is on site.",
        fix: "Reminders tell sales who to call next.",
      },
    ],
  },
  build: [
    { slug: "web-platforms", why: "A fast site with a page per project: photos, plans, location and progress." },
    { slug: "lead-desk", why: "Every enquiry from email, chat and calls in one list, with an owner and a stage." },
    { slug: "voice-agent", why: "Answers calls day and night, books site visits and sends a confirmation." },
  ],
  day: {
    heading: "From first look to site visit.",
    lede: "A normal day once it all works together. Names, times and projects are made up.",
    steps: [
      {
        time: "10:05",
        icon: "browser",
        title: "A buyer looks at your projects",
        sample: "Project page · photos, plans, location",
        by: "web-platforms",
      },
      {
        time: "10:07",
        icon: "inbox",
        title: "The enquiry lands in one list",
        sample: "Name, phone and budget filled in by AI",
        by: "lead-desk",
      },
      {
        time: "12:00",
        icon: "clock",
        title: "Sales gets a reminder to call",
        sample: "Follow up today: 3BHK enquiry",
        by: "lead-desk",
      },
      {
        time: "19:30",
        icon: "call",
        title: "Another buyer calls after hours",
        sample: "Can I see the site on Saturday?",
        reply: "Yes. Saturday at 11 works. Booking it now.",
        by: "voice-agent",
      },
      { time: "19:31", icon: "check", title: "The site visit is booked", sample: "Sat 11:00 · confirmation sent", by: "voice-agent" },
    ],
  },
  cases: ["edificio-construction"],
  sectors: ["Construction"],
  faq: {
    heading: "Questions builders ask",
    items: [
      {
        q: "Can it catch leads from property portals?",
        a: "Usually, yes. Many portals send each lead by email, and the enquiry list reads those emails and fills in the name, phone and budget. We check your portals on the first call.",
        link: offeringLink("lead-desk"),
      },
      {
        q: "Will callers know they are talking to an AI?",
        a: "Yes, if you want. We recommend it says so when it picks up. Callers can ask for a person at any time, and it passes the call on.",
        link: offeringLink("voice-agent"),
      },
      {
        q: "Can we add new projects ourselves?",
        a: "Yes. You get a simple admin to add a project with its photos, plans and progress, without calling us.",
      },
      commonFaq.cost,
    ],
  },
  problem: "Enquiries come from many places, and buyers cannot see your past projects clearly.",
  first: "A project-led website that shows your work, and one list that catches every enquiry.",
};
