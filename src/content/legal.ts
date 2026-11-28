import type { Route } from "next";
import type { Block } from "@/content/blocks";
import { ctas } from "@/content/global";
import { company } from "@/content/site";
import type { Band, Cta } from "@/content/types";

type LegalDoc = {
  path: Route;
  // The page's name in the breadcrumb, as the footer lists it.
  crumb: string;
  title: string;
  description: string;
  updated: string;
  // Fixed display text, so the shown date never depends on a time zone.
  updatedLabel: string;
  blocks: readonly Block[];
};

// The address as a link, so each mention opens an email.
const email = { text: company.email.general, href: `mailto:${company.email.general}` } as const;

// PixelKrafts is a vertical of Xterra Edze, which may be the company a client contracts with and pays.
const parent = { text: company.parent.legalName, href: company.parent.url } as const;

export const legal = {
  terms: {
    path: "/terms",
    crumb: "Terms",
    title: "Terms & Conditions",
    description: "The terms for working with PixelKrafts: accepting them, the services we provide, payment, intellectual property and the limits of our liability.",
    updated: "2026-11-28",
    updatedLabel: "November 28, 2026",
    blocks: [
      { type: "heading", level: 2, text: "1. Acceptance of Terms" },
      { type: "paragraph", spans: ["By accessing and using PixelKrafts services, you accept and agree to be bound by these Terms and Conditions. These terms apply to all clients, visitors, and users of our services."] },
      { type: "heading", level: 2, text: "2. Services" },
      { type: "paragraph", spans: ["PixelKrafts provides AI agents and automation, web platforms, mobile apps, custom software and APIs, AI search visibility, technology consulting and white-label engineering, as agreed in writing with each client. All services are subject to availability and project-specific agreements."] },
      { type: "paragraph", spans: ["PixelKrafts is a vertical of ", parent, ". In these terms, “PixelKrafts”, “we” and “us” mean the company named on your quote or agreement, which is either PixelKrafts Software Solutions or Xterra Edze Private Limited."] },
      { type: "heading", level: 2, text: "3. Payment Terms" },
      { type: "paragraph", spans: ["Payment terms will be specified in individual project agreements. Clients agree to pay according to the agreed schedule. Late payments may incur additional charges as specified in the project contract."] },
      { type: "paragraph", spans: ["Quotes, agreements and invoices may be issued by PixelKrafts Software Solutions or by Xterra Edze Private Limited. Your quote names the company you contract with, and you pay that company only, to the bank account printed on its invoice."] },
      { type: "heading", level: 2, text: "4. Intellectual Property" },
      { type: "paragraph", spans: ["Upon full payment, all intellectual property rights of the delivered work transfer to the client, unless otherwise specified in the project agreement. PixelKrafts retains the right to showcase completed projects in our portfolio. This does not apply to white-label work: we never show, name or pitch projects built under a partner's brand."] },
      { type: "heading", level: 2, text: "5. Limitation of Liability" },
      { type: "paragraph", spans: ["PixelKrafts shall not be liable for any indirect, incidental, or consequential damages arising from the use of our services. Our total liability is limited to the amount paid for the specific service."] },
      { type: "heading", level: 2, text: "6. Contact" },
      { type: "paragraph", spans: ["For questions about these terms, contact us at ", email] },
    ],
  },
  privacy: {
    path: "/privacy",
    crumb: "Privacy",
    title: "Privacy Policy",
    description: "How PixelKrafts collects, uses and shares your personal information, how we keep it secure, and your rights to access, correct or delete it.",
    updated: "2026-11-28",
    updatedLabel: "November 28, 2026",
    blocks: [
      { type: "paragraph", spans: ["PixelKrafts is a vertical of ", parent, ". This policy covers the information either company holds about you through this website and our projects."] },
      { type: "heading", level: 2, text: "1. Information We Collect" },
      { type: "paragraph", spans: ["We collect information you provide directly to us, such as name, email, phone number, company information, and project details. We also collect technical data like IP addresses and browser information for analytics purposes."] },
      { type: "heading", level: 2, text: "2. How We Use Your Information" },
      { type: "paragraph", spans: ["We use the information to provide, maintain, and improve our services, communicate with you about projects and updates, send marketing communications (with your consent), and comply with legal obligations."] },
      { type: "heading", level: 2, text: "3. Information Sharing" },
      { type: "paragraph", spans: ["We do not sell or rent your personal information. We share it between PixelKrafts and Xterra Edze only to quote, contract, invoice and deliver your project. We may share information with service providers who assist in our operations, or when required by law. All third parties are bound by confidentiality agreements."] },
      { type: "heading", level: 2, text: "4. Data Security" },
      { type: "paragraph", spans: ["We implement industry-standard security measures including encryption, secure servers, and access controls to protect your personal information from unauthorized access or disclosure."] },
      { type: "heading", level: 2, text: "5. Your Rights" },
      { type: "paragraph", spans: ["You have the right to access, correct, or delete your personal information. You can also opt-out of marketing communications at any time by contacting us."] },
      { type: "heading", level: 2, text: "6. Contact Us" },
      { type: "paragraph", spans: ["For privacy concerns or to exercise your rights, contact us at ", email] },
    ],
  },
  refund: {
    path: "/refund",
    crumb: "Refunds",
    title: "Refund Policy",
    description: "When PixelKrafts refunds a payment: who is eligible, how to ask for a refund, partial refunds, what is non-refundable and how long a refund takes.",
    updated: "2026-11-28",
    updatedLabel: "November 28, 2026",
    blocks: [
      { type: "heading", level: 2, text: "1. Refund Eligibility" },
      { type: "paragraph", spans: ["Refunds are considered on a case-by-case basis. Generally, work completed according to specifications is non-refundable. Refunds may be considered if deliverables significantly deviate from agreed specifications."] },
      { type: "heading", level: 2, text: "2. Request Process" },
      {
        type: "paragraph",
        spans: [
          "Refund requests must be submitted in writing to ",
          email,
          " within 7 days of project delivery. Please include your project details, reason for refund, and any supporting documentation.",
        ],
      },
      { type: "heading", level: 2, text: "3. Partial Refunds" },
      { type: "paragraph", spans: ["Partial refunds may be issued for incomplete work or work not meeting agreed specifications. The refund amount will be calculated based on the work completed and resources utilized."] },
      { type: "heading", level: 2, text: "4. Non-Refundable Items" },
      { type: "paragraph", spans: ["Third-party costs (hosting, domains, software licenses), completed milestone payments, and consultation fees are generally non-refundable."] },
      { type: "heading", level: 2, text: "5. Processing Time" },
      { type: "paragraph", spans: ["Approved refunds will be processed within 14 business days. Refunds will be issued using the original payment method when possible, by the company that issued your invoice: PixelKrafts Software Solutions, or ", parent, ", of which PixelKrafts is a vertical."] },
      { type: "heading", level: 2, text: "6. Contact" },
      { type: "paragraph", spans: ["For refund inquiries, contact ", email, " with your project details."] },
    ],
  },
  security: {
    path: "/security",
    crumb: "Security",
    title: "Security Policy",
    description: "How PixelKrafts protects client data: encryption, secure communication, access control, infrastructure security, incident response and reporting a concern.",
    updated: "2026-02-10",
    updatedLabel: "February 10, 2026",
    blocks: [
      { type: "heading", level: 2, text: "1. Data Protection" },
      { type: "paragraph", spans: ["We implement industry-standard security measures to protect client data and project information. This includes encryption at rest and in transit, regular security audits, and secure development practices."] },
      { type: "heading", level: 2, text: "2. Secure Communication" },
      { type: "paragraph", spans: ["All communications and data transfers are encrypted using SSL/TLS protocols. We use secure file sharing platforms and encrypted email when handling sensitive information."] },
      { type: "heading", level: 2, text: "3. Access Control" },
      { type: "paragraph", spans: ["Access to client data is restricted to authorized personnel only on a need-to-know basis. We implement role-based access controls and regularly review access permissions."] },
      { type: "heading", level: 2, text: "4. Infrastructure Security" },
      { type: "paragraph", spans: ["Our development and hosting infrastructure uses firewalls, intrusion detection systems, and regular vulnerability scanning to prevent unauthorized access."] },
      { type: "heading", level: 2, text: "5. Incident Response" },
      { type: "paragraph", spans: ["We have procedures in place to quickly respond to and mitigate security incidents. Affected clients will be notified within 72 hours of any confirmed data breach."] },
      { type: "heading", level: 2, text: "6. Reporting" },
      { type: "paragraph", spans: ["Report security concerns or vulnerabilities to ", email, ". We take all reports seriously and investigate promptly."] },
    ],
  },
  nda: {
    path: "/nda",
    crumb: "NDA policy",
    title: "NDA Policy",
    description: "How PixelKrafts keeps your information confidential: what it covers, what our team signs, how long it lasts and how to ask for a formal NDA.",
    updated: "2026-02-10",
    updatedLabel: "February 10, 2026",
    blocks: [
      { type: "heading", level: 2, text: "1. Confidentiality Commitment" },
      { type: "paragraph", spans: ["PixelKrafts commits to maintaining strict confidentiality of all client information, project details, and proprietary data. We understand the importance of protecting your business ideas and intellectual property."] },
      { type: "heading", level: 2, text: "2. Scope of Confidentiality" },
      { type: "paragraph", spans: ["All information shared during project discussions, development, and delivery is considered confidential. This includes business plans, technical specifications, designs, source code, and any other proprietary information."] },
      { type: "heading", level: 2, text: "3. Non-Disclosure" },
      { type: "paragraph", spans: ["We will not disclose, share, or use confidential information except as necessary to complete the agreed-upon work. Information will not be shared with competitors or any third parties without explicit written consent."] },
      { type: "heading", level: 2, text: "4. Employee Obligations" },
      { type: "paragraph", spans: ["All team members working on client projects are bound by confidentiality agreements. Each employee signs an NDA as part of their employment contract."] },
      { type: "heading", level: 2, text: "5. Duration" },
      { type: "paragraph", spans: ["Confidentiality obligations extend beyond project completion. We maintain confidentiality for a minimum of 5 years after project delivery, unless otherwise specified."] },
      { type: "heading", level: 2, text: "6. Formal NDA" },
      {
        type: "paragraph",
        spans: [
          "For additional protection, we are happy to sign formal NDA documents tailored to your requirements. Contact ",
          email,
          " to discuss your specific needs.",
        ],
      },
    ],
  },
} as const satisfies Record<string, LegalDoc>;

export type LegalPage = {
  home: Cta;
  eyebrow: string;
  // {date} takes each document's updatedLabel.
  updatedTemplate: string;
  questions: Band;
};

export const legalPage = {
  home: { label: "Home", href: "/" },
  eyebrow: "Legal",
  updatedTemplate: "Last updated {date}",
  questions: {
    tone: "quiet",
    heading: "Questions about our policies?",
    lede: "Write to us and someone from our team will reply by email.",
    cta: { label: `Email ${company.email.general}`, href: `mailto:${company.email.general}` },
    secondaryLink: ctas.primary,
  },
} as const satisfies LegalPage;
