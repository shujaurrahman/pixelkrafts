import { XterraEdzeLogo } from "@/components/brand/xterra-edze-logo";
import { InlineLink } from "@/components/ui/inline-link";
import type { Href } from "@/content/types";

type ParentCompanyProps = {
  eyebrow: string;
  body: string;
  link: { label: string; href: Href };
  className?: string;
};

/**
 * The card under the company details: Xterra Edze's wordmark in ink, one line
 * on how the two companies relate, and a link to its site.
 */
export function ParentCompany({ eyebrow, body, link, className = "" }: ParentCompanyProps) {
  return (
    <div className={`rounded-panel border border-line bg-paper p-5 sm:p-7 ${className}`}>
      <p className="flex items-center gap-2.5 font-mono text-micro text-muted uppercase">
        <span aria-hidden="true" className="signal-dot" />
        {eyebrow}
      </p>
      <XterraEdzeLogo className="mt-5 text-[1.375rem] text-ink sm:text-[1.625rem]" />
      <p className="mt-5 text-small text-pretty text-slate">{body}</p>
      <InlineLink href={link.href} className="mt-2 text-small text-ink">
        {link.label}
      </InlineLink>
    </div>
  );
}
