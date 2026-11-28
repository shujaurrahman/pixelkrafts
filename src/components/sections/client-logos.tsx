import Image from "next/image";
import type { CSSProperties } from "react";
import { SmartLink } from "@/components/ui/smart-link";
import { clientLogos } from "@/content/clients";
import { cx } from "@/lib/cx";

type ClientLogosProps = {
  /** The line above the logos; defaults to the industries the logos cover. */
  label?: string;
  /** "dark" turns the black logos white, for ink bands. */
  surface?: "light" | "dark";
  className?: string;
};

/**
 * Client logos in one grey family, drifting past in a slow loop with faded
 * edges. Each logo in the first copy links to its case study. The second copy
 * only closes the loop, so it is hidden from screen readers. The loop pauses
 * on hover and focus, and with reduced motion the logos sit still in centred rows.
 */
export function ClientLogos({ label = clientLogos.label, surface = "light", className }: ClientLogosProps) {
  const row = (copy: boolean) => (
    <ul
      aria-hidden={copy || undefined}
      className={cx(
        "flex shrink-0 items-center gap-x-14 pe-14 sm:gap-x-20 sm:pe-20",
        copy && "motion-reduce:hidden",
      )}
    >
      {clientLogos.items.map((client) => {
        const logo = (
          <Image
            src={client.logo}
            alt={copy ? "" : client.name}
            // The size it shows at on a wide screen, so the browser picks a 1x or 2x file of that size.
            width={Math.round((client.height * client.logo.width) / client.logo.height)}
            height={client.height}
            style={{ "--logo-h": `${client.height}px` } as CSSProperties}
            className={cx(
              "h-[calc(var(--logo-h)*0.78)] w-auto max-w-none opacity-50 transition-opacity duration-(--duration-base) sm:h-(--logo-h)",
              "group-hover/logo:opacity-90 group-focus-within/logo:opacity-90",
              surface === "dark" && "invert",
            )}
          />
        );
        return (
          <li key={client.slug} className="group/logo shrink-0">
            {copy ? (
              logo
            ) : (
              <SmartLink href={client.caseHref} className="block rounded-sm">
                {logo}
              </SmartLink>
            )}
          </li>
        );
      })}
    </ul>
  );

  return (
    <div className={className}>
      <p className="text-center font-mono text-eyebrow text-pretty text-muted uppercase">{label}</p>
      <div className="mt-8 overflow-hidden py-1 mask-x-from-85% mask-x-to-100% motion-reduce:mask-none sm:mt-10">
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused] has-[:focus-visible]:[animation-play-state:paused] motion-reduce:w-auto motion-reduce:animate-none motion-reduce:justify-center [&>ul]:motion-reduce:flex-wrap [&>ul]:motion-reduce:justify-center [&>ul]:motion-reduce:gap-y-8 [&>ul]:motion-reduce:pe-0">
          {row(false)}
          {row(true)}
        </div>
      </div>
    </div>
  );
}
