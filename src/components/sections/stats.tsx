import { CountUp } from "@/components/motion/count-up";

type StatsProps = { items: readonly { value: string; label: string }[] };

/** Four large figures in a row, two on phones, each counting up as it scrolls in. */
export function Stats({ items }: StatsProps) {
  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
      {items.map((stat) => (
        <div key={stat.label} className="flex flex-col border-t border-divider pt-4 sm:pt-6">
          <dt className="order-2 mt-1 text-copy sm:mt-2">{stat.label}</dt>
          <dd className="font-display text-stat tabular-nums max-sm:text-[2.5rem]">
            <CountUp value={stat.value} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
