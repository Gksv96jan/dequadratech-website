"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Gentle rise-on-scroll for below-fold content. Transform-only (no opacity
 * change) so text stays fully legible throughout, and fully disabled for
 * reduced-motion users. Server-rendered content is visible by default;
 * the offset class is applied via DOM after mount (progressive enhancement).
 */
export function Reveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.classList.add("translate-y-6");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.remove("translate-y-6");
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`transition-transform duration-700 ease-out ${className}`}>
      {children}
    </div>
  );
}
