"use client";

import {
  useCallback,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type FormEvent,
  type Ref,
} from "react";
import { flushSync } from "react-dom";
import { InlineLink } from "@/components/ui/inline-link";
import { contactPage, type BriefField, type BriefStep } from "@/content/contact";
import { cx } from "@/lib/cx";
import { AlertIcon, ArrowIcon, PlusIcon, TickIcon } from "./brief-icons";
import { BriefReview } from "./brief-review";
import {
  clearDraft,
  pickService,
  readDraft,
  startingValues,
  validate,
  withPreset,
  writeDraft,
  type BriefErrors,
  type RequiredField,
} from "./brief-state";
import styles from "./brief-form.module.css";
import { buttonClass } from "./button-class";
import { briefSteps as steps, type BriefValues, type BriefVariant } from "./compose-brief";

const { brief } = contactPage;
const { ui, buttons, review } = brief;
const reviewIndex = steps.length;
const requiredFields: readonly RequiredField[] = ["name", "email"];

const subscribe = () => () => {};
const onClient = () => true;
const onServer = () => false;

function progress(current: number): string {
  return ui.progress.replace("{current}", String(current)).replace("{total}", String(steps.length));
}

type BriefFormProps = {
  /** The white-label variant starts with white-label engineering picked and the NDA ticked. */
  variant: BriefVariant;
};

/**
 * The project brief in four short steps and a review, which opens the visitor's
 * own email or WhatsApp with the brief filled in. Before scripts load every step
 * renders, so without them it is one long form that opens an email.
 */
