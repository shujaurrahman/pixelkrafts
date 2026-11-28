import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { Section } from "@/components/ui/section";
import { casePage } from "@/content/work/case-page";

/** The question the client brought, set large on the corner wash, with a target mark. */
export function CaseChallenge({ problem }: { problem: string }) {
  return (
    <Section id="case-challenge" spacing="compact" aria-labelledby="case-challenge-heading">
      <Container>
        <div className="wash-corner relative grid gap-6 overflow-hidden rounded-panel p-7 ring-1 ring-line sm:p-10 md:grid-cols-[auto_minmax(0,1fr)] md:gap-10 lg:p-14">
          <span
            aria-hidden="true"
            className="grid size-14 place-items-center rounded-pill bg-paper text-brand shadow-[0_10px_24px_-12px_rgb(106_47_240/0.55)] ring-1 ring-line"
          >
            <Icon name="target" className="size-6" />
          </span>
          <div>
            <Eyebrow className="mb-4">{casePage.labels.eyebrows.challenge}</Eyebrow>
            <h2 id="case-challenge-heading" className="max-w-[46rem] text-heading text-balance sm:text-display">
              {problem}
            </h2>
          </div>
        </div>
      </Container>
    </Section>
  );
}
