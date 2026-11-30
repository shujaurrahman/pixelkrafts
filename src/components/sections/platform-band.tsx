import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Section } from "@/components/ui/section";
import { platformBand, platformGroups } from "@/content/platforms";

type PlatformBandProps = { tone?: "paper" | "tint"; divider?: boolean };

/**
 * The tools we build client work on, grouped by job, as monochrome marks. These are tools
 * we use, not partnerships: the note under the heading says so in words.
 */
export function PlatformBand({ tone = "paper", divider = true }: PlatformBandProps) {
  return (
    <Section id="platforms" tone={tone} spacing="compact" divider={divider} aria-labelledby="platforms-heading">
      <Container>
        <div className="grid gap-x-16 gap-y-7 sm:gap-y-10 lg:grid-cols-[18rem_minmax(0,1fr)]">
          <Reveal stagger={90}>
            <Eyebrow className="mb-3 sm:mb-4">{platformBand.eyebrow}</Eyebrow>
            <h2 id="platforms-heading" className="text-heading text-balance">
              {platformBand.heading}
            </h2>
            <p className="mt-3 max-w-[30rem] text-small text-pretty text-muted">{platformBand.note}</p>
          </Reveal>
          <Reveal as="ul" stagger={70} className="grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-3 sm:gap-y-8 lg:grid-cols-5">
            {platformGroups.map((group) => (
              <li key={group.label}>
                <h3 className="mb-3 font-mono text-micro sm:mb-4 text-slate uppercase">{group.label}</h3>
                <ul className="flex flex-col gap-2.5 sm:gap-3.5">
                  {group.items.map((item) => (
                    <li key={item.name} className="group/tool flex items-center gap-3 text-small text-graphite">
                      <svg
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        focusable="false"
                        className="size-[22px] flex-none text-ink/75 transition-colors duration-(--duration-base) group-hover/tool:text-brand"
                      >
                        <path d={item.path} fill="currentColor" />
                      </svg>
                      {item.name}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
