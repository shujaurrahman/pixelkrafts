import { Icon } from "@/components/ui/icon";
import { SmartLink } from "@/components/ui/smart-link";
import { labels } from "@/content/global";
import { company, type Office } from "@/content/site";

type OfficeCardProps = {
  office: Office;
  className?: string;
};

/**
 * One office as a dark card beside a location page's hero: the city large, the
 * street address, how to reach us, and a link that opens the address in Google Maps.
 * Matches the head-office card in <Offices>.
 */
export function OfficeCard({ office, className }: OfficeCardProps) {
  const contacts = [
    { icon: "clock", label: company.hours },
    { icon: "call", label: company.phone.display, href: `tel:${company.phone.tel}` },
    { icon: "mail", label: company.email.general, href: `mailto:${company.email.general}` },
  ] as const;

  return (
    <div className={className}>
      <div className="relative flex flex-col overflow-hidden rounded-panel border border-ink bg-ink p-7 text-paper sm:p-8">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full bg-brand-vivid/35 blur-3xl"
        />
        <p className="relative flex items-center justify-between gap-3 font-mono text-micro text-brand-bright uppercase">
          <span className="flex items-center gap-2">
            <span aria-hidden="true" className="signal-dot" />
            {office.kind}
          </span>
          <span className="text-on-ink-muted">{office.country}</span>
        </p>
        <p className="relative mt-8 font-display text-[2rem] leading-none tracking-tight">{office.city}</p>
        <address className="relative mt-4 text-small text-on-ink-muted not-italic">
          {office.lines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </address>
        <ul className="relative mt-6 grid gap-2 border-t border-on-ink-line pt-5 text-small text-on-ink-muted">
          {contacts.map((item) => (
            <li key={item.label} className="flex items-start gap-2.5">
              <Icon name={item.icon} className="mt-0.5 size-4 flex-none text-brand-bright" />
              {"href" in item ? (
                <SmartLink href={item.href} className="hover:text-paper">
                  {item.label}
                </SmartLink>
              ) : (
                <span>{item.label}</span>
              )}
            </li>
          ))}
        </ul>
        <SmartLink
          href={office.map}
          className="group/map relative mt-6 inline-flex min-h-hit items-center gap-2 self-start text-small font-medium text-paper hover:text-brand-bright"
        >
          <Icon name="pin" className="text-brand-bright" />
          {labels.openInMaps}
          <span className="sr-only">: {office.city}</span>
          <span aria-hidden="true">↗</span>
        </SmartLink>
      </div>
    </div>
  );
}
