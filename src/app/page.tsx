import Link from "next/link";
import {
  capabilities,
  engagementModels,
  faqs,
  processSteps,
  services,
  site,
  whatsappUrl,
} from "@/lib/site";
import { QuadrantExplorer } from "@/components/QuadrantExplorer";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";

const heroSquareStyles = [
  "bg-paper text-ink",
  "bg-accent-strong text-paper",
  "bg-coal text-paper",
  "bg-paper/15 text-paper ring-1 ring-paper/30",
];

export default function HomePage() {
  return (
    <>
      {/* Structured data mirroring the visible FAQ below (keep in sync via site.ts). */}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
          })),
        }}
      />
      {/* Hero */}
      <section className="bg-ink text-paper">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-2 lg:px-8">
          <div className="rise">
            <p className="font-display text-sm font-semibold tracking-widest text-accent uppercase">
              IT services, done plainly
            </p>
            <h1 className="mt-4 font-display text-4xl leading-[1.05] font-bold text-balance sm:text-6xl">
              Four quadrants.
              <br />
              One technology partner.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-mist">
              {site.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="rounded-sm border-2 border-accent-strong bg-accent-strong px-6 py-3.5 font-display font-bold text-white transition-colors duration-300 hover:bg-transparent"
              >
                Talk to {site.name}
              </Link>
              <Link
                href="/services"
                className="rounded-sm border border-paper/40 px-6 py-3.5 font-display font-bold text-paper transition-colors hover:border-paper hover:bg-paper hover:text-ink"
              >
                Explore the four quadrants
              </Link>
            </div>
            <p className="mt-8 text-sm text-mist">
              {site.location} · {site.hours} ·{" "}
              <a
                href={`mailto:${site.email}`}
                className="font-medium text-paper underline decoration-accent decoration-2 underline-offset-4 hover:text-accent"
              >
                {site.email}
              </a>
            </p>
          </div>

          <ul
            className="rise-late grid grid-cols-2 gap-3"
            aria-label="Our four service areas"
          >
            {services.map((service, index) => (
              <li key={service.id} className="min-w-0">
                <Link
                  href={`/services#${service.id}`}
                  className={`flex h-full aspect-square w-full min-w-0 flex-col justify-between overflow-hidden rounded-sm p-5 transition-transform duration-200 hover:-translate-y-1 sm:p-6 ${heroSquareStyles[index]}`}
                >
                  <span className="font-display text-[10px] font-semibold tracking-[0.14em] uppercase sm:text-xs sm:tracking-widest">
                    {service.quadrant}
                  </span>
                  <span className="font-display text-lg leading-tight font-bold [overflow-wrap:anywhere] sm:text-2xl">
                    {service.title}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Quadrant explorer */}
      <section aria-labelledby="quadrants-heading" className="bg-paper">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="max-w-2xl">
            <h2
              id="quadrants-heading"
              className="font-display text-3xl font-bold text-balance sm:text-4xl"
            >
              Pick a quadrant. See what we actually do.
            </h2>
            <p className="mt-4 leading-relaxed text-ink/80">
              Most businesses do not need every service at once. Choose the area
              that sounds like your problem today — the detail panel shows what
              is included, in plain words.
            </p>
          </div>
          <div className="mt-10">
            <QuadrantExplorer />
          </div>
        </div>
      </section>

      {/* Process */}
      <section aria-labelledby="process-heading" className="bg-cream">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="max-w-2xl">
            <h2 id="process-heading" className="font-display text-3xl font-bold sm:text-4xl">
              How an engagement runs
            </h2>
            <p className="mt-4 leading-relaxed text-ink/80">
              The same four steps whether we are fixing email or building your
              next web app — so you always know what happens next, and what it
              costs before it happens.
            </p>
          </div>
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, index) => (
              <li key={step.title} className="border-t-4 border-ink pt-5">
                <span
                  aria-hidden="true"
                  className={`mb-4 block h-4 w-4 ${index === 1 ? "bg-accent-strong" : "bg-ink"}`}
                />
                <h3 className="font-display text-xl font-bold">{step.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink/80">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Capabilities */}
      <section aria-labelledby="capabilities-heading" className="bg-ink text-paper">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
            <div>
              <h2
                id="capabilities-heading"
                className="font-display text-3xl font-bold text-balance sm:text-4xl"
              >
                Tools we work with every week
              </h2>
              <p className="mt-4 leading-relaxed text-mist">
                No loyalty to one vendor and no lock-in to us. We use proven,
                mainstream platforms your next provider can also support.
              </p>
            </div>
            <ul className="flex flex-wrap content-start gap-2.5" aria-label="Capabilities">
              {capabilities.map((capability) => (
                <li
                  key={capability}
                  className="rounded-full border border-paper/30 px-4 py-2 text-sm font-medium"
                >
                  {capability}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Engagement models */}
      <section aria-labelledby="engagements-heading" className="bg-paper">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="max-w-2xl">
            <h2
              id="engagements-heading"
              className="font-display text-3xl font-bold text-balance sm:text-4xl"
            >
              Three ways to work with us
            </h2>
            <p className="mt-4 leading-relaxed text-ink/80">
              Start with one project, hand us the everyday IT, or keep a partner
              on call as you grow. You can move between them as needs change.
            </p>
          </div>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {engagementModels.map((model, index) => (
              <article
                key={model.title}
                className={`rounded-sm border p-6 sm:p-8 ${
                  index === 1
                    ? "border-ink bg-ink text-paper"
                    : "border-sand bg-cream/60"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`mb-5 block h-4 w-4 ${index === 1 ? "bg-accent-strong" : "bg-ink"}`}
                />
                <h3 className="font-display text-xl font-bold">{model.title}</h3>
                <p
                  className={`mt-3 leading-relaxed ${
                    index === 1 ? "text-mist" : "text-ink/80"
                  }`}
                >
                  {model.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-heading" className="bg-cream">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1fr_2fr] lg:px-8">
          <div>
            <h2 id="faq-heading" className="font-display text-3xl font-bold sm:text-4xl">
              Straight answers
            </h2>
            <p className="mt-4 leading-relaxed text-ink/80">
              The questions we hear first. Anything else — ask us directly; a
              short, honest answer beats a sales pitch.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-block font-semibold text-accent-strong underline decoration-2 underline-offset-4 hover:text-ink"
            >
              Ask something else
            </Link>
          </div>
          <Faq />
        </div>
      </section>

      {/* CTA */}
      <section aria-labelledby="cta-heading" className="bg-ink text-paper">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2
                id="cta-heading"
                className="font-display text-3xl font-bold text-balance sm:text-5xl"
              >
                Tell us what is slowing you down.
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-mist">
                Two or three sentences is enough to start. We will reply with
                honest next steps — including if we are not the right fit.
              </p>
            </div>
            <Link
              href={whatsappUrl ?? "/contact"}
              {...(whatsappUrl
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="shrink-0 rounded-sm border-2 border-accent-strong bg-accent-strong px-8 py-4 font-display text-lg font-bold text-white transition-colors duration-300 hover:bg-transparent"
            >
              Start the conversation
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
