import { Icon } from "@/components/ui/icon";
import { SmartLink } from "@/components/ui/smart-link";
import { labels } from "@/content/global";
import { company, contactLinks, type Office } from "@/content/site";

/** The office as a dark card beside its page's hero: the address, the map link, our hours and how to reach us. */
export function OfficeCard({ office }: { office: Office }) {
  return (
    <div className="tone-ink relative isolate overflow-hidden rounded-[12px] p-6 sm:p-10">
      <span aria-hidden="true" className="brand-glow absolute -top-32 -right-32 -z-10 size-96" />
      <p className="text-small text-copy">
        {office.kind}, {office.country}
      </p>
      <p className="mt-10 font-display text-display sm:mt-16">{office.city}</p>
      <address className="mt-3 text-copy not-italic">
        {office.lines.slice(0, -1).map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </address>
      <SmartLink href={office.map} className="mt-1 inline-flex min-h-hit items-center gap-2 font-medium text-accent">
        <Icon name="pin" className="size-4" />
        {labels.openInMaps}
      </SmartLink>
      <ul className="mt-6 grid gap-x-8 border-t border-divider pt-4 text-small sm:grid-cols-2">
        {contactLinks.map((link) => (
          <li key={link.href}>
            <SmartLink href={link.href} className="inline-flex min-h-hit items-center gap-2.5">
              <Icon name={link.icon} className="size-4 text-accent" />
              <span className="sweep tabular-nums">{link.label}</span>
            </SmartLink>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-small text-copy">{company.hours}</p>
    </div>
  );
}
