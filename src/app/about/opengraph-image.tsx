import { createOgImage, ogContentType, ogSize } from "@/lib/og-image";
import { site } from "@/lib/site";

export const alt = `About · ${site.name}`;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return createOgImage("Why “Quadra”?", site.tagline);
}
