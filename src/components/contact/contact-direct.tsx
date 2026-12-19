import { ButtonLink } from "@/components/ui/button-link";
import { Icon } from "@/components/ui/icon";
import { SmartLink } from "@/components/ui/smart-link";
import { contactPage } from "@/content/contact";
import { contactLinks } from "@/content/site";

const { direct, next } = contactPage;

/** Beside the form: every address and number, a call to book, and what happens once the brief is sent. */
export function ContactDirect() {
  return (
    <aside className="grid content-start gap-10 lg:gap-14">
      <section aria-labelledby="direct-title" className="tone-ink rounded-[12px] p-6 sm:p-8">
        <h2 id="direct-title" className="text-title">
          {direct.heading}
        </h2>
        <ul className="mt-4 sm:mt-6">
          {contactLinks.map((link) => (
            <li key={link.href} className="border-b border-divider">
              <SmartLink href={link.href} className="flex min-h-14 items-center gap-3.5 text-paper">
                <Icon name={link.icon} className="size-5 text-brand-bright" />
                <span className="sweep tabular-nums">{link.label}</span>
              </SmartLink>
            </li>
          ))}
        </ul>
        <ButtonLink href={direct.cta.href} className="mt-6 w-full">
          {direct.cta.label}
        </ButtonLink>
        <p className="mt-4 text-small text-copy">{direct.hours}</p>
      </section>

      <section aria-labelledby="next-title">
        <h2 id="next-title" className="text-title">
          {next.heading}
        </h2>
        <ol className="mt-5 border-s border-line-strong">
          {next.items.map((item) => (
            <li key={item.title} className="relative ps-6 pb-6 last:pb-0">
              <span aria-hidden="true" className="absolute top-1.5 -left-[5px] size-[9px] rounded-full bg-brand" />
              <p className="text-small text-muted">{item.when}</p>
              <p className="font-medium text-ink">{item.title}</p>
            </li>
          ))}
        </ol>
      </section>
    </aside>
  );
}
