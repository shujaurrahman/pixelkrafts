import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { Illustrative } from "@/components/ui/illustrative";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { TextLink } from "@/components/ui/text-link";
import { MockArt } from "@/components/work/thumb-mocks";
import type { homePage } from "@/content/home";
import type { Figure } from "@/content/types";
import { workPage, type WorkCard } from "@/content/work";
import { caseThumbs, type CaseThumb, type ThumbBar } from "@/content/work/thumbs";
import { cx } from "@/lib/cx";
import { snapCard, snapRow } from "./snap-row";

type HomeCaseShowcaseProps = (typeof homePage)["showcase"];
type Flagship = (typeof workPage.flagship.items)[number];

const cardBySlug = new Map<string, WorkCard>(workPage.explorer.items.map((card) => [card.slug, card]));
const flagshipBySlug = new Map<string, Flagship>(workPage.flagship.items.map((item) => [item.slug, item]));

/**
 * Real work, Antino style: each case on a violet stage, the live site in a browser
 * with the same site on a phone beside it, or an app's own phone screens. Flagship
 * cases carry their figures; the rest are smaller tiles with one fact.
 */
export function HomeCaseShowcase({
  eyebrow,
  eyebrowDetail,
  heading,
  accent,
  link,
  readLabel,
  selfReported,
  items,
}: HomeCaseShowcaseProps) {
  const cases = items.flatMap((item) => {
    const card = cardBySlug.get(item.slug);
    if (!card) return [];
    const phone: Figure | undefined = "phone" in item ? item.phone : undefined;
    return [{ card, phone, thumb: caseThumbs[item.slug] as CaseThumb, flagship: flagshipBySlug.get(item.slug) }];
  });

  return (
    <Section id="work" tone="tint" aria-labelledby="showcase-heading">
      <Container>
        <SectionHeader
          id="showcase-heading"
          eyebrow={eyebrow}
          eyebrowDetail={eyebrowDetail}
          title={heading}
          accent={accent}
          action={<TextLink href={link.href}>{link.label}</TextLink>}
        />
        {/* On phones the cases run in one row that scrolls sideways. */}
        <Reveal as="ul" stagger={90} className={cx("grid gap-4 md:grid-cols-12 lg:gap-5", snapRow)}>
          {cases.map(({ card, phone, thumb, flagship }) => {
            const wide = thumb.frame === "browser";
            return (
              <li
                key={card.slug}
                className={cx(
                  "flex",
                  snapCard,
                  flagship ? (wide ? "md:col-span-7" : "md:col-span-5") : "md:col-span-6",
                )}
              >
                <CaseTile
                  card={card}
                  phone={phone}
                  thumb={thumb}
                  flagship={flagship}
                  readLabel={readLabel}
                  selfReported={selfReported}
                />
              </li>
            );
          })}
        </Reveal>
      </Container>
    </Section>
  );
}

type CaseTileProps = {
  card: WorkCard;
  phone?: Figure;
  thumb: CaseThumb;
  flagship?: Flagship;
  readLabel: string;
  selfReported: string;
};

