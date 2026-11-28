import coverImage from "@/assets/work/material-matters/cover.webp";
import gallery1 from "@/assets/work/material-matters/gallery-1.webp";
import gallery2 from "@/assets/work/material-matters/gallery-2.webp";
import gallery3 from "@/assets/work/material-matters/gallery-3.webp";
import gallery4 from "@/assets/work/material-matters/gallery-4.webp";
import phoneImage from "@/assets/work/material-matters/phone.webp";
import type { Figure } from "@/content/types";
import type { WorkCase } from "../case-page";

const cover = {
  image: coverImage,
  alt: 'The materialmatters.in storefront, headed "Everything a workplace needs", with category tiles for seating, modular furniture, joinery, storage and accessories.',
} satisfies Figure;

const phone = {
  image: phoneImage,
  alt: "materialmatters.in on a phone: the home page headed \"Build to Matter\", with product search and popular categories.",
} satisfies Figure;

export const materialMatters = {
  slug: "material-matters",
  featured: false,
  meta: {
    title: "Material Matters: ERP, store and AI assistant",
    description:
      "An ERP for SAGA's India distributor: one 917-product catalog feeds every quote, GST invoice, purchase order and the online store.",
  },
  title: "Material Matters: one catalog now runs quotes, invoices and the store",
  client: "Material Matters",
  clientNote: "India distributor of SAGA",
  industry: "Workplace furniture and products distribution (B2B)",
  location: "India",
  services: ["Custom software", "AI agents & automation", "Websites & web apps"],
  platform: "Private web ERP, public web store and a staff AI assistant",
  stack: [
    "Next.js",
    "TypeScript",
    "PostgreSQL (Supabase)",
    "Supabase Storage",
    "Razorpay REST API",
    "Clerk",
    "Vercel",
    "Keyword search (BM25)",
    "Gemini",
    "GPT",
    "DeepSeek",
  ],
  year: "2025–present",
  status: "in-production",
  statusNote: "The store is live; the ERP is private.",
  liveLink: { label: "Visit the store", href: "https://www.materialmatters.in/" },
  summary:
    "An ERP for the India distributor of SAGA. Sales, quoting, GST invoicing, purchasing, ledger, HR and shop operations run on one system, and the same catalog feeds the public store.",
  problem:
    "How can one product catalog drive every quote, GST invoice, purchase order and the online store?",
  approach: [
    {
      label: "Scope",
      title: "Map lead to cash",
      body: "Every document the business issues, from first quote to GST invoice and vendor purchase order, mapped onto one catalog and one ledger.",
      signOff: "Client approves the written scope",
    },
    {
      label: "Build",
      title: "Make invoicing and payments safe",
      body: "Invoice numbers that never skip or repeat, records locked against conflicting edits, Razorpay payments verified when they arrive and never counted twice, and access checked page by page.",
      signOff: "Lead engineer reviews every change before release",
    },
    {
      label: "Release",
      title: "Move the store without losing a file",
      body: "778 products and 1,371 media files (1.65 GB) moved off the old Sanity content system, with every file verified after the move, before materialmatters.in relaunched on the ERP's own API.",
      signOff: "Client accepts each release",
    },
  ],
  whatWeBuilt: [
    { icon: "layers", title: "The ERP", body: "An ERP with 150+ API routes: sales, quoting, GST invoicing, purchasing, ledger, HR and shop operations" },
    { icon: "database", title: "One catalog", body: "One 917-product catalog behind every quote, GST invoice, vendor purchase order and the website" },
    { icon: "cart", title: "The store", body: "materialmatters.in rebuilt as a Next.js store on a 31-route CRM API; a product edit refreshes only the pages that show it" },
    { icon: "spark", title: "Staff assistant", body: "A staff assistant that answers with citations: keyword search across 10 record types, limited to what each role may see, and a model gateway that falls back between Gemini, GPT and DeepSeek" },
  ],
  system: {
    inputs: {
      heading: "Comes in",
      nodes: [
        { icon: "database", label: "917-product catalog", note: "One list for sales and the store" },
        { icon: "rupee", label: "Razorpay payments", note: "Verified when they arrive" },
        { icon: "chat", label: "Staff questions", note: "Asked in plain words" },
      ],
    },
    core: {
      name: "Material Matters ERP",
      parts: [
        "150+ API routes for sales, purchasing, ledger, HR and the shop",
        "PostgreSQL on Supabase",
        "Clerk sign-in, with access checked page by page",
        "A model gateway across Gemini, GPT and DeepSeek",
      ],
    },
    outputs: {
      heading: "Goes out",
      nodes: [
        { icon: "document", label: "Quotes and GST invoices" },
        { icon: "truck", label: "Vendor purchase orders" },
        { icon: "cart", label: "materialmatters.in", note: "On a 31-route CRM API" },
        { icon: "search", label: "Cited answers for staff", note: "Limited to what each role may see" },
      ],
    },
  },
  outcomes: [
    {
      text: "778 products and 1,371 media files (1.65 GB) migrated with 0 failures, every file verified after the move",
      selfReported: false,
    },
    { text: "150+ ERP API routes and a 31-route CRM API in production", selfReported: false },
    {
      text: "One 917-product catalog shared by every sales document and the store",
      selfReported: false,
    },
  ],
  card: { fact: "One 917-product catalog behind every quote and invoice", image: cover },
  screens: { phone },
  media: {
    cover,
    gallery: [
      {
        image: gallery1,
        alt: "Diagram: one catalog feeds every quote, GST invoice, vendor purchase order and the website.",
        illustrative: true,
      },
      {
        image: gallery2,
        alt: "Diagram: how payments are verified and recorded once.",
        illustrative: true,
      },
      {
        image: gallery3,
        alt: "Diagram: the online store on the CRM API, and the verified migration off Sanity.",
        illustrative: true,
      },
      {
        image: gallery4,
        alt: "Diagram: the staff assistant searching role-filtered records and citing its sources.",
        illustrative: true,
      },
    ],
  },
  attribution:
    "Built for Material Matters through The Sixty One (61 FZCO). Engineering by Shuja Ur Rahman, Co-Founder & Technical Lead.",
} as const satisfies WorkCase;
