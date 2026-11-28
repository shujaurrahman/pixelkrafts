import type { CSSProperties } from "react";
import type { PhotoCrop } from "@/content/team";

/** Zooms an image about the point set by cropStyle on its frame. */
export const cropClass = "origin-(--crop-origin) scale-(--crop-zoom)";

/** Sets a photo's crop on its frame, which must clip it (overflow-hidden). */
export function cropStyle(crop: PhotoCrop) {
  return { "--crop-origin": `${crop.x}% ${crop.y}%`, "--crop-zoom": crop.zoom } as CSSProperties;
}
