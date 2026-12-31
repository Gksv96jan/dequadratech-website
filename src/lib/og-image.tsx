import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const ogSize = { width: 1200, height: 630 } as const;
export const ogContentType = "image/png";

/**
 * Shared branded social-preview image (1200x630) for every route.
 * Rendered by each segment's opengraph-image.tsx file convention.
 * Inline hex is unavoidable here: next/og renders outside the Tailwind theme.
 */
export function createOgImage(title: string, subtitle: string = site.tagline) {
  const quadrant = (background: string, opacity = 1) => ({
    width: 150,
    height: 150,
    background,
    opacity,
    borderRadius: 6,
  });

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          backgroundColor: "#11151A",
          padding: "64px 72px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            maxWidth: 640,
          }}
        >
          <div style={{ display: "flex", gap: 10, marginBottom: 36 }}>
            <div style={{ width: 26, height: 26, backgroundColor: "#F6F3EC", borderRadius: 3 }} />
            <div style={{ width: 26, height: 26, backgroundColor: "#F0642E", borderRadius: 3 }} />
            <div style={{ width: 26, height: 26, backgroundColor: "#F6F3EC", opacity: 0.55, borderRadius: 3 }} />
            <div style={{ width: 26, height: 26, backgroundColor: "#F6F3EC", opacity: 0.8, borderRadius: 3 }} />
          </div>
          <div
            style={{
              fontSize: 66,
              fontWeight: 700,
              lineHeight: 1.08,
              color: "#F6F3EC",
              fontFamily: "sans-serif",
              letterSpacing: -1,
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontSize: 30,
              lineHeight: 1.35,
              color: "#AEB8C0",
              fontFamily: "sans-serif",
              marginTop: 26,
            }}
          >
            {subtitle}
          </div>
          <div
            style={{
              fontSize: 24,
              fontWeight: 700,
              color: "#F0642E",
              fontFamily: "sans-serif",
              marginTop: 40,
            }}
          >
            {site.name}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            width: 316,
            gap: 16,
          }}
        >
          <div style={quadrant("#F6F3EC")} />
          <div style={quadrant("#F0642E")} />
          <div style={quadrant("#1B2129")} />
          <div style={quadrant("#DDD5C2")} />
        </div>
      </div>
    ),
    { ...ogSize },
  );
}
