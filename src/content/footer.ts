import { ctas } from "@/content/global";
import { locationHref, locations } from "@/content/locations";
import { navigation, type NavMenu } from "@/content/navigation";
import { company } from "@/content/site";
import type { Cta } from "@/content/types";

const [offerings, products, industries, work, companyMenu] = navigation.menus;

// A menu's links as one footer column, without the icons and descriptions.
const column = (title: string, menu: NavMenu, take?: (heading: string) => boolean): FooterColumn => ({
  title,
  links: menu.groups
    .filter((group) => (take ? take(group.heading) : true))
    .flatMap((group) => group.items.map(({ label, href }) => ({ label, href }))),
});

type FooterColumn = { title: string; links: readonly Cta[] };

export const footer = {
  homeLabel: `${company.name} home`,
  // The statement at the top of the footer card: plain, then the accent line.
  statement: {
    heading: "We build the AI and software your business runs on.",
    accent: "Then we hand you the keys.",
    lede: "An AI-native software company with offices in New Delhi, Ludhiana and Saint John. A fixed plan and price before we start, releases every week while we build, and the code is yours on full payment.",
  },
  // Beside the statement on every page but home, which closes with its own.
  cta: { link: navigation.cta, secondary: ctas.call },
  offices: {
    heading: "Our offices",
    detail: "India · Canada",
    all: { label: "All offices", href: "/locations" },
    mapLabel: "Open in Google Maps",
    // Each office card opens its city page; the map link sits beside it.
    items: locations.map(({ slug, office }) => ({ href: locationHref(slug), office })),
  },
  navLabel: "Footer",
  // The same links as the header menus, so the two never disagree.
  columns: [
    column("Offerings", offerings),
    column("Products", products),
    column("Industries", industries, (heading) => heading === "By industry"),
    {
      title: "Company",
      links: [
        ...companyMenu.groups.flatMap((group) => group.items.map(({ label, href }) => ({ label, href }))),
        { label: work.label, href: work.href },
        { label: "Contact", href: "/contact" },
      ],
    },
  ] satisfies FooterColumn[],
  trust: [
    { icon: "document", label: "NDA on request", href: "/nda" },
    { icon: "lock", label: "Need-to-know access to your data", href: "/security" },
    { icon: "key", label: "You own the code on full payment", href: "/terms" },
  ],
  // PixelKrafts is a vertical of Xterra Edze, shown with its wordmark in one colour.
  parent: {
    label: "A vertical of",
    name: company.parent.name,
    href: company.parent.url,
    line: `${company.name} is a vertical of ${company.parent.legalName}.`,
  },
  contact: {
    heading: "Talk to us",
    email: { label: company.email.general, href: `mailto:${company.email.general}` },
    phone: { label: company.phone.display, href: `tel:${company.phone.tel}` },
    whatsapp: { label: "WhatsApp us", href: company.whatsapp },
    hours: company.hours,
    offices: company.offices,
    // The number is kept on one line, so it is stored apart from its label.
    registration: { label: company.msme.label, number: company.msme.number },
  },
  legal: [
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
    { label: "Refunds", href: "/refund" },
    { label: "NDA policy", href: "/nda" },
    { label: "Security", href: "/security" },
  ],
  socials: company.socials.map((profile) => ({ ...profile, name: `${company.name} on ${profile.label}` })),
  socialsLabel: "Follow us",
  // "{year}" becomes the build year, never the visitor's clock.
  copyright: `© {year} ${company.legalName}. All rights reserved.`,
  llms: { label: "Site summary for AI tools", href: "/llms.txt" },
} as const;
