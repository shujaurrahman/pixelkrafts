import { ctas, nextSteps } from "@/content/global";
import { company, companyFacts, type Office } from "@/content/site";
import type { Cta, Detail, Hero, Href, NextSteps, PageMeta, Section } from "@/content/types";

// A sentence that ends in a link, as in "Prefer email? Write to <address>".
export type LinkedLine = { text: string; label: string; href: Href; after?: string };

// Each field name doubles as its {placeholder} in the message templates. The
// templates also use {companyOrName}: the company if given, otherwise the name.
export type BriefFieldName =
  | "services"
  | "url"
  | "details"
  | "budget"
  | "timeline"
  | "name"
  | "email"
  | "company"
  | "phone"
  | "ndaFirst";

export type BriefField = {
  field: BriefFieldName;
  inputType: "chips" | "url" | "textarea" | "radio" | "text" | "email" | "tel" | "checkbox";
  required: boolean;
  label: string;
  optionalLabel?: string;
  placeholder?: string;
  autocomplete?: string;
  options?: readonly string[];
  multiple?: boolean;
  // Sent in place of an empty choice.
  valueIfEmpty?: string;
  maxLength?: number;
};

export type BriefStep = { id: string; title: string; hint?: string; fields: readonly BriefField[] };

// The form opens the visitor's own email or WhatsApp app with the brief filled in.
type Brief = {
  heading: string;
  ui: { progress: string; draftSaved: string; requiredNote: string };
  steps: readonly BriefStep[];
  buttons: {
    next: string;
    back: string;
    email: string;
    whatsapp: string;
    copy: string;
    copied: string;
  };
  // The screen after step 4, where the visitor checks the brief and sends it.
  review: {
    button: string;
    progress: string;
    heading: string;
    lede: string;
    edit: string;
    empty: string;
    yes: string;
    no: string;
    // Shown when Details is cut to keep the email link short enough to open.
    shortened: string;
  };
  sendHelp: string;
  fallback: string;
  privacy: { text: string; link: Cta };
  errors: { name: string; email: string };
  variants: { "white-label": { preselect: readonly string[]; ndaFirstChecked: boolean } };
  templates: {
    email: {
      to: string;
      subject: string;
      subjectWhiteLabel: string;
      body: readonly string[];
      ndaYes: string;
      ndaNo: string;
    };
    // {text} in the url takes the URI-encoded message.
    whatsapp: { url: string; body: readonly string[]; openerWhiteLabel: string };
    // "Copy brief" copies the email body, with the subject line on top.
    copy: { usesBody: "email"; prependSubject: boolean };
  };
};

type ContactPage = {
  meta: PageMeta;
  // No buttons in the hero: the form is the action.
  hero: Omit<Hero, "cta" | "secondaryCta"> & {
    altContact: LinkedLine;
    variants: {
      "white-label": { param: string; eyebrow: string; heading: string; accent: string; lede: string };
    };
  };
  brief: Brief;
  nextSteps: Omit<NextSteps, "cta" | "secondaryCta">;
  offices: Section<Office>;
  direct: {
    heading: string;
    items: readonly Detail[];
    cta: Cta;
    registration: string;
    /** Under the registration: PixelKrafts is a vertical of Xterra Edze, which may invoice. `after` starts with its own punctuation. */
    parent: LinkedLine;
    variants: { "white-label": { note: string } };
  };
};

