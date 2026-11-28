import { ctas } from "@/content/global";
import { company } from "@/content/site";
import type { Band, Cta, Hero, Href, PageMeta, Section, TitledItem } from "@/content/types";

export type Role = {
  title: string;
  experience: string;
  location: string;
  focus: string;
  apply: Cta;
};

type CareersPage = {
  meta: PageMeta;
  // No buttons: "Start a project" stays the only primary action, and the link jumps to the roles.
  hero: Omit<Hero, "cta" | "secondaryCta"> & { link: Cta };
  whyJoin: Section<TitledItem>;
  // labels name the facts on each role.
  openings: Section<Role> & {
    id: string;
    labels: Readonly<Record<"experience" | "location" | "focus", string>>;
    emptyState: string;
  };
  howToApply: Section<TitledItem> & { mailto: Href };
  hiring: Section<TitledItem>;
  closing: Band;
};

const openingsId = "openings";

// The owner's figures for the team, its years and its clients, as a figure and label each.
const [, years, people, clients] = company.stats;

const roles = [
  {
    title: "Full Stack Developer",
    experience: "2+ years",
    location: "Remote",
    focus: "Websites, web apps, mobile apps and APIs for client projects.",
  },
  {
    title: "UI/UX Designer",
    experience: "1+ years",
    location: "Remote",
    focus: "Screens, flows and design systems for client products.",
  },
] as const;

export const careersPage = {
  meta: {
    title: "Careers: remote engineering and design roles",
    description:
      "Two remote roles at PixelKrafts, an AI-native software company in India: Full Stack Developer and UI/UX Designer. How to apply and how hiring works.",
  },
  hero: {
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Careers", href: "/careers" },
    ],
    eyebrow: "Careers",
    heading: "Build real software for clients in four countries.",
    // Keep in step with the roles list above.
    accent: "Two roles open, both remote.",
    lede: "We are an AI-native software company. AI agents do the repeat work; people design, build and check everything that goes live.",
    keyFacts: [people, years, clients].map(({ value, label }) => ({ value, label })),
    link: { label: "See open roles", href: `#${openingsId}` },
  },
  whyJoin: {
    heading: "Why work here",
    items: [
      {
        title: "Client work that goes live",
        body: "AI agents, websites, web apps and mobile apps for clients in India, the UAE, Canada and the US.",
      },
      {
        title: "Remote, with flexible hours",
        body: "Both open roles are remote. Work from where you are.",
      },
      {
        title: "Learn to build with AI agents",
        body: "Agents draft code, tests and documentation. You learn to direct them, review their output and decide what ships.",
      },
      {
        title: "A second pair of eyes on every change",
        body: "Engineers and designers review each other's work, so you get feedback on every change.",
      },
      {
        title: "Competitive pay",
        body: "Set by role and experience.",
      },
    ],
  },
  openings: {
    id: openingsId,
    heading: "Open roles",
    // The subject line names the role, so applications are easy to sort.
    items: roles.map((role): Role => {
      const subject = encodeURIComponent(`Application: ${role.title}`);
      return {
        ...role,
        apply: { label: "Apply by email", href: `mailto:${company.email.careers}?subject=${subject}` },
      };
    }),
    labels: { experience: "Experience", location: "Location", focus: "Focus" },
    emptyState: `No open roles right now. You can still send your work to ${company.email.careers}.`,
  },
  howToApply: {
    heading: "How to apply",
    // The page renders the address in this sentence as a link to `mailto`.
    lede: `Email ${company.email.careers} with the role in the subject line, and include:`,
    items: [
      { title: "Your CV or LinkedIn profile" },
      {
        title: "Links to work you have shipped",
        body: "Live products, code repositories or a design portfolio.",
      },
      { title: "What you did on each one" },
      { title: "Where you are based, and when you could start" },
    ],
    mailto: `mailto:${company.email.careers}`,
  },
  hiring: {
    heading: "What happens after you apply",
    items: [
      {
        title: "We review your work",
        body: "We read your email and look at the work you link.",
      },
      {
        title: "A first conversation",
        body: "A call about your experience, the role and how we work.",
      },
      {
        title: "A practical round",
        body: "A short task or a walk-through of past work, close to what you would do here.",
      },
      {
        title: "Offer and NDA",
        body: "If it is a fit, we send an offer. Every team member signs an NDA as part of the employment contract.",
      },
    ],
  },
  closing: {
    heading: "Hiring us for a project instead?",
    lede: "Tell us what you need built. A named lead replies within 1 business day.",
    cta: ctas.primary,
    secondaryLink: {
      label: `Email ${company.email.careers}`,
      href: `mailto:${company.email.careers}`,
    },
  },
} as const satisfies CareersPage;
