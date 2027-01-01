import { faqs } from "@/lib/site";

/**
 * FAQ accordion built on native <details>/<summary>: zero JavaScript,
 * keyboard- and screen-reader-friendly by default, works even if the
 * page's JS fails to hydrate. First item starts open.
 */
export function Faq() {
  return (
    <div className="divide-y divide-sand border-y border-sand">
      {faqs.map((faq, index) => (
        <details key={faq.question} className="group" open={index === 0}>
          <summary className="flex cursor-pointer touch-manipulation list-none items-center justify-between gap-4 py-5 [&::-webkit-details-marker]:hidden">
            <span className="font-display text-base font-semibold sm:text-lg">
              {faq.question}
            </span>
            <span
              aria-hidden="true"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-sand text-lg transition-transform duration-200 group-open:rotate-45 group-open:border-accent-strong group-open:text-accent-strong"
            >
              +
            </span>
          </summary>
          <div className="pb-6">
            <p className="max-w-2xl leading-relaxed text-ink/80">{faq.answer}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