export function BriefForm({ variant }: BriefFormProps) {
  const scripted = useSyncExternalStore(subscribe, onClient, onServer);
  const [step, setStep] = useState(0);
  const [moved, setMoved] = useState(false);
  const [values, setValues] = useState(() => startingValues(variant));
  const [errors, setErrors] = useState<BriefErrors>({});
  const [draftSaved, setDraftSaved] = useState(false);
  const [sent, setSent] = useState(false);

  const cardRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const restored = useRef(false);
  const id = useId();
  const titleId = `${id}-title`;

  // The draft comes back as the form mounts, before it paints.
  const restoreDraft = useCallback(
    (form: HTMLFormElement | null) => {
      if (!form || restored.current) return;
      restored.current = true;
      const draft = readDraft();
      if (!draft) return;
      setValues(withPreset(draft, variant));
      setDraftSaved(true);
    },
    [variant],
  );

  function update<Field extends keyof BriefValues>(field: Field, value: BriefValues[Field]) {
    const next = { ...values, [field]: value };
    setValues(next);
    setDraftSaved(writeDraft(next));
    // A field marked wrong is checked again as the visitor corrects it.
    const now = validate(next);
    setErrors((current) =>
      Object.fromEntries(requiredFields.filter((field) => current[field] && now[field]).map((field) => [field, now[field]])),
    );
  }

  function goTo(index: number) {
    flushSync(() => {
      setStep(index);
      setMoved(true);
    });
    const heading = headingRef.current;
    if (!heading) return;
    const clearance = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    if (heading.getBoundingClientRect().top < clearance) cardRef.current?.scrollIntoView({ block: "start" });
    heading.focus({ preventScroll: true });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (step < reviewIndex - 1) {
      goTo(step + 1);
      return;
    }

    // Only the last step has required fields; the first wrong one takes focus.
    const found = validate(values);
    const firstWrong = requiredFields.find((field) => found[field]);
    if (!firstWrong) {
      setErrors({});
      goTo(reviewIndex);
      return;
    }
    flushSync(() => setErrors(found));
    const input = form.elements.namedItem(firstWrong);
    if (input instanceof HTMLElement) input.focus();
  }

  function markSent() {
    clearDraft();
    setDraftSaved(false);
    setSent(true);
  }

  const shownSteps = scripted ? steps.filter((_, index) => index === step) : steps;
  const onReview = step === reviewIndex;

  return (
    <section
      ref={cardRef}
      id="brief"
      aria-labelledby={titleId}
      className={cx(
        styles.card,
        "tone-paper self-start overflow-clip rounded-panel border border-line p-6 shadow-card sm:p-8",
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
        <h2 id={titleId} className="text-title">
          {brief.heading}
        </h2>
        <p role="status" className={cx(styles.scriptOnly, "flex items-center gap-1.5 text-caption text-slate")}>
          {draftSaved && (
            <>
              <TickIcon className="size-3.5 shrink-0 text-brand" />
              {ui.draftSaved}
            </>
          )}
        </p>
      </div>
      <p className="mt-1.5 text-small text-slate">{ui.requiredNote}</p>

      <div aria-hidden="true" className={cx(styles.scriptOnly, "mt-6 grid grid-cols-4 gap-1.5")}>
        {steps.map((item, index) => (
          <span
            key={item.id}
            className={cx(
              "h-1 rounded-pill transition-colors duration-(--duration-base) ease-out",
              index <= step ? "bg-brand" : "bg-line",
            )}
          />
        ))}
      </div>

      <form
        ref={restoreDraft}
        action={`mailto:${brief.templates.email.to}`}
        method="post"
        encType="text/plain"
        noValidate={scripted}
        onSubmit={handleSubmit}
        className="mt-7"
      >
        {onReview ? (
          <div className={cx(styles.enter)}>
            <StepHeading ref={headingRef} eyebrow={review.progress} title={review.heading} />
            <BriefReview values={values} variant={variant} sent={sent} onEdit={goTo} onSend={markSent} />
          </div>
        ) : (
          shownSteps.map((item) => {
            const index = steps.indexOf(item);
            const current = index === step;
            const hintId = `${id}-${item.id}-hint`;
            return (
              <fieldset
                key={item.id}
                data-current={current || undefined}
                aria-describedby={item.hint ? hintId : undefined}
                className={cx(styles.step, "min-w-0", moved && current && styles.enter, !scripted && "mt-10 first:mt-0")}
              >
                <legend className="w-full">
                  <StepHeading
                    ref={current ? headingRef : undefined}
                    eyebrow={progress(index + 1)}
                    title={item.title}
                  />
                </legend>
                {item.hint && (
                  <p id={hintId} className="mt-2 text-small text-slate">
                    {item.hint}
                  </p>
                )}
                <StepFields
                  step={item}
                  values={values}
                  errors={errors}
                  idPrefix={id}
                  onChange={update}
                />
              </fieldset>
            );
          })
        )}

        {!onReview && (
          <div
            className={cx(
              styles.scriptOnly,
              "mt-8 flex items-center gap-3 border-t border-line pt-5",
              "max-lg:sticky max-lg:bottom-0 max-lg:z-10 max-lg:-mx-6 max-lg:bg-paper max-lg:px-6 max-lg:pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:max-lg:-mx-8 sm:max-lg:px-8",
            )}
          >
            {step > 0 && (
              <button type="button" onClick={() => goTo(step - 1)} className={buttonClass("secondary")}>
                <ArrowIcon className="size-4 shrink-0 rotate-180" />
                {buttons.back}
              </button>
            )}
            <button type="submit" className={buttonClass("primary", "ml-auto")}>
              {step === reviewIndex - 1 ? review.button : buttons.next}
              <ArrowIcon />
            </button>
          </div>
        )}

        {!scripted && (
          <div className={cx(styles.noScript, "mt-8 border-t border-line pt-5")}>
            <button type="submit" className={buttonClass("primary")}>
              {buttons.email}
            </button>
          </div>
        )}
      </form>

      {/* Below 1080px the step buttons keep their own bottom padding for when they stick, so this gap is smaller there. */}
      <p className={cx("mt-8 text-caption text-slate", scripted && !onReview && "max-lg:mt-3")}>
        {brief.privacy.text}{" "}
        <InlineLink href={brief.privacy.link.href} className={cx(styles.inlineLink, "text-ink")}>
          {brief.privacy.link.label}
        </InlineLink>
      </p>
    </section>
  );
}

type StepHeadingProps = { ref?: Ref<HTMLHeadingElement>; eyebrow: string; title: string };

// Focus lands here on every step change, so a screen reader hears where it is.
function StepHeading({ ref, eyebrow, title }: StepHeadingProps) {
  return (
    <h3 ref={ref} tabIndex={-1} className="text-heading text-balance focus-visible:outline-none">
      <span className="mb-3 block font-mono text-micro text-brand uppercase tabular-nums">
        {eyebrow}
      </span>{" "}
      {title}
    </h3>
  );
}

type TextField = Exclude<keyof BriefValues, "services" | "ndaFirst">;
type ChoiceField = "budget" | "timeline";

const isText = (field: keyof BriefValues): field is TextField => field !== "services" && field !== "ndaFirst";
const isChoice = (field: keyof BriefValues): field is ChoiceField => field === "budget" || field === "timeline";

type StepFieldsProps = {
  step: BriefStep;
  values: BriefValues;
  errors: BriefErrors;
  idPrefix: string;
  onChange: <Field extends keyof BriefValues>(field: Field, value: BriefValues[Field]) => void;
};

function StepFields({ step, values, errors, idPrefix, onChange }: StepFieldsProps) {
  const fieldId = (field: BriefField) => `${idPrefix}-${field.field}`;

  if (step.fields.every((field) => field.inputType === "chips" || field.inputType === "radio")) {
    return (
      <div className="mt-6 flex flex-col gap-7">
        {step.fields.map((field) => {
          const name = field.field;
          if (field.inputType === "chips") {
            return (
            <div key={field.field} className="flex flex-wrap gap-2.5">
              {field.options?.map((option) => (
                <label key={option} className={styles.pill}>
                  <input
                    type="checkbox"
                    name={field.field}
                    value={option}
                    checked={values.services.includes(option)}
                    onChange={(event) =>
                      onChange("services", pickService(values.services, option, event.currentTarget.checked))
                    }
                  />
                  <PlusIcon className={cx(styles.plus, "size-4 shrink-0")} />
                  <TickIcon className={cx(styles.tick, "size-4 shrink-0")} />
                  {option}
                </label>
              ))}
            </div>
            );
          }
          if (!isChoice(name)) return null;
          return (
            <fieldset key={name} className="min-w-0">
              <legend className="text-small font-medium">{field.label}</legend>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {field.options?.map((option) => (
                  <label key={option} className={cx(styles.pill, "tabular-nums")}>
                    <input
                      type="radio"
                      name={name}
                      value={option}
                      checked={values[name] === option}
                      onChange={() => onChange(name, option)}
                    />
                    <TickIcon className={cx(styles.tick, "size-4 shrink-0")} />
                    {option}
                  </label>
                ))}
              </div>
            </fieldset>
          );
        })}
      </div>
    );
  }

  return (
    <div className="mt-6 grid gap-x-5 gap-y-6 sm:grid-cols-2">
      {step.fields.map((field) => {
        const name = field.field;

        if (field.inputType === "checkbox") {
          return (
            <label
              key={name}
              className="flex min-h-hit cursor-pointer items-center gap-3 rounded-sm border border-line px-4 py-3 text-body sm:col-span-2"
            >
              <input
                type="checkbox"
                name={name}
                value={brief.templates.email.ndaYes}
                checked={values.ndaFirst}
                onChange={(event) => onChange("ndaFirst", event.currentTarget.checked)}
                className="size-5 shrink-0 cursor-pointer accent-brand"
              />
              {field.label}
            </label>
          );
        }

        if (!isText(name)) return null;
        const id = fieldId(field);
        const error = name === "name" || name === "email" ? errors[name] : undefined;
        const errorId = `${id}-error`;
        const wide = field.inputType === "textarea" || field.inputType === "url";
        const shared = {
          id,
          name,
          value: values[name],
          placeholder: field.placeholder,
          autoComplete: field.autocomplete,
          required: field.required,
          maxLength: field.maxLength,
          "aria-invalid": error ? true : undefined,
          "aria-describedby": error ? errorId : undefined,
        };

        return (
          <div key={name} className={cx(wide && "sm:col-span-2")}>
            <label htmlFor={id} className="block text-small font-medium">
              {field.label}
              {/* The space keeps "Optional" a separate word in the field's spoken name. */}
              {field.optionalLabel && (
                <>
                  {" "}
                  <span className="ml-1 font-normal text-slate">{field.optionalLabel}</span>
                </>
              )}
            </label>
            {field.inputType === "textarea" ? (
              <textarea
                {...shared}
                rows={3}
                onChange={(event) => onChange(name, event.currentTarget.value)}
                className={cx(styles.field, styles.textarea, "mt-2")}
              />
            ) : (
              <input
                {...shared}
                type={field.inputType === "url" ? "text" : field.inputType}
                inputMode={field.inputType === "url" || field.inputType === "email" || field.inputType === "tel" ? field.inputType : undefined}
                autoCapitalize={field.inputType === "url" || field.inputType === "email" ? "none" : undefined}
                spellCheck={field.inputType === "url" || field.inputType === "email" ? false : undefined}
                onChange={(event) => onChange(name, event.currentTarget.value)}
                className={cx(styles.field, "mt-2")}
              />
            )}
            {error && (
              <p id={errorId} className={cx(styles.error, "mt-2 flex items-start gap-1.5 text-small font-medium")}>
                <AlertIcon className="mt-0.5 size-4 shrink-0" />
                {error}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
