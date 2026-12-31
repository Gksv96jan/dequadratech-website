import { createOgImage, ogContentType, ogSize } from "@/lib/og-image";
import { site } from "@/lib/site";

export const alt = `Contact · ${site.name}`;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return createOgImage("Tell us what's slowing you down", site.tagline);
}
