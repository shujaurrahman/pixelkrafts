import type { Detail } from "@/content/types";
import { site } from "@/lib/site";

export const company = {
  name: site.name,
  legalName: "PixelKrafts Software Solutions",
  url: site.url.origin,
  email: {
    general: "official@pixelkrafts.in",
    careers: "careers@pixelkrafts.in",
  },
  phone: {
    display: "+91 75799 66178",
    tel: "+917579966178",
  },
  whatsapp: "https://wa.me/917579966178",
  bookingUrl: "https://cal.com/shujaurrahman",
  address: ["Pilibhit 262001", "Uttar Pradesh, India"],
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
  office: { label: "Office", value: company.address.join(", ") },
  hours: { label: "Hours", value: company.hours },
  email: { label: "Email", value: company.email.general, href: `mailto:${company.email.general}` },
  whatsapp: { label: "WhatsApp", value: company.phone.display, href: company.whatsapp },
  phone: { label: "Phone", value: company.phone.display, href: `tel:${company.phone.tel}` },
} as const satisfies Record<string, Detail>;
