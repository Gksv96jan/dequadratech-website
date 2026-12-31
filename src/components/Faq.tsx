"use client";

import { useState } from "react";
import { faqs } from "@/lib/site";

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-sand border-y border-sand">
      {faqs.map((faq, index) => {
        const open = openIndex === index;
        const panelId = `faq-panel-${index}`;
        const buttonId = `faq-button-${index}`;
        return (
          <div key={faq.question}>
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenIndex(open ? null : index)}
                className="flex w-full items-center justify-between gap-4 py-5 text-left"
              >
                <span className="font-display text-base font-semibold sm:text-lg">
                  {faq.question}
                </span>
                <span
                  aria-hidden="true"
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-sand text-lg transition-transform duration-200 ${
                    open ? "rotate-45 border-accent-strong text-accent-strong" : ""
                  }`}
                >
                  +
                </span>
              </button>
            </h3>
            {open && (
              <div id={panelId} role="region" aria-labelledby={buttonId} className="pb-6">
                <p className="max-w-2xl leading-relaxed text-ink/80">{faq.answer}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
