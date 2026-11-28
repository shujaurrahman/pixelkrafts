import { CountUp } from "@/components/motion/count-up";

type MetricValueProps = {
  value: string;
  /** Count the figure up from 1 as it scrolls into view. */
  count?: boolean;
};

/** A figure such as "100+" or "100%", its trailing sign set in the accent colour. */
export function MetricValue({ value, count = false }: MetricValueProps) {
  const sign = /[+%]$/.exec(value)?.[0];
  const figure = sign ? value.slice(0, -1) : value;
  const number = count ? <CountUp value={figure} /> : figure;
  if (!sign) return number;

  return (
    <>
      {number}
      <span className="text-accent">{sign}</span>
    </>
  );
}
