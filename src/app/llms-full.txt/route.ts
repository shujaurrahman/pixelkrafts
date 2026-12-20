import { company } from "@/content/site";
import { locationHref, locations } from "@/content/locations";
import { offeringHref, offerings } from "@/content/offerings";
import { insights } from "@/content/insights";
import { partnersPage } from "@/content/partners";
import type { FaqItem } from "@/content/types";
import { cases } from "@/content/work";
import { site } from "@/lib/site";

/**
 * /llms-full.txt: the long version of /llms.txt for AI tools. It is built from
 * the same content files as the pages, so it never drifts from what the site says.
 * Nothing here reads the request, so Next renders it once at build time.
 */
const url = (path: string) => new URL(path, site.url).href;

const faqLines = (items: readonly FaqItem[]) => items.flatMap(({ q, a }) => [`Q: ${q}`, `A: ${a}`, ""]);

function build() {
  const lines: string[] = [
    "# PixelKrafts: full reference",
    "",
    `> ${company.legalName} is an AI-native software company in India with offices in New Delhi (head office) and Saint John, Canada. We build AI agents, AI products made for one business, websites, online stores, mobile apps and custom software, and help businesses get named in AI answers (AEO and GEO).`,
    "",
    `Short version: ${url("/llms.txt")}`,
    "",
    "## Company facts",
    "",
    ...company.stats.map((stat) => `- ${stat.value} ${stat.label}. ${stat.meaning}`),
    `- ${company.msme.label}: ${company.msme.number}`,
    `- Email: ${company.email.general} or ${company.email.founder}`,
    `- Phone and WhatsApp: ${company.phone.display}`,
    `- Hours: ${company.hours}`,
    "- Prices: a fixed price in writing after a short call. We do not publish price lists.",
    "",
    "## Offices",
    "",
  ];

  for (const location of locations) {
    const { office } = location;
    lines.push(
      `### ${office.city}, ${office.country} (${office.kind})`,
      "",
      `Page: ${url(locationHref(location.slug))}`,
      `Address: ${office.lines.join(", ")}`,
      `Map: ${office.map}`,
      "",
      location.meta.description,
      "",
      ...faqLines(location.faq),
    );
  }

  for (const kind of ["product", "service"] as const) {
    lines.push(kind === "product" ? "## Products" : "## Services", "");
    for (const offering of offerings.filter((item) => item.kind === kind)) {
      lines.push(
        `### ${offering.name}`,
        "",
        `Page: ${url(offeringHref(offering))}`,
        "",
        offering.meta.description,
        "",
        ...offering.inside.map((part) => `- ${part.title}: ${part.body}`),
        "",
        ...faqLines(offering.faq),
      );
    }
  }

  lines.push(
    `## ${partnersPage.meta.title}`,
    "",
    `Page: ${url("/partners")}`,
    "",
    partnersPage.meta.description,
    "",
    ...partnersPage.steps.items.map((step) => `- ${step.title}: ${step.body}`),
    "",
    ...faqLines(partnersPage.faq),
  );

  lines.push("## Work", "", "Projects we have built.", "");
  for (const study of cases) {
    lines.push(`- [${study.name}](${url(`/work/${study.slug}`)}): ${study.type} for ${[study.client, study.place].filter(Boolean).join(", ")}. ${study.line}`);
  }

  lines.push("", "## Articles", "");
  for (const insight of insights) {
    lines.push(`- [${insight.title}](${url(`/insights/${insight.slug}`)}): ${insight.meta.description}`);
  }

  lines.push(
    "",
    "## Contact",
    "",
    `- Start a project: ${url("/contact")}`,
    `- Book a call: ${company.bookingUrl}`,
    `- Email: ${company.email.general} or ${company.email.founder}`,
    "",
  );

  return lines.join("\n");
}

export function GET() {
  return new Response(build(), {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
