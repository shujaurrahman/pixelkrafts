import { contactPage, type BriefField, type BriefFieldName, type BriefStep } from "@/content/contact";

const { templates } = contactPage.brief;

/** What the visitor has entered, keyed by the content's field names. */
export type BriefValues = {
  services: readonly string[];
  url: string;
  details: string;
  budget: string;
  timeline: string;
  name: string;
  email: string;
  company: string;
  phone: string;
  ndaFirst: boolean;
};

export type BriefVariant = "base" | "white-label";

/** Each template placeholder, filled with what the message carries. */
type BriefText = Record<BriefFieldName | "companyOrName", string>;

type ComposedBrief = {
  subject: string;
  body: string;
  mailto: string;
  whatsapp: string;
  /** Subject and body as plain text, always with the full details. */
  copy: string;
  /** True when the email link carries a shortened Details. */
  shortened: boolean;
};

export const briefSteps: readonly BriefStep[] = contactPage.brief.steps;
export const briefFields: readonly BriefField[] = briefSteps.flatMap((step) => step.fields);

const servicesIfEmpty = briefFields.find((field) => field.field === "services")?.valueIfEmpty ?? "";

const lineBreak = "\r\n";
// Some mail apps and browsers drop longer mailto links.
const mailtoLimit = 2000;
const placeholder = /\{(\w+)\}/g;
const placeholderAfterComma = /(, )?\{(\w+)\}/g;
const hasScheme = /^[a-z][a-z\d+.-]*:\/\//i;
const bareDomain = /^[^\s/]+\.[^\s]+$/;

/** A bare domain such as yourcompany.com gets https:// in front; anything else is sent as typed. */
export function withScheme(url: string): string {
  const link = url.trim();
  return link && !hasScheme.test(link) && bareDomain.test(link) ? `https://${link}` : link;
}

function briefText(values: BriefValues): BriefText {
  const name = values.name.trim();
  const company = values.company.trim();

  return {
    services: values.services.length ? values.services.join(", ") : servicesIfEmpty,
    url: withScheme(values.url),
    details: values.details.trim().replace(/\r?\n/g, lineBreak),
    budget: values.budget,
    timeline: values.timeline,
    name,
    email: values.email.trim(),
    company,
    phone: values.phone.trim(),
    ndaFirst: values.ndaFirst ? templates.email.ndaYes : templates.email.ndaNo,
    companyOrName: company || name,
  };
}

export function composeBrief(values: BriefValues, variant: BriefVariant): ComposedBrief {
  const { email, whatsapp, copy } = templates;
  const text = briefText(values);
  const whiteLabel = variant === "white-label";

  const subject = fill([whiteLabel ? email.subjectWhiteLabel : email.subject], text);
  const body = fill(email.body, text);
  // The white-label opener replaces the template's first line.
  const message = fill(whiteLabel ? [whatsapp.openerWhiteLabel, ...whatsapp.body.slice(1)] : whatsapp.body, text);

  const mailtoWith = (details: string) => mailto(email.to, subject, fill(email.body, { ...text, details }));
  const fits = (details: string) => mailtoWith(details).length <= mailtoLimit;
  const shortened = Boolean(text.details) && !fits(text.details);

  return {
    subject,
    body,
    mailto: mailtoWith(shortened ? shorten(text.details, fits) : text.details),
    whatsapp: whatsapp.url.replace("{text}", () => encodeURIComponent(message)),
    copy: copy.prependSubject ? [subject, "", body].join(lineBreak) : body,
    shortened,
  };
}

function mailto(to: string, subject: string, body: string): string {
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function read(text: BriefText, key: string): string {
  return key in text ? text[key as keyof BriefText] : "";
}

// Fills one template line. A part whose placeholders are all empty is left
// out: the whole line, one " · " part of it, or a ", {company}".
function fillLine(line: string, text: BriefText): string | null {
  if (!line.includes("{")) return line;

  const parts = line.split(" · ").filter((part) => {
    const keys = [...part.matchAll(placeholder)].map(([, key]) => key);
    return keys.length === 0 || keys.some((key) => read(text, key));
  });
  if (!parts.length) return null;

  return parts.join(" · ").replace(placeholderAfterComma, (_match, comma: string | undefined, key: string) => {
    const value = read(text, key);
    return value ? `${comma ?? ""}${value}` : "";
  });
}

function fill(lines: readonly string[], text: BriefText): string {
  const filled = lines.map((line) => fillLine(line, text)).filter((line) => line !== null);

  // Blank lines separate groups, so drop any left doubled or at either end.
  return filled
    .filter((line, index) => line !== "" || (index > 0 && index < filled.length - 1 && filled[index - 1] !== ""))
    .join(lineBreak);
}

// The longest start of the details that still fits, cut between characters and ending in "…".
function shorten(details: string, fits: (details: string) => boolean): string {
  const characters = Array.from(details);
  const cut = (length: number) => `${characters.slice(0, length).join("").trimEnd()}…`;
  let low = 0;
  let high = characters.length - 1;

  while (low < high) {
    const middle = Math.ceil((low + high) / 2);
    if (fits(cut(middle))) low = middle;
    else high = middle - 1;
  }

  return cut(low);
}
