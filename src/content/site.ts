import type { Cta, Detail, IconName } from "@/content/types";
import { site } from "@/lib/site";

// A Google Maps search for an address, opened in a new tab.
const mapsUrl = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}` as const;

export type Office = {
  city: string;
  country: string;
  /** "Head office" for the first one; the others are plain offices. */
  kind: string;
  lines: readonly string[];
  map: `https://${string}`;
  /** For schema.org PostalAddress. */
  postal: { street: string; locality: string; region: string; code: string; country: string };
};

// The owner's two offices, head office first. Every page that shows an address reads it from here.
const offices = [
  {
    city: "New Delhi",
    country: "India",
    kind: "Head office",
    lines: ["WeWork, 3rd Floor, Worldmark 6A", "Aerocity, New Delhi 110037", "India"],
    map: mapsUrl("WeWork Worldmark 6A, Aerocity, New Delhi 110037, India"),
    postal: { street: "WeWork, 3rd Floor, Worldmark 6A, Aerocity", locality: "New Delhi", region: "Delhi", code: "110037", country: "IN" },
  },
  {
    city: "Saint John",
    country: "Canada",
    kind: "Office",
    lines: ["120 University Avenue", "Saint John, NB E2K 1Z3", "Canada"],
    map: mapsUrl("120 University Avenue, Saint John, NB E2K 1Z3, Canada"),
    postal: { street: "120 University Avenue", locality: "Saint John", region: "NB", code: "E2K 1Z3", country: "CA" },
  },
] as const satisfies readonly Office[];

export const company = {
  name: site.name,
  legalName: "PixelKrafts Software Solutions",
  url: site.url.origin,
  email: {
    general: "official@pixelkrafts.in",
    founder: "shuja@pixelkrafts.in",
  },
  phone: {
    display: "+91 75799 66178",
    tel: "+917579966178",
  },
  whatsapp: "https://wa.me/917579966178",
  bookingUrl: "https://cal.com/shujaurrahman",
  offices,
  hours: "Monday to Saturday, 10:00–18:00 India time (UTC+5:30)",
  msme: {
    label: "Registered MSME (Udyam)",
    number: "UDYAM-UP-60-0038284",
  },
  socials: [
    { label: "LinkedIn", url: "https://www.linkedin.com/company/pixelkraftssoftwaresolution" },
    { label: "Instagram", url: "https://www.instagram.com/pixelkrafts_in/" },
  ],
  // The owner's figures. Pages reuse these entries, so each number is stated once.
  stats: [
    { value: "100+", label: "projects shipped", meaning: "Web, mobile, AI and custom software." },
    {
      value: "8+",
      label: "years building software",
      meaning: "The experience behind every fixed quote.",
    },
    { value: "15+", label: "people", meaning: "Engineers, designers, AI and QA specialists." },
    {
      value: "30+",
      label: "clients",
      meaning: "Including companies in India, the UAE, Canada and the US.",
    },
  ],
} as const;

// The company's details as labelled rows, so About and Contact list them the same way.
export const companyFacts = {
  name: { label: "Name", value: company.legalName },
  registration: { label: "Registration", value: `${company.msme.label}: ${company.msme.number}` },
  hours: { label: "Hours", value: company.hours },
} as const satisfies Record<string, Detail>;

// Every way to write or call, in the order the closing band, the footer and Contact list them.
export const contactLinks = [
  { icon: "mail", label: company.email.general, href: `mailto:${company.email.general}` },
  { icon: "mail", label: company.email.founder, href: `mailto:${company.email.founder}` },
  { icon: "call", label: company.phone.display, href: `tel:${company.phone.tel}` },
  { icon: "whatsapp", label: "WhatsApp us", href: company.whatsapp },
] as const satisfies readonly (Cta & { icon: IconName })[];
