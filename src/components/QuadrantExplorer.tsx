"use client";

import { useState } from "react";
import Link from "next/link";
import { services, type ServiceId } from "@/lib/site";

const squareStyles: Record<ServiceId, string> = {
  managed: "bg-cream text-ink",
  cloud: "bg-accent-strong text-paper",
  security: "bg-coal text-paper",
  build: "bg-sand text-ink",
};

/**
 * Interactive 2x2 brand quadrant: the four service areas.
 * Native <button>s keep it fully keyboard-operable.
 */
export function QuadrantExplorer() {
  const [activeId, setActiveId] = useState<ServiceId>("managed");
  const active = services.find((service) => service.id === activeId) ?? services[0];

  return (
    <div className="grid items-start gap-10 lg:grid-cols-2">
      <div
        className="grid grid-cols-2 gap-3"
        role="group"
        aria-label="Choose a service area"
      >
        {services.map((service) => {
          const isActive = service.id === activeId;
          return (
            <button
              key={service.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveId(service.id)}
              className={`flex aspect-square w-full min-w-0 cursor-pointer touch-manipulation flex-col justify-between overflow-hidden rounded-sm border border-ink/15 p-5 text-left transition-transform duration-200 hover:-translate-y-0.5 sm:p-6 ${squareStyles[service.id]} ${
                isActive ? "ring-2 ring-accent-strong ring-offset-2 ring-offset-paper" : ""
              }`}
            >
              <span className="font-display text-[10px] font-semibold tracking-[0.14em] uppercase sm:text-xs sm:tracking-widest">
                {service.quadrant}
              </span>
              <span className="font-display text-lg leading-tight font-bold [overflow-wrap:anywhere] sm:text-2xl">
                {service.title}
              </span>
            </button>
          );
        })}
      </div>

      <div aria-live="polite">
        <h3 className="font-display text-2xl font-bold sm:text-3xl">{active.title}</h3>
        <p className="mt-3 leading-relaxed text-ink/80">{active.description}</p>
        <ul className="mt-5 space-y-2">
          {active.deliverables.map((item) => (
            <li key={item} className="flex gap-3 text-[15px] leading-relaxed">
              <span aria-hidden="true" className="mt-2 h-2.5 w-2.5 shrink-0 bg-accent-strong" />
              {item}
            </li>
          ))}
        </ul>
        <Link
          href={`/services#${active.id}`}
          className="mt-6 inline-block font-semibold text-accent-strong underline decoration-2 underline-offset-4 hover:text-ink"
        >
          More about {active.title.toLowerCase()}
        </Link>
      </div>
    </div>
  );
}
