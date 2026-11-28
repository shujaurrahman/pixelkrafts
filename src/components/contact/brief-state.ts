import { contactPage, type BriefField, type BriefFieldName } from "@/content/contact";
import { briefFields, type BriefValues, type BriefVariant } from "./compose-brief";

const { brief } = contactPage;

export type RequiredField = "name" | "email";
export type BriefErrors = Partial<Record<RequiredField, string>>;

const fieldByName = Object.fromEntries(briefFields.map((field) => [field.field, field])) as Record<
  BriefFieldName,
  BriefField
>;

const serviceOptions = fieldByName.services.options ?? [];
const draftKey = "pk:brief-draft";
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const emptyValues: BriefValues = {
  services: [],
  url: "",
  details: "",
  budget: "",
  timeline: "",
  name: "",
  email: "",
  company: "",
  phone: "",
  ndaFirst: false,
};

/** "Not sure yet" stands alone: picking it clears the others, and picking another clears it. */
export function pickService(services: readonly string[], option: string, checked: boolean): readonly string[] {
  const alone = fieldByName.services.valueIfEmpty;
  const picked = !checked
    ? services.filter((service) => service !== option)
    : option === alone
      ? [option]
      : [...services.filter((service) => service !== alone), option];

  return serviceOptions.filter((service) => picked.includes(service));
}

/** The variant's preset on top of the given values, such as white-label engineering and the NDA. */
export function withPreset(values: BriefValues, variant: BriefVariant): BriefValues {
  if (variant === "base") return values;
  const preset = brief.variants[variant];

  return {
    ...values,
    services: preset.preselect.reduce((services, option) => pickService(services, option, true), values.services),
    ndaFirst: values.ndaFirst || preset.ndaFirstChecked,
  };
}

export function startingValues(variant: BriefVariant): BriefValues {
  return withPreset(emptyValues, variant);
}

export function validate(values: BriefValues): BriefErrors {
  return {
    ...(values.name.trim() ? {} : { name: brief.errors.name }),
    ...(emailPattern.test(values.email.trim()) ? {} : { email: brief.errors.email }),
  };
}

// Storage can be blocked or full, so every call is guarded and a failure only
// means the draft is not kept.
export function readDraft(): BriefValues | null {
  try {
    const saved = window.localStorage.getItem(draftKey);
    return saved ? sanitize(JSON.parse(saved)) : null;
  } catch {
    return null;
  }
}

export function writeDraft(values: BriefValues): boolean {
  try {
    window.localStorage.setItem(draftKey, JSON.stringify(values));
    return true;
  } catch {
    return false;
  }
}

export function clearDraft(): void {
  try {
    window.localStorage.removeItem(draftKey);
  } catch {
    // Nothing was kept, so there is nothing to clear.
  }
}

// A stored draft may be old or edited by hand, so keep only what the form itself could hold.
function sanitize(saved: unknown): BriefValues | null {
  if (typeof saved !== "object" || saved === null) return null;
  const draft = saved as Partial<Record<keyof BriefValues, unknown>>;

  const text = (key: keyof BriefValues) => {
    const value = draft[key];
    return typeof value === "string" ? value.slice(0, fieldByName[key].maxLength) : "";
  };
  const choice = (key: "budget" | "timeline") => {
    const value = draft[key];
    return typeof value === "string" && fieldByName[key].options?.includes(value) ? value : "";
  };
  const services = Array.isArray(draft.services) ? draft.services : [];

  return {
    services: serviceOptions.filter((option) => services.includes(option)),
    url: text("url"),
    details: text("details"),
    budget: choice("budget"),
    timeline: choice("timeline"),
    name: text("name"),
    email: text("email"),
    company: text("company"),
    phone: text("phone"),
    ndaFirst: draft.ndaFirst === true,
  };
}
