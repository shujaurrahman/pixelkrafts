import type { IconName } from "@/content/types";

/**
 * The standards on /security. They are guides we follow, not certificates, and
 * the note under them says so. Each line repeats a promise the site already
 * makes, so this adds no new claims. Say "Certified" only with the certificate.
 */
type Standard = { icon: IconName; code: string; name: string; inPractice: string };

export const trust = {
  heading: "The standards we follow",
  items: [
    { icon: "lock", code: "ISO/IEC 27001", name: "Information security", inPractice: "Your data is encrypted on the way, and only the people who need it can see it." },
    { icon: "shield", code: "SOC 2", name: "Confidentiality", inPractice: "You hear from us within 72 hours of any confirmed breach." },
    { icon: "check", code: "ISO 9001", name: "Quality", inPractice: "A named engineer reads every change. The lead approves each release." },
    { icon: "spark", code: "ISO/IEC 42001", name: "Responsible AI", inPractice: "AI drafts the work. A person decides what ships." },
  ],
  note: "We work along the lines of these standards. We do not hold certificates for them.",
} as const satisfies { heading: string; items: readonly Standard[]; note: string };
