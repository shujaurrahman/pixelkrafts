"use client";

import { Icon } from "@/components/ui/icon";
import { cx } from "@/lib/cx";
import { appear, Pill, ScreenFrame, Tick, useSteps } from "./kit";

export function StoreScreen() {
  const step = useSteps(5);
  return (
    <ScreenFrame
      title="yourstore.in"
      description="A shopper adds a track lighting kit to the cart and pays by UPI. The payment is verified and the order is confirmed. Another shopper who left a cart gets a reminder email."
      bodyClassName="bg-paper"
    >
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <span className="font-display text-small font-medium tracking-wide uppercase">Brightline</span>
        <span className="flex gap-4 text-caption text-slate">
          <span>Shop</span>
          <span>Kits</span>
          <span className="relative flex items-center gap-1 text-ink">
            <Icon name="cart" className="size-4" /> Cart
            <span
              className={cx(
                "absolute -top-2 -right-3 grid size-4 place-items-center rounded-full bg-brand text-[0.625rem] text-paper",
                appear(step >= 1, "scale-50"),
              )}
            >
              1
            </span>
          </span>
        </span>
      </div>
      <div className="grid grid-cols-1 gap-5 p-4 sm:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-panel-2 sm:aspect-auto sm:h-[20rem]">
          <div className="absolute inset-x-6 top-1/2 h-2 -translate-y-1/2 rounded-full bg-ink" />
          {[0, 1, 2].map((spot) => (
            <div
              key={spot}
              className="absolute top-1/2 h-10 w-6 rounded-b-pill bg-ink"
              style={{ left: `${22 + spot * 24}%` }}
            >
              <span className="absolute -bottom-6 left-1/2 size-10 -translate-x-1/2 rounded-full bg-ember/25 blur-md" />
            </div>
          ))}
        </div>
        <div className="flex flex-col">
          <p className="text-micro text-slate uppercase">Track lighting</p>
          <p className="mt-1 font-display text-heading">Pro Track Kit, 2 m</p>
          <p className="mt-2 text-small text-slate">3 spotlights, black, ready to fit.</p>
          <p className="mt-3 font-display text-title">₹4,999</p>
          <span
            className={cx(
              "mt-4 inline-flex h-10 items-center justify-center rounded-sm text-small font-medium transition-colors duration-(--duration-base)",
              step >= 1 ? "bg-ink text-paper" : "bg-brand text-paper",
            )}
          >
            {step >= 1 ? "Added to cart" : "Add to cart"}
          </span>
        </div>
      </div>
      <div
        className={cx(
          "absolute inset-y-0 right-0 flex w-[min(19rem,88%)] flex-col gap-3 border-s border-line bg-paper p-4 shadow-float transition-transform duration-(--duration-slow) ease-out motion-reduce:transition-none",
          step >= 2 && step < 4 ? "translate-x-0" : "translate-x-full",
        )}
      >
        <p className="font-display text-title">Checkout</p>
        <p className="flex justify-between text-caption">
          <span>Pro Track Kit, 2 m</span> <span>₹4,999</span>
        </p>
        <p className="flex justify-between text-caption text-slate">
          <span>Delivery</span> <span>Free</span>
        </p>
        <div className="rounded-card border border-line p-3 text-caption">
          <p className="font-medium">Pay with UPI</p>
          <p className="text-slate">Cards and wallets also accepted</p>
        </div>
        <div className={cx("mt-auto rounded-card bg-ok/10 p-3 text-caption", appear(step >= 3))}>
          <p className="flex items-center gap-2 font-medium text-ok">
            <Tick /> Payment verified
          </p>
          <p className="mt-1 text-slate">Order #2381 confirmed</p>
        </div>
      </div>
      <div className={cx("absolute bottom-4 left-4 w-[min(20rem,calc(100%-2rem))] rounded-card border border-line bg-paper p-3 shadow-float", appear(step >= 4))}>
        <p className="flex items-center gap-2 text-caption font-medium">
          <Icon name="mail" className="size-4 text-brand" /> Reminder sent to Neha
          <Pill className="ms-auto">Auto</Pill>
        </p>
        <p className="mt-1 text-caption text-slate">&ldquo;You left something in your cart. It is still waiting for you.&rdquo;</p>
      </div>
    </ScreenFrame>
  );
}
