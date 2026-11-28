import type { StaticImageData } from "next/image";
import type { Href } from "@/content/types";

/**
 * The standards band (on /about and /security) and the partner band.
 *
 * A standard is shown as "Aligned" until it has a `certificate`; it then shows
 * as "Certified" with the issuing body, number, holder and expiry. Xterra Edze's
 * own site says its frameworks are "aligned with, not certifications held" and
 * that it holds "no partner badges", so nothing here may say otherwise without
 * the certificate or the partner listing behind it.
 *
 * Every `inPractice` line repeats a promise the site already makes (terms, NDA
 * policy, security policy, About), so this band adds no new claims.
 */
export type Certificate = {
  /** The accredited certification body, e.g. "BSI" or "TÜV SÜD". */
  issuer: string;
  number: string;
  /** The legal entity named on the certificate. */
  holder: string;
  /** ISO date; the card stops calling it certified after this day. */
  validUntil: string;
  /** The issuer's public register entry, where one exists. */
  verifyUrl?: Href;
};

export type Standard = {
  code: string;
  name: string;
  inPractice: string;
  certificate?: Certificate;
};

/** A partner programme, shown only with the programme's own badge and a public listing. */
export type Partnership = {
  name: string;
  /** E.g. "AWS Partner Network" or "Microsoft AI Cloud Partner Program". */
  program: string;
  tier: string;
  badge: StaticImageData;
  verifyUrl: Href;
};

export const standards: readonly Standard[] = [
  {
    code: "ISO/IEC 27001",
    name: "Information security",
    inPractice: "An NDA on request, access to your data on a need-to-know basis, and encryption in transit for everything we send.",
  },
  {
    code: "SOC 2",
    name: "Security, availability, confidentiality",
    inPractice: "Role-based access, reviewed regularly, and you are told within 72 hours of any confirmed breach.",
  },
  {
    code: "ISO 9001",
    name: "Quality management",
    inPractice: "Scope and price in writing before kickoff, a named engineer reviews every change, and the lead approves each release.",
  },
  {
    code: "ISO/IEC 42001",
    name: "AI management",
    inPractice: "Agents do the repeatable work and a named engineer approves what ships. Each job gets the model that fits it, often with a second as a backup.",
  },
];

// Empty until a programme listing and its badge are in hand. The band is not
// drawn while this is empty; "Platforms we build on" covers the tools we use.
export const partnerships: readonly Partnership[] = [];

export const trust = {
  standards: {
    eyebrow: "Trust",
    heading: "Standards we build to",
    lede: "How each framework shows up in a project with us.",
    aligned: "Aligned",
    certified: "Certified",
    // Shown under the cards, so "Aligned" is never read as a certificate.
    note: "Aligned means our delivery follows the framework's controls; it is not a certificate. A certified standard shows the issuing body, the certificate number and the company it was issued to.",
    labels: { issuer: "Issued by", number: "Certificate", holder: "Holder", validUntil: "Valid until", verify: "Verify" },
  },
  partners: {
    eyebrow: "Partnerships",
    heading: "Partner programmes",
    labels: { verify: "View listing" },
  },
} as const;
