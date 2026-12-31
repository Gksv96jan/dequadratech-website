import { createOgImage, ogContentType, ogSize } from "@/lib/og-image";
import { site } from "@/lib/site";

export const alt = `${site.name} — ${site.tagline}`;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return createOgImage(site.name, site.tagline);
}
