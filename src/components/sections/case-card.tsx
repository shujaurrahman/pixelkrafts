import { SmartLink } from "@/components/ui/smart-link";
import { CaseThumb } from "@/components/work/case-thumb";
import { ExternalArrow, StatusMark } from "@/components/work/case-status";
import type { CaseCard as CaseCardData } from "@/content/types";
import { casePage, type CaseState } from "@/content/work/case-page";
import { cx } from "@/lib/cx";

type CaseCardProps = {
  /**
   * A work card carries its display name, what was built and its status; any other card
   * falls back to the client's name and leaves the other two out.
   */
  card: CaseCardData & { name?: string; kind?: string; status?: CaseState };
  sizes?: string;
  /** The first, larger case: its picture sits beside the copy from 1080px. */
  lead?: boolean;
  /** The case's place in the full list, shown as "(001)" where the whole list is on show. */
  index?: number;
  /**
   * The card sits in a row that scrolls sideways on a phone. It is then too narrow for a
   * thumbnail beside the name, so it keeps its picture on top, as the flagship cards do.
   */
  row?: boolean;
};

/**
 * A case as a white card: its picture in the shared frame, then the industry as a mono
 * eyebrow, the name large, what was built in mono capitals, a line on what it does, one
 * fact, and the status and dates at the foot. The whole card links to the case; the link
 * to the live product sits above that link.
 *
 * On a phone the picture shrinks to a thumbnail beside the name, and the rest of the
 * card runs full width under both, so a list of cases scans like a list instead of a
 * column of tall posters. Every line of the card stays. In a sideways row (`row`) the
 * card keeps its own layout, since each card there is already one screen's worth.
 */
export function CaseCard({ card, sizes = "(min-width: 760px) 50vw, 100vw", lead = false, index, row = false }: CaseCardProps) {
  const name = card.name ?? card.client;
  const dates = card.chips.join(" · ");
  const compact = !row;
  const frameSizes = lead ? "(min-width: 1080px) 52vw, 100vw" : sizes;
  // The phone thumbnail is 8rem wide, so phones fetch a picture that size, not one
  // as wide as the screen. From 600px the sizes given apply unchanged.
  const thumbSizes = compact ? frameSizes.replace(/\s*([^,]+)$/, " (min-width: 600px) $1, 8rem").trim() : frameSizes;

  return (
    <article
      data-thumb-host
      className={cx(
        "group/case lift relative flex h-full flex-col rounded-panel bg-paper ring-1 ring-line",
        compact && "max-sm:grid max-sm:grid-cols-[8rem_minmax(0,1fr)] max-sm:content-start max-sm:gap-x-4 max-sm:p-4",
        "has-[h3_a:focus-visible]:outline-2 has-[h3_a:focus-visible]:outline-offset-2 has-[h3_a:focus-visible]:outline-(--tone-focus)",
        lead && "lg:grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-start",
      )}
    >
      <CaseThumb
        slug={card.slug}
        image={card.image}
        name={name}
        sizes={thumbSizes}
        className={cx("m-1.5 rounded-card", compact && "max-sm:m-0 max-sm:self-start")}
      />

      <div className={cx("flex flex-1 flex-col px-6 pt-5 pb-6", compact && "max-sm:contents", lead && "lg:h-full lg:justify-center lg:p-8 xl:p-10")}>
        {/* Beside the thumbnail on a phone; above the copy everywhere else. */}
        <div className={cx(compact && "max-sm:col-start-2 max-sm:self-center")}>
          <p className="flex items-start justify-between gap-4 font-mono text-micro text-muted uppercase">
            <span className="flex items-center gap-2">
              <span aria-hidden="true" className="signal-dot flex-none" />
              {card.industry}
            </span>
            {index === undefined ? null : (
              <span aria-hidden="true" className="tabular-nums">
                ({String(index).padStart(3, "0")})
              </span>
            )}
          </p>

          <h3 className={cx("mt-4 font-display text-heading text-balance", compact && "max-sm:mt-1.5 max-sm:text-title", lead && "xl:text-page")}>
            <SmartLink
              href={card.href}
              className="after:absolute after:inset-0 after:z-1 after:rounded-panel focus-visible:outline-none"
            >
              {/* The name's last word and its arrow never part across lines. */}
              <NameWithArrow name={name} />
            </SmartLink>
          </h3>
          {card.kind ? <p className={cx("mt-2 font-mono text-micro text-accent uppercase", compact && "max-sm:mt-1")}>{card.kind}</p> : null}
        </div>

        <p className={cx("mt-3.5 text-small text-pretty text-copy", compact && "max-sm:col-span-2 max-sm:mt-3")}>{card.title}</p>
        {card.role ? <p className={cx("mt-1.5 text-caption text-muted", compact && "max-sm:col-span-2")}>{card.role}</p> : null}

        <p className={cx("mt-4 flex gap-2.5 text-caption text-pretty text-muted", compact && "max-sm:col-span-2 max-sm:mt-3")}>
          <span aria-hidden="true" className="mt-[0.5lh] size-1.5 flex-none -translate-y-1/2 rounded-[1.5px] bg-accent" />
          <span>
            <span className="text-copy">{card.fact}</span>
            {card.factSelfReported ? (
              <span className="ms-2 inline-flex h-5 items-center rounded-pill border border-divider px-2 align-[1px] font-mono text-micro whitespace-nowrap text-muted uppercase">
                {casePage.labels.selfReported}
              </span>
            ) : null}
          </span>
        </p>

        {card.status || dates || card.external ? (
          // The rule sits outside the row's minimum height, so a foot without a link (whose hit
          // area sets the height) draws its rule on the same line as one with a link.
          <div className={cx("mt-auto pt-6", compact && "max-sm:col-span-2 max-sm:pt-3", lead && "lg:mt-0 xl:pt-8")}>
            <div className="flex min-h-hit flex-wrap items-center gap-x-3 gap-y-1 border-t border-line pt-1.5 [box-sizing:content-box]">
              {card.status ? <StatusMark status={card.status} className="text-copy" /> : null}
              {card.status && dates ? <span aria-hidden="true" className="h-3 w-px bg-line-strong" /> : null}
              {dates ? <span className="font-mono text-micro text-muted uppercase">{dates}</span> : null}
              {card.external ? (
                <SmartLink
                  href={card.external.href}
                  className="relative z-2 ms-auto inline-flex min-h-hit items-center gap-1 rounded-xs text-caption font-medium underline decoration-line-strong underline-offset-[3px] hover:text-accent hover:decoration-current"
                >
                  {card.external.label}
                  <ExternalArrow className="size-3.5" />
                </SmartLink>
              ) : null}
            </div>
          </div>
        ) : null}
      </div>
    </article>
  );
}

function NameWithArrow({ name }: { name: string }) {
  const lastWord = name.lastIndexOf(" ") + 1;
  return (
    <>
      {name.slice(0, lastWord)}
      <span className="whitespace-nowrap">
        {name.slice(lastWord)}{" "}
        <svg
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          focusable="false"
          className="inline-block size-[0.62em] align-[0.02em] text-muted transition-[translate,color] duration-(--duration-base) ease-out group-hover/case:translate-x-1 group-hover/case:text-accent motion-reduce:transition-none"
        >
          <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" />
        </svg>
      </span>
    </>
  );
}
