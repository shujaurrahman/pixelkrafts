import { ButtonLink } from "@/components/ui/button-link";
import { InlineLink } from "@/components/ui/inline-link";
import { contactPage } from "@/content/contact";
import { cx } from "@/lib/cx";
import { VariantSlot } from "./variant-slot";

const { direct, hero } = contactPage;

type ContactDirectProps = { className?: string };

/** Every other way to reach the team, with the MSME registration and the Xterra Edze line underneath. */
export function ContactDirect({ className }: ContactDirectProps) {
  return (
    <section id="direct" aria-labelledby="direct-title" className={className}>
      <h2 id="direct-title" className="text-title">
        {direct.heading}
      </h2>
      <VariantSlot
        param={hero.variants["white-label"].param}
        base={null}
        variant={<p className="mt-3 text-small text-pretty text-slate">{direct.variants["white-label"].note}</p>}
      />
      <dl className="mt-5 border-b border-line">
        {direct.items.map((item) => (
          <div key={item.label} className="grid grid-cols-[6rem_minmax(0,1fr)] items-baseline gap-x-4 border-t border-line">
            <dt className="font-mono text-micro text-slate uppercase">{item.label}</dt>
            <dd className={cx("text-small", !("href" in item) && "py-3")}>
              {"href" in item ? (
                <InlineLink href={item.href} className="tabular-nums">
                  <span className="sr-only">{item.label} </span>
                  {item.value}
                </InlineLink>
              ) : (
                item.value
              )}
            </dd>
          </div>
        ))}
      </dl>
      <ButtonLink href={direct.cta.href} variant="secondary" className="mt-6 w-full sm:w-auto">
        {direct.cta.label}
      </ButtonLink>
      <p className="mt-5 text-caption text-slate">{direct.registration}</p>
      {/* In the flow of the sentence, so the comma after the link stays beside it. */}
      <p className="text-caption text-pretty text-slate">
        {direct.parent.text}{" "}
        <InlineLink href={direct.parent.href} className="text-ink">
          {direct.parent.label}
        </InlineLink>
        {direct.parent.after}
      </p>
    </section>
  );
}
