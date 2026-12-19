import photo from "@/assets/industries/real-estate.webp";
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
    lede: "Show your projects, catch every enquiry and book site visits.",
  },
  build: [
    { slug: "web-platforms", why: "A fast site with a page per project: photos, plans, location and progress." },
    { slug: "lead-desk", why: "Every enquiry from email, chat and calls in one list, with an owner and a stage." },
    { slug: "voice-agent", why: "Answers calls day and night, books site visits and sends a confirmation." },
  ],
  day: {
    heading: "From first look to site visit.",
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
  faq: [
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
  ],
};
