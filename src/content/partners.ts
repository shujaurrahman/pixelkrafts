import { nextSteps } from "@/content/global";
import type { Industry } from "@/content/industries/types";
import { company } from "@/content/site";
import type { Cta, FaqItem, Hero, NextSteps, PageMeta, ProductSlug, Section, Step, TitledItem } from "@/content/types";

// A product the referred client gets, with the line that says what it does for them.
type ClientProduct = { slug: ProductSlug; body: string };

type PartnersPage = {
  meta: PageMeta;
  hero: Hero;
  problems: Industry["problems"];
  steps: Section<Step> & { eyebrow: string };
  audience: Section<TitledItem> & { eyebrow: string };
  products: Section<ClientProduct> & { eyebrow: string };
  faq: Section<FaqItem>;
  nextSteps: NextSteps;
};

const introduce = { label: "Introduce a client", href: "/contact" } as const satisfies Cta;

// The referral terms are agreed with each partner in writing; this page never states a fee.
const terms = "We agree the referral terms with you in writing before the first introduction.";

export const partnersPage = {
  meta: {
    title: "Referrals for CAs and Tally partners",
    description:
      "Your clients still run sales on WhatsApp and paper. Introduce them to us. We build the software, their books stay in Tally, and your accounting work stays yours.",
  },
  hero: {
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Partner referrals", href: "/partners" },
    ],
    eyebrow: "For CAs and Tally partners",
    heading: "Your clients ask you for software help.",
    accent: "Introduce them to us.",
    lede: "Many traders, distributors and manufacturers still take orders on WhatsApp and write bills on paper. You see it every month. We build the software they need. Their books stay in Tally, and your work for them stays yours.",
    cta: introduce,
    secondaryCta: { label: "Email us", href: `mailto:${company.email.general}` },
  },
  problems: {
    heading: "You see the problem first",
    items: [
      {
        icon: "chat",
        title: "Clients ask you about software",
        body: "They trust you with their numbers, so they ask you about lost WhatsApp orders too.",
        fix: "Introduce us, and the software question leaves your desk.",
      },
      {
        icon: "code",
        title: "You do not build software",
        body: "Your work is the books, GST and the audit. Building software is a different job.",
        fix: "We build it. You keep doing the work you know.",
      },
      {
        icon: "handshake",
        title: "A bad suggestion costs trust",
        body: "If software you suggested goes wrong, the client remembers who sent them.",
        fix: "A written plan before any work starts, so nothing is a surprise.",
      },
      {
        icon: "repeat",
        title: "Orders get typed twice",
        body: "Sales arrive on WhatsApp and paper. Then someone types them into Tally again.",
        fix: "Orders and invoices made once, then linked to Tally. We check their setup first.",
      },
    ],
  },
  steps: {
    eyebrow: "How it works",
    heading: "How a referral works",
    lede: "You make one introduction. We do the rest, and you always know where things stand.",
    items: [
      {
        label: "Step 1",
        title: "You introduce us",
        body: "Tell us the client's name and the problem, or add us to a call with them. That is all you need to do.",
        signOff: "You choose who and when",
      },
      {
        label: "Step 2",
        title: "We scope it in writing",
        body: "We learn how the client's sales, stock and invoices move today. Then we send a written plan of what we will build.",
        signOff: "The client approves the plan",
      },
      {
        label: "Step 3",
        title: "You stay in the loop",
        body: "We tell you when work starts, when it goes live and if anything changes. Nobody has to explain it to you twice.",
        signOff: "Updates from one named lead",
      },
      {
        label: "Step 4",
        title: "Your work stays yours",
        body: "We never touch the accounting work you do for them. The books stay in Tally. We look at their setup, then link WhatsApp orders and invoices to it.",
        signOff: "Their accounts stay with you",
      },
    ],
    footnote: terms,
  },
  audience: {
    eyebrow: "Who it is for",
    heading: "Who this is for",
    lede: "People who see a business's numbers every month, and see where the work gets stuck.",
    items: [
      {
        title: "Chartered Accountants (CAs)",
        body: "You file returns for traders, distributors and manufacturers who still run sales on WhatsApp and paper.",
      },
      {
        title: "Tally partners and resellers",
        body: "You set up and support Tally. Your clients also ask about what happens before Tally: orders, quotes and stock.",
      },
      {
        title: "Accountants and bookkeepers",
        body: "You see the same sale written in a notebook, then typed into the books by hand.",
      },
    ],
  },
  products: {
    eyebrow: "The software",
    heading: "What your client gets",
    lede: "Orders already arrive on WhatsApp. We connect that chat to stock, quotes and invoices, built around how the business already works.",
    items: [
      {
        slug: "whatsapp-agent",
        body: "Dealers order on WhatsApp. It checks stock, sends a quote at their rate, books the order and raises the GST invoice. Unusual chats go to a person.",
      },
      {
        slug: "business-os",
        body: "Quotes, orders, stock, invoices and payments in one place the whole team uses. The books stay in Tally.",
      },
    ],
  },
  faq: {
    heading: "Questions partners ask",
    items: [
      {
        q: "Do you pay a referral fee?",
        a: `${terms} Nothing is assumed, and nothing is hidden from the client.`,
      },
      {
        q: "Will you take over my client's accounting work?",
        a: "No. We build software. We do not do accounting, tax filing or audits, and we do not offer them to your clients.",
      },
      {
        q: "Does my client have to stop using Tally?",
        a: "No. The books stay in Tally. We look at their Tally setup first, then link WhatsApp orders and invoices to it, so nobody types the same sale twice.",
      },
      {
        q: "What if the client is not a good fit?",
        a: "We say so in our first reply, and we tell you too. We would rather turn work down than put your name at risk.",
      },
      {
        q: "Do I need to explain the software to my client?",
        a: "No. We explain it to them ourselves, in plain words, with working screens.",
      },
    ],
  },
  nextSteps: { ...nextSteps, cta: introduce },
} as const satisfies PartnersPage;
