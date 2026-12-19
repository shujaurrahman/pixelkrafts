import { company } from "@/content/site";
import type { Cta, FaqItem, Hero, PageMeta, PictureItem, ProductSlug } from "@/content/types";

type PartnersPage = {
  meta: PageMeta;
  hero: Hero;
  steps: { heading: string; items: readonly PictureItem[] };
  systems: { heading: string; slugs: readonly ProductSlug[] };
  faq: readonly FaqItem[];
  contact: { heading: string; lede: string; cta: Cta };
};

const introduce = { label: "Introduce a client", href: "/contact" } as const satisfies Cta;

export const partnersPage = {
  meta: {
    title: "Referrals for CAs and Tally partners",
    description:
      "Your clients still run sales on WhatsApp and paper. Introduce them to us. We build the software, their books stay in Tally, and your accounting work stays yours.",
  },
  hero: {
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Referrals", href: "/partners" },
    ],
    heading: "Your clients ask you for software help.",
    accent: "Introduce them to us.",
    lede: "For CAs and Tally partners. We build the software. Your work for them stays yours.",
    cta: introduce,
    secondaryCta: { label: "Email us", href: `mailto:${company.email.general}` },
  },
  steps: {
    heading: "One introduction. We do the rest.",
    items: [
      {
        title: "You introduce us",
        body: "A name and the problem is enough.",
        visual: { kind: "chat", ask: "My client keeps losing WhatsApp orders.", reply: "We can fix that. Put us in touch." },
      },
      {
        title: "They get a written plan",
        body: "What we will build, by when, at what price.",
        visual: { kind: "notice", icon: "document", title: "Plan and price", note: "Sent to your client", status: "Approved" },
      },
      {
        title: "We build, you stay posted",
        body: "We tell you when it starts and when it is live.",
        visual: { kind: "track", stages: ["Started", "Tested", "Live"] },
      },
      {
        title: "The books stay in Tally",
        body: "We never touch the accounting you do for them.",
        visual: { kind: "flow", from: ["Orders", "Invoices", "Payments"], to: ["Tally"] },
      },
    ],
  },
  systems: {
    heading: "What we can build for them",
    slugs: ["whatsapp-agent", "business-os"],
  },
  faq: [
    {
      q: "Do you pay a referral fee?",
      // This page never states a fee.
      a: "We agree the referral terms with you in writing before the first introduction.",
    },
    {
      q: "Will you take over my client's accounting?",
      a: "No. We build software. We do not do accounting, tax filing or audits.",
    },
    {
      q: "Does my client have to leave Tally?",
      a: "No. We look at their Tally setup first, then link orders and invoices to it, so nobody types the same sale twice.",
    },
  ],
  contact: {
    heading: "Have a client in mind?",
    lede: "Tell us who they are and what is stuck. We reply within one business day.",
    cta: introduce,
  },
} as const satisfies PartnersPage;
