import { createOgImage, ogContentType, ogSize } from "@/lib/og-image";
import { site } from "@/lib/site";

export const alt = `Services · ${site.name}`;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return createOgImage(
    "Four quadrants of IT services",
    "Managed IT · Cloud · Cybersecurity · Web, Apps & Data",
  );
}
