import type { EngagementModel, Handover, IconName, Offering } from "@/content/types";

type Node = { icon: IconName; label: string };

type IconCard = { icon: IconName; title: string; body: string };

/**
 * A service page: the fields every offering shares, then the parts only a
 * service page shows. A part is left out where it would not be true, such as
 * a code handover for advice.
 */
export type Service = Omit<Offering, "kind" | "problem"> & {
  kind: "service";
  // Each problem with its icon, and what we do about it in one line.
  problem: { heading: string; lede?: string; items: readonly (IconCard & { fix: string })[] };
  // How it fits together, drawn as a diagram: what comes in, what we build, what comes out.
  flow?: {
    heading: string;
    lede?: string;
    inputs: { label: string; items: readonly Node[] };
    core: { label: string; title: string; tiles: readonly Node[] };
    outputs: { label: string; items: readonly Node[] };
  };
  // Who it suits, for a service our case studies do not cover yet.
  audience?: { heading: string; lede?: string; items: readonly IconCard[] };
  // What the client keeps, drawn as a folder; folder names the top of the tree.
  handover?: Handover & { folder?: string };
  engage: { heading: string; lede?: string; items: readonly EngagementModel[]; footnote?: string };
};
