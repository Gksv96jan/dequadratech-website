"use client";

import { useState } from "react";

const QUADRANTS = [
  { label: "Support", title: "Managed IT", after: "bg-cream text-ink", beforeNote: "Email is down. Again." },
  { label: "Infrastructure", title: "Cloud", after: "bg-accent-strong text-paper", beforeNote: "Who owns this?" },
  { label: "Security", title: "Cybersecurity", after: "bg-coal text-paper", beforeNote: "Vendor A blames Vendor B" },
  { label: "Build", title: "Web, Apps & Data", after: "bg-sand text-ink", beforeNote: "Temporary fix — year three" },
];

/** Clean "after" diagram: the same 2x2 grid, in order. */
function AfterDiagram() {
  return (
    <div className="absolute inset-0 bg-paper p-5 sm:p-8" aria-hidden="true">
      <div className="grid h-full grid-cols-2 gap-3">
        {QUADRANTS.map((q) => (
          <div
            key={q.label}
            className={`flex flex-col justify-between rounded-sm border border-ink/15 p-4 sm:p-5 ${q.after}`}
          >
            <span className="font-display text-[10px] font-semibold tracking-widest uppercase sm:text-xs">
              {q.label}
            </span>
            <span className="font-display text-base leading-tight font-bold [overflow-wrap:anywhere] sm:text-2xl">
              {q.title}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Messy "before" diagram: same grid positions, dashed and annotated. */
function BeforeDiagram() {
  return (
    <div className="absolute inset-0 bg-coal p-5 text-paper sm:p-8" aria-hidden="true">
      <div className="grid h-full grid-cols-2 gap-3">
        {QUADRANTS.map((q, i) => (
          <div
            key={q.label}
            className="flex flex-col justify-between rounded-sm border border-dashed border-paper/40 bg-white/5 p-4 sm:p-5"
          >
            <span className="font-display text-[10px] font-semibold tracking-widest text-paper/60 uppercase sm:text-xs">
              {q.label}?
            </span>
            <span
              className={`inline-block font-display text-sm leading-snug font-semibold text-paper/85 sm:text-lg ${
                i % 2 === 0 ? "-rotate-1" : "rotate-1"
              }`}
            >
              {q.beforeNote}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Afterimage seam demo (from design-taste-frontend): the same 2x2 quadrant
 * detail in two states — before (fragmented vendors) and after (one partner).
 * A native range slider slides the seam; keyboard arrows work natively and
 * the position is instant, so reduced-motion users are unaffected.
 */
export function SeamCompare() {
  const [pos, setPos] = useState(50);

  return (
    <div>
      <div className="relative aspect-[16/11] overflow-hidden rounded-sm select-none sm:aspect-[21/9]">
        <AfterDiagram />
        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        >
          <BeforeDiagram />
        </div>

        <span className="absolute top-3 left-3 z-20 rounded-sm bg-ink px-2.5 py-1 font-display text-xs font-bold tracking-wide text-paper uppercase">
          Before
        </span>
        <span className="absolute top-3 right-3 z-20 rounded-sm bg-paper px-2.5 py-1 font-display text-xs font-bold tracking-wide text-ink uppercase">
          After
        </span>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 bottom-0 z-10 w-[3px] -translate-x-1/2 bg-accent-strong"
          style={{ left: `${pos}%` }}
        >
          <span className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-accent-strong text-lg font-bold text-white ring-4 ring-paper">
            ↔
          </span>
        </div>
      </div>

      <div className="mt-2 flex items-center justify-center gap-4 py-3">
        <label
          htmlFor="seam-range"
          className="font-display text-sm font-semibold tracking-wide text-mist uppercase"
        >
          Slide to compare
        </label>
        <input
          id="seam-range"
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(event) => setPos(Number(event.target.value))}
          className="h-6 w-56 max-w-[60vw] cursor-pointer touch-manipulation sm:w-72"
          style={{ accentColor: "#BB3723" }}
        />
      </div>
      <p className="sr-only">
        Comparison diagram: on the left, support, infrastructure, security and
        building are fragmented across vendors with unclear ownership. On the
        right, the same four quadrants are covered by one accountable partner.
      </p>
    </div>
  );
}
