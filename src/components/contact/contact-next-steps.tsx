import { contactPage } from "@/content/contact";
import { cx } from "@/lib/cx";

type ContactNextStepsProps = { className?: string };

/**
 * The three steps after a brief arrives, as a numbered timeline on a white card.
 * Beside the form from 1080px the steps run down the card; between 760 and 1080px
 * the card spans the page, so they run across it.
 */
export function ContactNextSteps({ className }: ContactNextStepsProps) {
  const { heading, items } = contactPage.nextSteps;

  return (
    <section
      id="next-steps"
      aria-labelledby="next-steps-title"
      className={cx("rounded-panel border border-line bg-paper p-6 sm:p-8", className)}
    >
      <h2 id="next-steps-title" className="text-heading">
        {heading}
      </h2>
      <ol className="mt-7 md:max-lg:grid md:max-lg:grid-cols-3 md:max-lg:gap-x-8">
        {items.map((item, index) => (
          <li
            key={item.title}
            className={cx(
              "relative grid grid-cols-[1.75rem_minmax(0,1fr)] gap-x-4 pb-7 last:pb-0 md:max-lg:grid-cols-1 md:max-lg:content-start md:max-lg:gap-y-3 md:max-lg:pb-0",
              // The rule from each number to the next: down under it, or across to the next column.
              "before:absolute before:start-[calc(0.875rem-0.5px)] before:top-[calc(1.75rem+6px)] before:bottom-1.5 before:w-px before:bg-divider last:before:hidden",
              "md:max-lg:before:start-[calc(1.75rem+8px)] md:max-lg:before:-end-6 md:max-lg:before:top-[calc(0.875rem-0.5px)] md:max-lg:before:bottom-auto md:max-lg:before:h-px md:max-lg:before:w-auto",
            )}
          >
            {/* The list is ordered already, so the number is decoration. */}
            <span
              aria-hidden="true"
              className={cx(
                "grid size-7 place-items-center rounded-full font-mono text-caption tabular-nums",
                index === 0 ? "bg-brand text-paper" : "text-muted ring-1 ring-divider ring-inset",
              )}
            >
              {index + 1}
            </span>
            <div className="flex flex-col pt-1">
              <h3 className="mt-2.5 text-title">{item.title}</h3>
              <p className="order-first font-mono text-micro text-accent uppercase tabular-nums">{item.when}</p>
              <p className="mt-1.5 text-small text-copy">{item.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
