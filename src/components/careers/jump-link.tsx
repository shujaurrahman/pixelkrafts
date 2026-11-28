import { SmartLink } from "@/components/ui/smart-link";
import type { Cta } from "@/content/types";

type JumpLinkProps = { cta: Cta };

/** A text link to a section further down the page, marked with a down arrow. */
export function JumpLink({ cta }: JumpLinkProps) {
  return (
    <SmartLink
      href={cta.href}
      className="group inline-flex min-h-hit items-center gap-2 font-medium text-ink transition-colors duration-(--duration-fast) ease-out hover:text-brand"
    >
      {cta.label}
      <svg
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
        className="size-4 flex-none transition-transform duration-(--duration-base) ease-out group-hover:translate-y-[3px] motion-reduce:transition-none"
      >
        <path d="M10 4v12M5.5 11.5 10 16l4.5-4.5" />
      </svg>
    </SmartLink>
  );
}
