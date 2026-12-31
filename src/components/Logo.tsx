import { site } from "@/lib/site";

/** Brand mark: a 2x2 quadrant grid with one accent square. */
export function QuadrantMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      role="img"
      aria-label={`${site.name} logo`}
      focusable="false"
    >
      <rect x="1" y="1" width="13" height="13" fill="currentColor" />
      <rect x="18" y="1" width="13" height="13" fill="#f0642e" />
      <rect x="1" y="18" width="13" height="13" fill="currentColor" opacity="0.55" />
      <rect x="18" y="18" width="13" height="13" fill="currentColor" opacity="0.8" />
    </svg>
  );
}

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <QuadrantMark />
      <span
        className={`font-display text-lg font-bold tracking-tight ${
          dark ? "text-paper" : "text-ink"
        }`}
      >
        De<span className={dark ? "text-accent" : "text-accent-strong"}>Quadra</span>Tech
      </span>
    </span>
  );
}
