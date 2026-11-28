import { Fragment, useEffect, useState } from "react";
import { contactPage, type BriefField } from "@/content/contact";
import { labels } from "@/content/global";
import { cx } from "@/lib/cx";
import { ChatIcon, CopyIcon, MailIcon } from "./brief-icons";
import { buttonClass } from "./button-class";
import { briefSteps, composeBrief, withScheme, type BriefValues, type BriefVariant } from "./compose-brief";

const { brief } = contactPage;
const { review, buttons } = brief;

// How long "Brief copied" stays up.
const COPIED_MS = 2000;

type BriefReviewProps = {
  values: BriefValues;
  variant: BriefVariant;
  /** True once the visitor has pressed either send link. */
  sent: boolean;
  onEdit: (step: number) => void;
  onSend: () => void;
};

/** Every answer, grouped by step with a way back to each, then the ways to send the brief. */
export function BriefReview({ values, variant, sent, onEdit, onSend }: BriefReviewProps) {
  const [copied, setCopied] = useState(0);
  const composed = composeBrief(values, variant);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(0), COPIED_MS);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function copyBrief() {
    try {
      await navigator.clipboard.writeText(composed.copy);
      setCopied((count) => count + 1);
    } catch {
      setCopied(0);
    }
  }

  return (
    <>
      <p className="mt-2 text-small text-pretty text-slate">{review.lede}</p>

      <ol className="mt-6 border-t border-line">
        {briefSteps.map((step, index) => (
          <li key={step.id} className="border-b border-line py-5">
            <div className="flex items-center justify-between gap-4">
              <h4 className="text-lede leading-snug">{step.title}</h4>
              <button
                type="button"
                onClick={() => onEdit(index)}
                className="-mr-3 inline-flex min-h-hit shrink-0 cursor-pointer items-center rounded-sm px-3 text-small font-medium text-brand transition-colors duration-(--duration-fast) ease-out hover:bg-wash"
              >
                {review.edit}
                <span className="sr-only"> {step.title}</span>
              </button>
            </div>
            <dl className="mt-2 grid grid-cols-1 gap-x-6 sm:grid-cols-[minmax(0,10rem)_minmax(0,1fr)] sm:gap-y-2">
              {step.fields.map((field) => {
                const value = answer(field, values);
                return (
                  <Fragment key={field.field}>
                    <dt className="mt-3 text-small text-slate first:mt-1 sm:mt-0 sm:first:mt-0">{field.label}</dt>
                    <dd
                      className={cx(
                        "text-small break-words whitespace-pre-line",
                        !value && "text-slate",
                      )}
                    >
                      {value || review.empty}
                    </dd>
                  </Fragment>
                );
              })}
            </dl>
          </li>
        ))}
      </ol>

      <div className="mt-8">
        <p className="text-small text-pretty text-slate">{brief.sendHelp}</p>
        <div className="mt-4 grid gap-3 sm:flex sm:flex-wrap">
          <a href={composed.mailto} onClick={onSend} className={buttonClass("primary")}>
            <MailIcon />
            {buttons.email}
          </a>
          <a
            href={composed.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onSend}
            className={buttonClass("secondary")}
          >
            <ChatIcon />
            {buttons.whatsapp}
            <span className="sr-only"> {labels.opensInNewTab}</span>
          </a>
        </div>

        {composed.shortened && <p className="mt-4 text-small text-pretty">{review.shortened}</p>}

        <div className="mt-3 flex flex-wrap items-center gap-x-3">
          <button type="button" onClick={copyBrief} className={buttonClass("ghost")}>
            <CopyIcon />
            {buttons.copy}
          </button>
          <p role="status" className="text-small text-slate">
            {copied ? buttons.copied : ""}
          </p>
        </div>

        {(sent || composed.shortened) && <p className="mt-1 text-small text-pretty text-slate">{brief.fallback}</p>}
      </div>
    </>
  );
}

function answer(field: BriefField, values: BriefValues): string {
  switch (field.field) {
    case "services":
      return values.services.join(", ") || (field.valueIfEmpty ?? "");
    case "ndaFirst":
      return values.ndaFirst ? review.yes : review.no;
    case "url":
      return withScheme(values.url);
    default:
      return values[field.field].trim();
  }
}
