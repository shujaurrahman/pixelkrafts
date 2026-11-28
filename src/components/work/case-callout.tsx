import type { ReactNode } from "react";

type CaseCalloutProps = {
  id: string;
  label: string;
  children: ReactNode;
};

/**
 * A paragraph set large on a tinted panel under a small label, such as the question a case
 * answers. A labelled section rather than an aside, so it never becomes a landmark inside main.
 */
export function CaseCallout({ id, label, children }: CaseCalloutProps) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="tone-tint rounded-panel p-6 ring-1 ring-line-soft ring-inset sm:p-8"
    >
      <h2
        id={headingId}
        className="flex items-center gap-2 font-mono text-micro uppercase"
      >
        <span aria-hidden="true" className="size-1.5 rounded-[1px] bg-accent" />
        {label}
      </h2>
      <p className="mt-4 font-display text-heading text-balance">{children}</p>
    </section>
  );
}