export const contactPage = {
  meta: {
    title: "Start a project",
    description:
      "Tell us what you need built in four short steps. A named lead replies within 1 business day, and a fixed quote follows within 48 hours.",
  },
  hero: {
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Start a project", href: "/contact" },
    ],
    eyebrow: "Start a project",
    heading: "Tell us what you need built.",
    accent: "One of our leads replies within 1 business day.",
    lede: "Answer four short questions. Your brief then opens in your own email or WhatsApp, ready to send.",
    altContact: {
      text: "Prefer email? Write to",
      label: company.email.general,
      href: `mailto:${company.email.general}`,
    },
    variants: {
      "white-label": {
        param: "type=white-label",
        eyebrow: "White-label inquiry",
        heading: "Start a confidential conversation.",
        accent: "We can sign your NDA first.",
        lede: "Describe the project. You do not need to name your client, and you can keep the details until the NDA is signed.",
      },
    },
  },
  brief: {
    heading: "Your project brief",
    ui: {
      progress: "Step {current} of {total}",
      draftSaved: "Draft saved on this device",
      requiredNote: "Only your name and work email are required.",
    },
    steps: [
      {
        id: "service",
        title: "What are you building?",
        hint: "Pick any that fit.",
        fields: [
          {
            field: "services",
            inputType: "chips",
            multiple: true,
            required: false,
            label: "Services",
            options: [
              "AI agents & automation",
              "Websites & web apps",
              "Mobile apps",
              "Custom software",
              "AI search visibility (AEO & GEO)",
              "A ready-made product",
              "White-label engineering",
              "Not sure yet",
            ],
            valueIfEmpty: "Not sure yet",
          },
        ],
      },
      {
        id: "details",
        title: "Tell us more",
        fields: [
          {
            field: "url",
            inputType: "url",
            required: false,
            label: "Link to anything that exists",
            optionalLabel: "Optional",
            placeholder: "yourcompany.com",
            autocomplete: "url",
          },
          {
            field: "details",
            inputType: "textarea",
            required: false,
            label: "What should it do?",
            placeholder:
              "Two or three sentences are enough: what it should do, who will use it, and any deadline.",
            maxLength: 1200,
          },
        ],
      },
      {
        id: "budget",
        title: "Budget and timeline",
        hint: "Budgets are in Indian rupees (1 lakh = 100,000). Outside India? Pick the closest, or Not sure yet.",
        fields: [
          {
            field: "budget",
            inputType: "radio",
            required: false,
            label: "Budget",
            options: [
              "Under ₹2 lakh",
              "₹2–5 lakh",
              "₹5–15 lakh",
              "₹15–50 lakh",
              "₹50 lakh+",
              "Not sure yet",
            ],
          },
          {
            field: "timeline",
            inputType: "radio",
            required: false,
            label: "When do you want to start?",
            options: ["This month", "In 1–3 months", "Exploring"],
          },
        ],
      },
      {
        id: "about",
        title: "About you",
        fields: [
          { field: "name", inputType: "text", required: true, label: "Name", autocomplete: "name" },
          {
            field: "email",
            inputType: "email",
            required: true,
            label: "Work email",
            autocomplete: "email",
          },
          {
            field: "company",
            inputType: "text",
            required: false,
            label: "Company",
            optionalLabel: "Optional",
            autocomplete: "organization",
          },
          {
            field: "phone",
            inputType: "tel",
            required: false,
            label: "Phone or WhatsApp",
            optionalLabel: "Optional",
            autocomplete: "tel",
          },
          {
            field: "ndaFirst",
            inputType: "checkbox",
            required: false,
            label: "I need an NDA before we talk",
          },
        ],
      },
    ],
    buttons: {
      next: "Next",
      back: "Back",
      email: "Send brief by email",
      whatsapp: "Send on WhatsApp",
      copy: "Copy brief",
      copied: "Brief copied",
    },
    review: {
      button: "Review brief",
      progress: "Ready to send",
      heading: "Check your brief",
      lede: "Edit any part, then send it from your own email or WhatsApp.",
      edit: "Edit",
      empty: "Not answered",
      yes: "Yes",
      no: "No",
      shortened:
        "Your details are long, so the email carries a shortened version. Copy the brief to send it in full.",
    },
    sendHelp: "Both open your own app with the brief filled in. Nothing is sent until you press send.",
    fallback: `Nothing opened? Copy the brief and email it to ${company.email.general}.`,
    privacy: {
      text: "We use these details to reply about your project.",
      link: { label: "Privacy policy", href: "/privacy" },
    },
    errors: {
      name: "Enter your name.",
      email: "Enter an email address, like name@company.com.",
    },
    variants: {
      "white-label": {
        preselect: ["White-label engineering"],
        ndaFirstChecked: true,
      },
    },
    templates: {
      email: {
        to: company.email.general,
        subject: "Project brief: {services} · {companyOrName}",
        subjectWhiteLabel: "Confidential white-label inquiry: {companyOrName}",
        body: [
          "Hello PixelKrafts,",
          "",
          "What we are building: {services}",
          "Link: {url}",
          "Details: {details}",
          "Budget: {budget}",
          "Timeline: {timeline}",
          "",
          "Name: {name}",
          "Work email: {email}",
          "Company: {company}",
          "Phone or WhatsApp: {phone}",
          "NDA first: {ndaFirst}",
          "",
          "Sent from the brief form on pixelkrafts.in",
        ],
        ndaYes: "Yes, we need an NDA before we talk",
        ndaNo: "No",
      },
      whatsapp: {
        url: `${company.whatsapp}?text={text}`,
        body: [
          "Hello PixelKrafts, I would like to start a project.",
          "Building: {services}",
          "Details: {details}",
          "Budget: {budget} · Timeline: {timeline}",
          "From: {name}, {company} ({email})",
          "NDA first: {ndaFirst}",
        ],
        openerWhiteLabel: "Hello PixelKrafts, I would like a confidential white-label conversation.",
      },
      copy: {
        usesBody: "email",
        prependSubject: true,
      },
    },
  },
  nextSteps: {
    heading: nextSteps.heading,
    items: nextSteps.items,
  },
  offices: { heading: "Visit us", lede: "Find us in New Delhi, Ludhiana and Saint John.", items: company.offices },
  direct: {
    heading: "Talk to us directly",
    items: [
      companyFacts.email,
      companyFacts.whatsapp,
      companyFacts.phone,
      companyFacts.hours,
    ],
    cta: ctas.call,
    registration: companyFacts.registration.value,
    parent: {
      text: `${company.name} is a vertical of`,
      label: company.parent.legalName,
      href: company.parent.url,
      after: ", which may issue your quote and invoice.",
    },
    variants: {
      "white-label": {
        note: "Prefer to talk first? We can sign your NDA before the call.",
      },
    },
  },
} as const satisfies ContactPage;
