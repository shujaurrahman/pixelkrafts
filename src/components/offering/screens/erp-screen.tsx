"use client";

import { Icon } from "@/components/ui/icon";
import { cx } from "@/lib/cx";
import { appear, dimUntil, Pill, ScreenFrame, Tick, useSteps } from "./kit";

const stages = ["Quote", "Order", "Invoice", "Paid"] as const;
const titles = ["Quote Q-1042", "Order SO-1042", "Invoice INV-1042", "Invoice INV-1042"] as const;

const lines = [
  ["Ergo task chair", "12", "₹8,400"],
  ["Height-adjustable desk", "6", "₹21,500"],
  ["Acoustic panel set", "4", "₹6,200"],
] as const;

export function ErpScreen() {
  const step = useSteps(4, { interval: 1700 });
  return (
    <ScreenFrame
      title="Business OS"
      description="One record moves from quote to order to GST invoice to paid, without being typed again. Stock goes down when the order is placed, and the payment is verified before the invoice is marked paid."
      bodyClassName="flex flex-col bg-panel"
    >
      <ol className="grid grid-cols-4 gap-1.5 border-b border-line bg-paper p-3">
        {stages.map((stage, index) => (
          <li
            key={stage}
            className={cx(
              "flex items-center justify-center gap-1.5 rounded-sm py-2 text-micro font-medium transition-colors duration-(--duration-base)",
              index < step ? "bg-ok/10 text-ok" : index === step ? "bg-ink text-paper" : "bg-panel-2 text-faint",
            )}
          >
            {index < step ? <Icon name="check" stroke={2.5} className="size-3" /> : null}
            {stage}
          </li>
        ))}
      </ol>
      <div className="grid flex-1 grid-cols-1 gap-3 p-4 sm:grid-cols-[minmax(0,8fr)_minmax(0,4fr)]">
        <div className="flex flex-col rounded-card border border-line bg-paper p-4 shadow-lift">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p key={titles[step]} className="font-display text-title motion-safe:animate-[fade-in_400ms_ease-out]">
                {titles[step]}
              </p>
              <p className="text-caption text-slate">Nova Interiors · Pune</p>
            </div>
            {step === 3 ? <Pill tone="ok">Paid</Pill> : step === 2 ? <Pill tone="brand">Due in 15 days</Pill> : <Pill>Draft</Pill>}
          </div>
          <table className="mt-4 w-full text-caption">
            <tbody className="divide-y divide-line-soft">
              {lines.map(([item, qty, price]) => (
                <tr key={item}>
                  <td className="py-1.5">{item}</td>
                  <td className="py-1.5 text-right text-slate">× {qty}</td>
                  <td className="py-1.5 text-right font-medium">{price}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-auto space-y-1 border-t border-line pt-3 text-caption">
            <p className={cx("flex justify-between text-slate", appear(step >= 2))}>
              <span>GST 18%</span> <span>₹45,828</span>
            </p>
            <p className="flex justify-between font-medium">
              <span>Total</span> <span>{step >= 2 ? "₹3,00,428" : "₹2,54,600"}</span>
            </p>
          </div>
        </div>
        <div className="hidden flex-col gap-3 sm:flex">
          <div className="rounded-card border border-line bg-paper p-3">
            <p className="font-mono text-micro text-faint uppercase">Stock · chairs</p>
            <p className="mt-1 font-display text-heading tabular-nums">{step >= 1 ? 108 : 120}</p>
            <p className={cx("text-micro text-brand", appear(step >= 1))}>−12 reserved for SO-1042</p>
          </div>
          <div className={cx("rounded-card border border-line bg-paper p-3", dimUntil(step >= 3))}>
            <p className="flex items-center gap-2 text-caption font-medium">
              <Tick done={step >= 3} /> Payment verified
            </p>
            <p className="mt-1 text-micro text-slate">Razorpay · recorded once in the ledger</p>
          </div>
        </div>
      </div>
    </ScreenFrame>
  );
}
