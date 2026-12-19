import { ctas } from "@/content/global";
import { companyFacts } from "@/content/site";
import type { Detail, Hero, PageMeta, PictureItem } from "@/content/types";

// A city on the About map, at its latitude and longitude, in one of the four
// countries the map lights up.
export type MapCity = {
  city: string;
  country: string;
  region: "india" | "uae" | "canada" | "usa";
  at: readonly [lat: number, lon: number];
  /** Which side of the pin the label sits on, from 760px. */
  side: "left" | "right" | "below";
  note?: string;
};

// The map under the About hero: our office, a line to each city our case
// studies name, and the four countries our clients are in.
export type Reach = {
  office: MapCity;
  cities: readonly MapCity[];
  legend: { office: string; countries: string };
};

type AboutPage = {
  meta: PageMeta;
  hero: Hero;
  reach: Reach;
  principles: { heading: string; items: readonly PictureItem[] };
  details: readonly Detail[];
};

export const aboutPage = {
  meta: {
    title: "About: an AI-native software company in India",
    description:
      "PixelKrafts is an AI-native software company in India, with offices in New Delhi and Saint John and clients in India, the UAE, Canada and the US.",
  },
  hero: {
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
    ],
    heading: "An AI-native software company in India.",
    // The first principle below, in four words.
    accent: "AI helps. People decide.",
    lede: "We design, build and run software for businesses in four countries.",
    cta: ctas.primary,
    secondaryCta: { label: "See our work", href: "/work" },
  },
  // The head office, then the cities our offices and case studies name.
  reach: {
    office: {
      city: "New Delhi",
      country: "India",
      region: "india",
      at: [28.55, 77.12],
      side: "right",
      note: "Head office",
    },
    cities: [
      { city: "Dubai", country: "UAE", region: "uae", at: [25.2, 55.27], side: "left" },
      { city: "Mississauga", country: "Canada", region: "canada", at: [43.59, -79.64], side: "left" },
      { city: "Saint John", country: "Canada", region: "canada", at: [45.27, -66.06], side: "right", note: "Office" },
      { city: "Atlanta", country: "US", region: "usa", at: [33.75, -84.39], side: "below" },
    ],
    legend: { office: "Our head office", countries: "Countries our clients are in" },
  },
  principles: {
    heading: "What every client gets",
    items: [
      {
        title: "A person signs off",
        body: "AI drafts. A named engineer checks every change.",
        visual: { kind: "track", stages: ["Drafted", "Checked", "Approved"] },
      },
      {
        title: "A fixed price",
        body: "Agreed in writing before any work starts.",
        visual: { kind: "notice", icon: "document", title: "Your plan and price", note: "In writing, before we start", status: "Agreed" },
      },
      {
        title: "One named lead",
        body: "The same person, from first reply to handover.",
        visual: { kind: "chat", ask: "Who do I call about this?", reply: "Me. From start to finish." },
      },
      {
        title: "You own it",
        // Terms section 4. Keep the full-payment condition wherever this is shortened.
        body: "Code and accounts are yours once you have paid in full.",
        visual: { kind: "flow", from: ["Code", "Hosting", "Logins"], to: ["You"] },
      },
    ],
  },
  details: [companyFacts.name, companyFacts.registration, companyFacts.hours],
} as const satisfies AboutPage;
