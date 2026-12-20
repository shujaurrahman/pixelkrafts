import Image from "next/image";
import { PlayGate } from "@/components/motion/play-gate";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { SmartLink } from "@/components/ui/smart-link";
import { TextLink } from "@/components/ui/text-link";
import type { homePage } from "@/content/home";
import { industries, industryHref } from "@/content/industries";
import { offeringBySlug, offeringHref } from "@/content/offerings";
import { AutomationStage, type Business } from "./automation-stage";

type HomeAutomationProps = (typeof homePage)["automation"];

/** AI automation by kind of business: one picture per industry, with a few moments of its day being handled. */
export function HomeAutomation({ heading, lede, link, tabs, runsOn, more }: HomeAutomationProps) {
  const businesses = industries.flatMap(({ slug, label, photo, hero, build, day }): Business[] => {
    // The first moment with a reply is the conversation; the last three of the others are the checklist.
    const chat = day.steps.find((step) => step.reply);
    if (!chat) return [];

    return [
      {
        id: slug,
        name: label,
        photo: (
          <Image
            src={photo.image}
            alt=""
            fill
            sizes="(width < 760px) 100vw, 1040px"
            className="object-cover"
            style={{ objectPosition: photo.focus }}
          />
        ),
        chat: { icon: chat.icon, time: chat.time, title: chat.title, sample: chat.sample, reply: chat.reply },
        day: {
          heading: day.heading,
          done: day.steps
            .filter((step) => step !== chat)
            .slice(-3)
            .map(({ time, title, sample }) => ({ time, title, sample })),
        },
        products: (
          <p className="flex flex-wrap items-center gap-1.5 text-caption">
            <span className="mr-1 text-muted">{runsOn}</span>
            {build.map((item) => {
              const offering = offeringBySlug(item.slug);
              return (
                <SmartLink
                  key={item.slug}
                  href={offeringHref(offering)}
                  className="inline-flex min-h-8 items-center rounded-pill bg-wash px-2.5 font-medium transition-colors duration-(--duration-fast) hover:bg-ink hover:text-paper"
                >
                  {offering.name}
                </SmartLink>
              );
            })}
          </p>
        ),
        about: (
          <>
            <p className="max-w-[24em] text-lede text-pretty">{hero.lede}</p>
            <TextLink href={industryHref(slug)} className="mt-2">
              {more}
              <span className="sr-only">: {label}</span>
            </TextLink>
          </>
        ),
      },
    ];
  });

  return (
    <section id="automation" aria-labelledby="automation-heading" className="py-section">
      <Container>
        <SectionHeader
          id="automation-heading"
          title={heading}
          lede={lede}
          action={<TextLink href={link.href}>{link.label}</TextLink>}
        />
        <PlayGate>
          <AutomationStage label={tabs} businesses={businesses} />
        </PlayGate>
      </Container>
    </section>
  );
}
