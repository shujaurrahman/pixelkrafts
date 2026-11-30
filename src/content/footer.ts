import { ctas } from "@/content/global";
import { locationHref, locations } from "@/content/locations";
import { navigation, type NavMenu } from "@/content/navigation";
import { products as productList } from "@/content/products";
import { services } from "@/content/services";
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

// The Company menu's links, with Work after About and Contact at the end.
const companyLinks = companyMenu.groups.flatMap((group) => group.items.map(({ label, href }) => ({ label, href })));
const isAbout = (link: Cta) => link.href === "/about";

export const footer = {
  homeLabel: `${company.name} home`,
  // The statement at the top of the footer card: plain, then the accent line.
  statement: {
    heading: "We build the AI and software your business runs on.",
    accent: "Then we hand you the keys.",
    lede: "An AI-native software company with offices in New Delhi and Saint John. A fixed plan and price before we start, releases every week while we build, and the code is yours on full payment.",
  },
  // Beside the statement, on pages that don't close with a call to action of their own.
  cta: { link: navigation.cta, secondary: ctas.call },
  offices: {
    heading: "Our offices",
    mapLabel: "Open in Google Maps",
    // Each office's city opens its page; the map link sits under the address.
    items: locations.map(({ slug, office }) => ({ href: locationHref(slug), office })),
  },
  navLabel: "Footer",
  // The same links as the header menus, so the two never disagree.
  columns: [
    // The menus show a short list; the footer lists every service and product.
    {
      title: offerings.label,
      links: [
        ...services.map(({ name, slug }) => ({ label: name, href: `/services/${slug}` as const })),
        ...column("", offerings, (heading) => heading.startsWith("For agencies")).links,
      ],
    },
    { title: products.label, links: productList.map(({ name, slug }) => ({ label: name, href: `/products/${slug}` as const })) },
    column("Industries", industries, (heading) => heading === "By industry"),
    {
      title: "Company",
      links: [
        ...companyLinks.filter(isAbout),
        { label: work.label, href: work.href },
        ...companyLinks.filter((link) => !isAbout(link)),
        { label: "Contact", href: "/contact" },
      ],
    },
  ] satisfies FooterColumn[],
  trust: [
    { icon: "document", label: "NDA on request", href: "/nda" },
    { icon: "lock", label: "Need-to-know access to your data", href: "/security" },
    { icon: "key", label: "You own the code on full payment", href: "/terms" },
  ],
  contact: {
    heading: "Talk to us",
    email: { label: company.email.general, href: `mailto:${company.email.general}` },
    phone: { label: company.phone.display, href: `tel:${company.phone.tel}` },
    whatsapp: { label: "WhatsApp us", href: company.whatsapp },
    hours: company.hours,
    offices: company.offices,
  },
  // NDA and Security sit in the Company column and the promises, so not here too.
  legal: [
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
    { label: "Refunds", href: "/refund" },
  ],
  socials: company.socials.map((profile) => ({ ...profile, name: `${company.name} on ${profile.label}` })),
  socialsLabel: "Follow us",
  // "{year}" becomes the build year, never the visitor's clock.
  copyright: `© {year} ${company.legalName}. All rights reserved.`,
  llms: { label: "Site summary for AI tools", href: "/llms.txt" },
} as const;
