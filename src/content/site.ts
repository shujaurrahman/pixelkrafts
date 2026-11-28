import type { Detail } from "@/content/types";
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

// The owner's three offices, head office first. Every page that shows an address reads it from here.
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
    city: "Ludhiana",
    country: "India",
    kind: "Office",
    lines: [
      "SCO-2, LGF · SCO-1, 3rd Floor, Noble Enclave",
      "Opp. Hotel Park Plaza, Ferozepur Road",
      "Ludhiana, Punjab 141001, India",
    ],
    map: mapsUrl("Noble Enclave, Opp. Hotel Park Plaza, Ferozepur Road, Ludhiana, Punjab 141001, India"),
    postal: {
      street: "SCO-2, LGF · SCO-1, 3rd Floor, Noble Enclave, Opp. Hotel Park Plaza, Ferozepur Road",
      locality: "Ludhiana",
      region: "Punjab",
      code: "141001",
      country: "IN",
    },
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
  // PixelKrafts is a vertical of Xterra Edze, a design, technology and AI
  // company with the same offices. Its company may issue quotes and invoices.
  parent: {
    name: "Xterra Edze",
    legalName: "Xterra Edze Private Limited",
    url: "https://xterraedze.com/",
    description: "a design, technology and AI company",
  },
  email: {
    general: "official@pixelkrafts.in",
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
  parent: { label: "Part of", value: company.parent.legalName, href: company.parent.url },
  billing: { label: "Billing", value: `Quotes and invoices may be issued by ${company.parent.legalName}` },
  registration: { label: "Registration", value: `${company.msme.label}: ${company.msme.number}` },
  office: { label: "Head office", value: company.offices[0].lines.join(", ") },
  hours: { label: "Hours", value: company.hours },
  email: { label: "Email", value: company.email.general, href: `mailto:${company.email.general}` },
  whatsapp: { label: "WhatsApp", value: company.phone.display, href: company.whatsapp },
  phone: { label: "Phone", value: company.phone.display, href: `tel:${company.phone.tel}` },
} as const satisfies Record<string, Detail>;
