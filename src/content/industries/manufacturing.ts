import photo from "@/assets/industries/manufacturing.webp";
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
    lede: "Quotes, orders, stock and GST invoices in one system.",
  },
  build: [
    { slug: "business-os", why: "Quotes, orders, stock and GST invoices from one catalogue, on one screen." },
    { slug: "lead-desk", why: "Dealer and buyer enquiries from email and WhatsApp in one list, with reminders." },
    { slug: "team-assistant", why: "Staff ask about orders, stock and payments, and see where each answer came from." },
  ],
  day: {
    heading: "From dealer enquiry to paid invoice.",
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
  faq: [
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
  ],
};