function CaseTile({ card, phone, thumb, flagship, readLabel, selfReported }: CaseTileProps) {
  const drawn = "mocks" in thumb || "mock" in thumb;
  const reported = flagship?.figures.some((figure) => figure.selfReported) ?? card.factSelfReported === true;

  return (
    <article className="zoom-host lift relative flex w-full flex-col overflow-hidden rounded-panel bg-paper ring-1 ring-line">
      <Stage card={card} phone={phone} thumb={thumb} compact={!flagship} />
      <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6 lg:p-7">
        <p className="font-mono text-micro text-slate uppercase">{card.kind}</p>
        <h3 className="font-display text-heading text-balance">{card.name}</h3>
        <p className="max-w-[36rem] text-small text-pretty text-copy">{flagship?.summary ?? card.title}</p>
        {flagship ? (
          <dl
            className="mt-2 grid gap-4 border-t border-line pt-5"
            style={{ gridTemplateColumns: `repeat(${flagship.figures.length}, minmax(0, 1fr))` } as CSSProperties}
          >
            {flagship.figures.map((figure) => (
              <div key={figure.label} className="flex flex-col gap-1.5">
                <dt className="order-last text-caption text-pretty text-muted">{figure.label}</dt>
                <dd className="font-display text-heading text-ink">{figure.value}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <p className="mt-1 flex items-start gap-2 border-t border-line pt-4 text-small text-ink">
            <Icon name="check" className="mt-0.5 size-4 flex-none text-brand" />
            {card.fact}
          </p>
        )}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-1 pt-2">
          <TextLink href={card.href} className="text-brand after:absolute after:inset-0 after:content-['']">
            {readLabel}
            <span className="sr-only">: {card.name}</span>
          </TextLink>
          <span className="flex items-center gap-3">
            {reported ? <span className="font-mono text-micro text-muted uppercase">{selfReported}</span> : null}
            {drawn ? <Illustrative /> : null}
          </span>
        </div>
      </div>
    </article>
  );
}

// ------------------------------------------------------------------ Stage

function Stage({ card, phone, thumb, compact }: { card: WorkCard; phone?: Figure; thumb: CaseThumb; compact: boolean }) {
  if (thumb.frame === "phones") {
    return (
      <div className="relative aspect-[16/11] flex-none overflow-hidden wash-corner md:aspect-auto md:min-h-72 md:flex-1">
        <div className="zoom-media absolute inset-x-0 top-[9%] -bottom-[14%] flex items-start justify-center gap-[6%]">
          {"screens" in thumb
            ? thumb.screens.map((screen, index) => (
                <PhoneFrame key={screen.alt} className={cx("relative h-full", index === 1 && "translate-y-[9%]")}>
                  <Image
                    src={screen.image}
                    alt={screen.alt}
                    fill
                    sizes="(min-width: 1080px) 190px, (min-width: 760px) 18vw, 40vw"
                    className="object-cover object-top"
                  />
                </PhoneFrame>
              ))
            : thumb.mocks.map((mock, index) => (
                <PhoneFrame key={mock} className={cx("relative h-full", index === 1 && "translate-y-[9%]")}>
                  <MockArt mock={mock} label={index === 0 ? thumb.label : undefined} />
                </PhoneFrame>
              ))}
        </div>
      </div>
    );
  }

  const screen = ("screen" in thumb ? thumb.screen : undefined) ?? card.image;
  return (
    <div
      className={cx(
        "relative flex-none overflow-hidden wash-panel",
        compact ? "aspect-[16/9]" : "aspect-[16/11]",
      )}
    >
      <div className="zoom-media absolute inset-0">
        <BrowserFrame bar={thumb.bar} className={cx("absolute left-[6%]", compact ? "top-[11%] w-[70%]" : "top-[9%] w-[75%]")}>
          {screen ? (
            <Image
              src={screen.image}
              alt={screen.alt}
              fill
              sizes="(min-width: 1080px) 560px, (min-width: 760px) 44vw, 80vw"
              className="object-cover object-top"
            />
          ) : null}
        </BrowserFrame>
        {phone ? (
          <PhoneFrame className={cx("absolute right-[5%]", compact ? "top-[20%] w-[18%]" : "top-[22%] w-[21%]")}>
            <Image
              src={phone.image}
              alt={phone.alt}
              fill
              sizes="(min-width: 1080px) 150px, (min-width: 760px) 12vw, 22vw"
              className="object-cover object-top"
            />
          </PhoneFrame>
        ) : null}
      </div>
    </div>
  );
}

const barIcons = { lock: "lock", play: "play", private: "key", archive: "layers", prototype: "spark" } as const;

/** A light browser window: three dots and the site's address over a 16:10 screen. */
function BrowserFrame({ bar, className, children }: { bar: ThumbBar; className?: string; children: ReactNode }) {
  return (
    <div
      className={cx(
        "overflow-hidden rounded-[7px] bg-paper shadow-[0_26px_48px_-26px_rgb(59_20_145/0.42),0_2px_6px_rgb(59_20_145/0.08)] ring-1 ring-[rgb(59_20_145/0.1)]",
        className,
      )}
    >
      <div className="flex h-6 items-center gap-1 border-b border-line-soft bg-[#fbfaff] px-2.5">
        <span className="size-1.5 rounded-full bg-line-strong" />
        <span className="size-1.5 rounded-full bg-line-strong" />
        <span className="size-1.5 rounded-full bg-line-strong" />
        <span className="mx-auto flex min-w-0 items-center gap-1 rounded-pill bg-[#f1edfa] px-2.5 py-0.5 font-mono text-[0.625rem] leading-none text-slate">
          <Icon name={barIcons[bar.icon]} className="size-2.5 flex-none" stroke={2} />
          <span className="truncate">{bar.text}</span>
        </span>
        <span className="w-6" />
      </div>
      <div className="relative aspect-[16/10] bg-panel-2">{children}</div>
    </div>
  );
}

/** A dark phone with a camera island; the screen keeps a 9:19.5 shape at any width. The caller positions it (relative or absolute). */
function PhoneFrame({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div
      className={cx(
        "aspect-[9/19.5] flex-none rounded-[15%/6.9%] bg-[#1b1a1f] shadow-[0_30px_50px_-24px_rgb(59_20_145/0.5)] ring-1 ring-black/40",
        className,
      )}
    >
      <div className="absolute inset-x-[3.6%] inset-y-[1.7%] overflow-hidden rounded-[12%/5.6%] bg-paper">{children}</div>
      <span className="absolute top-[3%] left-1/2 h-[2.6%] w-[27%] -translate-x-1/2 rounded-pill bg-[#1b1a1f]" />
    </div>
  );
}
