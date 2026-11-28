"use client";

import { Icon } from "@/components/ui/icon";
import { cx } from "@/lib/cx";
import { appear, Pill, ScreenFrame, Tick, useSteps } from "./kit";

const items = [
  { name: "Atta, 5 kg", price: 265 },
  { name: "Toor dal, 1 kg", price: 160 },
  { name: "Milk, 1 litre", price: 66 },
  { name: "Basmati rice, 1 kg", price: 140 },
] as const;

const inCart = 3;
const total = items.slice(0, inCart).reduce((sum, item) => sum + item.price, 0);

export function MobileScreen() {
  const step = useSteps(5);
  const shopping = step <= 1;
  return (
    <ScreenFrame
      title="Corner Kirana app"
      description="A grocery app on a phone. A shopper adds atta, dal and milk to the cart, places the order with cash on delivery, and watches the delivery rider on a map until the order arrives."
      bodyClassName="grid place-items-center bg-panel"
    >
      <div className="relative h-[23rem] w-[13.5rem] overflow-hidden rounded-[2rem] border-[6px] border-ink bg-paper shadow-float sm:h-[25rem] sm:w-[14.5rem]">
        <div className="absolute top-1.5 left-1/2 h-4 w-16 -translate-x-1/2 rounded-pill bg-ink" />

        {/* Shopping */}
        <div className={cx("absolute inset-0 flex flex-col pt-8 transition-opacity duration-(--duration-base)", shopping ? "opacity-100" : "opacity-0")}>
          <p className="px-4 font-display text-small font-medium">Corner Kirana</p>
          <p className="px-4 text-micro text-slate">Delivery in 20 minutes</p>
          <ul className="mt-3 flex-1 space-y-1.5 px-3">
            {items.map((item, index) => {
              const added = step >= 1 && index < inCart;
              return (
                <li key={item.name} className="flex items-center gap-2 rounded-sm border border-line px-2.5 py-2 text-micro">
                  <span className="size-6 flex-none rounded-xs bg-panel-2" />
                  <span className="flex-1">
                    <span className="block font-medium text-ink">{item.name}</span>₹{item.price}
                  </span>
                  <span
                    className={cx(
                      "grid h-6 min-w-6 place-items-center rounded-xs px-1.5 font-medium transition-colors duration-(--duration-base)",
                      added ? "bg-brand text-paper" : "border border-brand text-brand",
                    )}
                  >
                    {added ? "1" : "Add"}
                  </span>
                </li>
              );
            })}
          </ul>
          <div className={cx("m-3 flex items-center justify-between rounded-sm bg-brand px-3 py-2.5 text-micro text-paper", appear(step >= 1))}>
            <span>
              {inCart} items · ₹{total}
            </span>
            <span className="font-medium">Place order →</span>
          </div>
        </div>

        {/* Order placed, then tracking */}
        <div className={cx("absolute inset-0 flex flex-col pt-8", shopping ? "pointer-events-none opacity-0" : appear(true))}>
          <div className="flex items-center gap-2 px-4">
            <Tick />
            <p className="text-micro">
              <span className="block font-medium text-ink">Order placed</span>
              Cash on delivery · ₹{total}
            </p>
          </div>
          <div className={cx("relative mx-3 mt-4 flex-1 overflow-hidden rounded-sm bg-panel-2", appear(step >= 3))}>
            <svg viewBox="0 0 200 200" className="absolute inset-0 size-full" preserveAspectRatio="none">
              <path d="M0 60h200M0 140h200M60 0v200M140 0v200" className="stroke-paper" strokeWidth="10" />
              <path d="M30 170 V140 H140 V60 H170" className="stroke-brand" strokeWidth="3" fill="none" strokeDasharray="6 5" />
            </svg>
            <span
              className={cx(
                "absolute grid size-6 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-ink text-paper shadow-card",
                "transition-[left,top] duration-[2200ms] ease-in-out motion-reduce:transition-none",
              )}
              style={step >= 4 ? { left: "70%", top: "30%" } : { left: "15%", top: "85%" }}
            >
              <Icon name="truck" className="size-3.5" />
            </span>
            <span className="absolute top-[30%] left-[85%] grid size-5 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-brand text-paper">
              <Icon name="pin" className="size-3" />
            </span>
          </div>
          <div className="m-3 flex items-center justify-between rounded-sm border border-line px-3 py-2 text-micro">
            <span>
              <span className="block font-medium text-ink">Ravi is on the way</span>
              {step >= 4 ? "Arriving in 2 minutes" : "Arriving in 12 minutes"}
            </span>
            <Pill tone={step >= 4 ? "ok" : "line"}>{step >= 4 ? "Nearly there" : "Packed"}</Pill>
          </div>
        </div>
      </div>
    </ScreenFrame>
  );
}
