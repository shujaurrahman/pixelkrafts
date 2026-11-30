import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { Section, type Tone } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { SmartLink } from "@/components/ui/smart-link";
import { snapCardSm, snapRowSm } from "@/components/ui/snap-row";
import { type Certificate, partnerships, standards, trust } from "@/content/trust";
import { cx } from "@/lib/cx";

// Read when the page is built, like the footer's year: a certificate past its
// date drops back to "Aligned" on the next deploy.
const today = new Date().toISOString().slice(0, 10);
const current = (certificate?: Certificate): certificate is Certificate =>
  Boolean(certificate && certificate.validUntil >= today);

const { labels } = trust.standards;

/** A seal drawn for the band (not any standard body's mark): ticks round a shield, solid once certified. */
function Seal({ certified }: { certified: boolean }) {
  return (
    <svg viewBox="0 0 56 56" aria-hidden="true" className={cx("size-11 flex-none sm:size-14", certified ? "text-brand" : "text-graphite")}>
      <g stroke="currentColor" strokeWidth="1.25" fill="none" strokeLinecap="round">
        <circle cx="28" cy="28" r="26" strokeDasharray="1.5 3.2" opacity="0.55" />
        <circle cx="28" cy="28" r="20.5" opacity={certified ? 1 : 0.35} />
      </g>
      <path
        d="M28 16.5 37 20v7.2c0 5.6-3.8 9.9-9 11.8-5.2-1.9-9-6.2-9-11.8V20Z"
        fill={certified ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="m24 27.6 2.9 2.9 5.4-5.6"
        fill="none"
        stroke={certified ? "#fff" : "currentColor"}
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

type TrustStandardsProps = { tone?: Tone; className?: string };

/**
 * The standards each project is built to, as seal cards, then the partner
 * programmes (drawn only once there is a listing to link). A card says
 * "Certified", with the certificate's details, only while one is current.
 * On a phone the seal cards scroll sideways in one row.
 */
export function TrustStandards({ tone, className }: TrustStandardsProps) {
  return (
    <Section id="standards" tone={tone} aria-labelledby="standards-heading" className={className}>
      <Container>
        <SectionHeader
          id="standards-heading"
          eyebrow={trust.standards.eyebrow}
          title={trust.standards.heading}
          lede={trust.standards.lede}
        />

        <Reveal as="ul" stagger rail="sm" className={cx("grid gap-4 sm:grid-cols-2 lg:grid-cols-4", snapRowSm)}>
          {standards.map((standard) => {
            const { certificate } = standard;
            const certified = current(certificate);
            return (
              <li
                key={standard.code}
                className={cx("group flex flex-col rounded-card border border-line bg-panel p-5 transition-colors hover:border-brand/40 sm:p-6", snapCardSm)}
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="transition-transform duration-500 group-hover:rotate-[8deg]">
                    <Seal certified={certified} />
                  </span>
                  <span
                    className={cx(
                      "rounded-full border px-2.5 py-1 font-mono text-micro uppercase",
                      certified ? "border-brand bg-brand text-white" : "border-line text-slate",
                    )}
                  >
                    {certified ? trust.standards.certified : trust.standards.aligned}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-title text-ink sm:mt-6">{standard.code}</h3>
                <p className="mt-1 text-caption text-slate">{standard.name}</p>
                <p className="mt-4 border-t border-line pt-4 text-small sm:mt-5 sm:pt-5 text-pretty text-graphite">{standard.inPractice}</p>
                {certified ? (
                  <dl className="mt-5 grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1.5 text-caption">
                    <dt className="text-slate">{labels.issuer}</dt>
                    <dd className="text-ink">{certificate.issuer}</dd>
                    <dt className="text-slate">{labels.number}</dt>
                    <dd className="text-ink tabular-nums">{certificate.number}</dd>
                    <dt className="text-slate">{labels.holder}</dt>
                    <dd className="text-ink">{certificate.holder}</dd>
                    <dt className="text-slate">{labels.validUntil}</dt>
                    <dd className="text-ink tabular-nums">{certificate.validUntil}</dd>
                  </dl>
                ) : null}
                {certified && certificate.verifyUrl ? (
                  <SmartLink href={certificate.verifyUrl} className="mt-4 self-start text-caption font-medium text-brand underline-offset-4 hover:underline">
                    {labels.verify}
                  </SmartLink>
                ) : null}
              </li>
            );
          })}
        </Reveal>

        <p className="mt-5 max-w-[48rem] text-caption sm:mt-6 text-pretty text-slate">{trust.standards.note}</p>

        {partnerships.length > 0 ? (
          <div className="mt-16 border-t border-line pt-12">
            <p className="font-mono text-micro text-slate uppercase">{trust.partners.eyebrow}</p>
            <h3 className="mt-3 font-display text-heading text-ink">{trust.partners.heading}</h3>
            <ul className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
              {partnerships.map((partner) => (
                <li key={partner.program}>
                  <SmartLink href={partner.verifyUrl} className="flex h-full flex-col items-center gap-3 rounded-card border border-line bg-panel p-5 text-center hover:border-brand/40">
                    <Image src={partner.badge} alt={`${partner.name} ${partner.program}, ${partner.tier}`} className="h-14 w-auto" sizes="9rem" />
                    <span className="text-caption text-slate">{partner.tier}</span>
                    <span className="sr-only">{trust.partners.labels.verify}</span>
                  </SmartLink>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </Container>
    </Section>
  );
}
