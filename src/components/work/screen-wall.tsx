import Image from "next/image";
import { PlayGate } from "@/components/motion/play-gate";
import type { Figure } from "@/content/types";
import { caseThumbs } from "@/content/work/thumbs";
import { workPage } from "@/content/work/work-page";
import { cx } from "@/lib/cx";

type Screen = { slug: string; address: string; figure: Figure };

// Only real screens of the work, never a drawn one, each under the address it runs at.
function screens(): Screen[] {
  return workPage.explorer.items.flatMap((card): Screen[] => {
    const thumb = caseThumbs[card.slug];
    if (thumb.frame !== "browser" || "mock" in thumb) return [];
    const figure: Figure | null = "screen" in thumb ? thumb.screen : card.image;
    if (!figure || figure.illustrative) return [];
    return [{ slug: card.slug, address: thumb.bar.text, figure }];
  });
}

/**
 * Two rows of the work's real screens drifting past in opposite directions, full width,
 * under the work hero. It only decorates: every screen is a card further down, so the wall
 * is hidden from screen readers. It runs only while on screen and stops for reduced motion.
 */
export function ScreenWall() {
  const all = screens();
  const half = Math.ceil(all.length / 2);
  const rows = [all.slice(0, half), all.slice(half)];

  return (
    <PlayGate
      threshold={0.15}
      className="wash-panel relative mx-[calc(50%-50vw)] overflow-hidden border-y border-line-soft py-8 sm:py-10"
    >
      <div aria-hidden="true" className="dot-grid absolute inset-0 opacity-60 mask-y-from-40%" />
      <div aria-hidden="true" className="relative flex flex-col gap-5 mask-x-from-88% mask-x-to-100%">
        {rows.map((row, index) => (
          <div
            key={index}
            className={cx(
              "flex w-max animate-marquee [animation-duration:150s] hover:[animation-play-state:paused] motion-reduce:animate-none",
              index === 1 && "-ms-48 [animation-direction:reverse]",
            )}
          >
            {/* The row twice over, so the loop has no seam at -50%. */}
            {[...row, ...row].map((screen, position) => (
              <MiniBrowser key={`${screen.slug}-${position}`} screen={screen} />
            ))}
          </div>
        ))}
      </div>
    </PlayGate>
  );
}

function MiniBrowser({ screen }: { screen: Screen }) {
  return (
    <div className="me-5 w-[16.5rem] flex-none overflow-hidden rounded-[9px] bg-paper shadow-[0_0_0_1px_rgb(31_32_34/0.07),0_22px_44px_-26px_rgb(59_20_145/0.5)] sm:w-[21rem]">
      <div className="relative flex h-6.5 items-center gap-1 border-b border-line-soft bg-[#fbfaff] px-2.5 sm:h-7.5">
        <span className="size-1.5 rounded-full bg-line-strong" />
        <span className="size-1.5 rounded-full bg-line-strong" />
        <span className="size-1.5 rounded-full bg-line-strong" />
        <span className="absolute top-1/2 left-1/2 max-w-[62%] -translate-1/2 truncate rounded-pill bg-[#f1edfa] px-2.5 py-px text-[0.625rem] text-body sm:text-[0.6875rem]">
          {screen.address}
        </span>
      </div>
      <div className="relative aspect-[16/10] bg-panel">
        <Image src={screen.figure.image} alt="" fill sizes="(min-width: 600px) 336px, 264px" className="object-cover object-top" />
      </div>
    </div>
  );
}
