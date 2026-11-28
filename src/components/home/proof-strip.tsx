import { CountUp } from "@/components/motion/count-up";
import { PlayGate } from "@/components/motion/play-gate";
import { Reveal } from "@/components/motion/reveal";
import { ClientLogos } from "@/components/sections/client-logos";
import { Container } from "@/components/ui/container";
import type { homePage } from "@/content/home";
import { StatArt } from "./stat-art";

type ProofStripProps = Pick<typeof homePage, "stats">;

/** The company in four figures that count up, each under a small moving line drawing, then a slow strip of client logos. */
export function HomeProofStrip({ stats }: ProofStripProps) {
  return (
    <section aria-label={stats.label} className="pt-6 pb-section-tight sm:pt-10">
      <Container>
        <PlayGate threshold={0.2}>
          <dl className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-4">
            {stats.items.map((stat, index) => (
              <Reveal key={stat.label} delay={50 + index * 70} className="flex flex-col items-center border-t border-line pt-6 text-center sm:pt-8">
                <dt className="order-2 mt-3 text-small text-balance text-copy sm:text-body">{stat.label}</dt>
                <dd className="order-1 flex flex-col items-center">
                  <StatArt name={stat.art} className="mb-4 max-sm:h-14!" />
                  <CountUp value={stat.value} className="font-display text-stat tabular-nums" />
                </dd>
              </Reveal>
            ))}
          </dl>
        </PlayGate>

        <ClientLogos className="mt-20 sm:mt-28" />
      </Container>
    </section>
  );
}
