import { locationHref, locations } from "@/content/locations";
import { navigation, type NavMenu } from "@/content/navigation";
import { products as productList } from "@/content/products";
import { services } from "@/content/services";
import { company, contactLinks } from "@/content/site";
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
  offices: {
    heading: "Our offices",
    // Each office's city opens its page, which has the map.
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
  contact: { heading: "Talk to us", links: contactLinks },
  // NDA and Security sit in the Company column, so not here too.
  legal: [
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
    { label: "Refunds", href: "/refund" },
  ],
  socials: company.socials.map((profile) => ({ ...profile, name: `${company.name} on ${profile.label}` })),
  // "{year}" becomes the build year, never the visitor's clock.
  copyright: `© {year} ${company.legalName}. All rights reserved.`,
  llms: { label: "Site summary for AI tools", href: "/llms.txt" },
} as const;
