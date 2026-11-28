import { Reveal } from "@/components/motion/reveal";
import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/button-link";
import type { Role } from "@/content/careers";

type JobListProps = {
  items: readonly Role[];
  /** The name of each fact on a role. */
  labels: Readonly<Record<"experience" | "location" | "focus", string>>;
  /** Shown in place of the list when no roles are open. */
  emptyState: ReactNode;
};

function Fact({ label, className, children }: { label: string; className?: string; children: ReactNode }) {
  return (
    <div className={className}>
      <dt className="font-mono text-micro text-muted uppercase">{label}</dt>
      <dd className="mt-2 text-small text-pretty">{children}</dd>
    </div>
  );
}

/** Open roles as cards: the title over its facts (experience, location and focus), and the email link. */
export function JobList({ items, labels, emptyState }: JobListProps) {
  if (!items.length) {
    return <p className="max-w-[40em] text-lede text-pretty text-copy">{emptyState}</p>;
  }

  return (
    <Reveal as="ul" stagger={90} className="grid gap-4">
      {items.map((role) => (
        <li key={role.title}>
          <article className="lift grid gap-y-6 rounded-panel border border-line bg-paper p-6 sm:p-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-x-10">
            <div>
              <h3 className="text-heading">{role.title}</h3>
              {/* Experience and location share a row on phones; from 600px the focus joins them. */}
              <dl className="mt-5 grid grid-cols-2 gap-x-8 gap-y-4 border-t border-divider pt-5 sm:grid-cols-[auto_auto_minmax(0,1fr)]">
                <Fact label={labels.experience}>{role.experience}</Fact>
                <Fact label={labels.location}>{role.location}</Fact>
                <Fact label={labels.focus} className="col-span-2 sm:col-span-1">
                  {role.focus}
                </Fact>
              </dl>
            </div>
            {/* The link's name is "Apply by email: <role>". It sits in one hidden run of
                text, since a hidden suffix after the visible label would pick up a stray space. */}
            <ButtonLink href={role.apply.href} variant="secondary" className="self-start md:self-center">
              <span aria-hidden="true">{role.apply.label}</span>
              <span className="sr-only">{`${role.apply.label}: ${role.title}`}</span>
            </ButtonLink>
          </article>
        </li>
      ))}
    </Reveal>
  );
}
