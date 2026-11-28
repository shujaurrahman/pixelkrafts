import photo from "@/assets/industries/manufacturing.webp";
import { commonFaq } from "@/content/products/shared";
import { offeringLink } from "./shared";
import type { Industry } from "./types";

export const manufacturing: Industry = {
  slug: "manufacturing",
  label: "Manufacturing & distribution",
  icon: "factory",
  short: "Quote to cash in one system, with GST",
  meta: {
    title: "Software for manufacturers and distributors",
    description:
      "One system from quote to GST invoice, one list for dealer enquiries, and an assistant staff can ask about orders and stock. See what we would build first.",
  },
  photo: {
    image: photo,
    alt: "Two smiling factory workers in blue uniforms and hairnets at a computer desk with a barcode scanner.",
    focus: "50% 35%",
  },
  hero: {
    heading: "Software for manufacturers and distributors.",
    accent: "Quote to cash in one system, with GST.",
    lede: "Quotes, orders, stock and GST invoices from one shared catalogue, every dealer enquiry in one list, and an assistant your staff can ask in plain words.",
  },
  problems: {
    heading: "Where the day goes",
    items: [
      {
        icon: "document",
        title: "Quotes take hours",
        body: "Prices are looked up in old sheets and typed into Word.",
        fix: "PDF quotes straight from one catalogue.",
      },
      {
        icon: "repeat",
        title: "Retyping at every step",
        body: "The same order is typed again for stores and accounts.",
        fix: "Quote to order to GST invoice in one click.",
      },
      {
        icon: "layers",
        title: "Numbers that never agree",
        body: "Sales, stores and accounts each keep their own sheet.",
        fix: "One system, so everyone sees the same figures.",
      },
      {
        icon: "search",
        title: "Answers stuck with one person",
        body: "Only one person knows which orders are unpaid.",
        fix: "Staff ask in plain words and get a sourced answer.",
      },
    ],
  },
  build: [
    { slug: "business-os", why: "Quotes, orders, stock and GST invoices from one catalogue, on one screen." },
    { slug: "lead-desk", why: "Dealer and buyer enquiries from email and WhatsApp in one list, with reminders." },
    { slug: "team-assistant", why: "Staff ask about orders, stock and payments, and see where each answer came from." },
  ],
  day: {
    heading: "From dealer enquiry to paid invoice.",
    lede: "A normal day once it all works together. Names, numbers and orders are made up.",
    steps: [
      {
        time: "09:00",
        icon: "inbox",
        title: "A dealer enquiry comes in",
        sample: "200 units, delivery by the 20th",
        by: "lead-desk",
      },
      { time: "09:20", icon: "document", title: "Quote from the price list", sample: "Q-218 · PDF sent", by: "business-os" },
      { time: "14:00", icon: "repeat", title: "The quote becomes an order", sample: "Q-218 → SO-311", by: "business-os" },
      { time: "14:05", icon: "rupee", title: "GST invoice, not retyped", sample: "INV-0907 · GST added", by: "business-os" },
      {
        time: "16:30",
        icon: "book",
        title: "Staff ask the records",
        sample: "Which dealer orders are unpaid?",
        reply: "3 orders · source: invoices",
        by: "team-assistant",
      },
    ],
  },
  cases: ["material-matters", "enquires-crm", "the-box-co"],
  sectors: ["Packaging", "Electrical hardware"],
  faq: {
    heading: "Questions manufacturers ask",
    items: [
      {
        q: "Can you move our old data in?",
        a: "Yes. We move products, prices, customers and files from spreadsheets or old systems, and check them with you before switching over.",
        link: offeringLink("business-os"),
      },
      {
        q: "Can sales, stores and accounts each see only their part?",
        a: "Yes. Each person gets a role, and the role decides what they can see and change.",
      },
      {
        q: "Will our data be used to train AI?",
        a: "No. We use business AI plans where your data is not used for training, and the assistant only reads what you allow.",
        link: offeringLink("team-assistant"),
      },
      commonFaq.ownership,
    ],
  },
  problem: "Quotes, stock, invoices and dealer orders live in different spreadsheets that never agree.",
  first: "One system from quote to cash, with a shared catalogue, GST invoices and an assistant staff can ask.",
};
