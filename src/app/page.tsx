import type { CSSProperties } from "react";
import Link from "next/link";
import {
  capabilityGroups,
  engagementModels,
  faqs,
  processSteps,
  proofStats,
  services,
  site,
  whatsappUrl,
} from "@/lib/site";
import { QuadrantExplorer } from "@/components/QuadrantExplorer";
import { Faq } from "@/components/Faq";
import { Tilt } from "@/components/Tilt";
import { Reveal } from "@/components/Reveal";
import { JsonLd } from "@/components/JsonLd";

const heroSquareStyles = [
  "bg-paper text-ink",
  "bg-accent-strong text-paper",
  "bg-coal text-paper",
  "bg-sand text-ink",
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
      {/* Hero — exploded assembly (design-taste-frontend): no eyebrow, title
          outside the assembly at the seam, context + one action beside it.
          The four parts join together on load; reduced-motion sees them joined. */}
      <section className="bg-ink text-paper">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-3 lg:gap-x-8 lg:px-8">
          <h1 className="order-1 font-display text-[clamp(2.3rem,6vw,4.6rem)] leading-[0.98] font-bold tracking-tight text-balance lg:order-2 lg:col-span-2 lg:self-center lg:text-right">
            Websites and IT,
            <br />
            in four quadrants.
          </h1>

          <Tilt className="relative order-2 mx-auto w-full lg:order-1 lg:col-span-3">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              <div className="absolute top-0 bottom-0 left-1/2 border-l border-dashed border-white/25" />
              <div className="absolute top-1/2 right-0 left-0 border-t border-dashed border-white/25" />
            </div>
            <ul
              className="relative grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4"
              aria-label="Our four service areas"
            >
              {services.map((service, index) => (
                <li key={service.id} className="min-w-0">
                  <Link
                    href={`/services#${service.id}`}
                    style={
                      {
                        "--qx": ["-30px", "-10px", "10px", "30px"][index],
                        "--qy": ["0px", "0px", "0px", "0px"][index],
                        animationDelay: `${index * 0.12}s`,
                      } as CSSProperties
                    }
                    className={`quad-assemble flex aspect-square w-full min-w-0 flex-col justify-between overflow-hidden rounded-sm p-5 transition-transform duration-200 hover:-translate-y-1 sm:p-6 ${heroSquareStyles[index]}`}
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
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 z-10 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-accent-strong font-display text-sm font-bold text-white ring-4 ring-ink"
            >
              DQ
            </span>
          </Tilt>

          <div className="order-3 lg:col-span-1 lg:col-start-3">
            <p className="max-w-md text-lg leading-relaxed text-mist">
              {site.description}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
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
            <p className="mt-7 text-sm text-mist">
              {site.location} · {site.hours} ·{" "}
              <a
                href={`mailto:${site.email}`}
                className="font-medium text-paper underline decoration-accent decoration-2 underline-offset-4 hover:text-accent"
              >
                {site.email}
              </a>
            </p>
          </div>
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
              Websites and apps, cloud, security, and day-to-day support — pick
              the area that sounds like your problem today; the detail panel
              shows what is included, in plain words.
            </p>
          </div>
          <Reveal className="mt-10">
            <QuadrantExplorer />
          </Reveal>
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
          <Reveal className="mt-10">
          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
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
          </Reveal>
        </div>
      </section>

      {/* Capabilities — grouped by quadrant, colour-coded panels instead of a pill list */}
      <section aria-labelledby="capabilities-heading" className="bg-ink text-paper">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2
              id="capabilities-heading"
              className="font-display text-3xl font-bold text-balance sm:text-4xl"
            >
              Tools we work with every week
            </h2>
            <p className="max-w-sm leading-relaxed text-mist">
              No loyalty to one vendor and no lock-in to us. We use proven,
              mainstream platforms your next provider can also support.
            </p>
          </div>
          <Reveal className="mt-10">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {capabilityGroups.map((group, index) => (
                <article
                  key={group.service}
                  className="rounded-sm border border-paper/15 bg-white/5 p-5 sm:p-6"
                >
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className={`h-4 w-4 shrink-0 ${
                        ["bg-paper", "bg-accent-strong", "bg-mist", "bg-sand"][index]
                      }`}
                    />
                    <h3 className="font-display text-base leading-tight font-bold text-paper">
                      {group.service}
                    </h3>
                  </div>
                  <ul className="mt-5 space-y-2.5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex gap-2.5 text-sm leading-relaxed text-mist"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-2 w-2 shrink-0 bg-accent"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Proof strip — real measured numbers about this site (see proofStats in site.ts) */}
      <section aria-labelledby="proof-heading" className="bg-paper">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2
              id="proof-heading"
              className="font-display text-3xl font-bold text-balance sm:text-4xl"
            >
              Proof, not promises
            </h2>
            <p className="max-w-sm leading-relaxed text-ink/80">
              Measured on dequadratech.com itself — the website is the demo.
              Last checked January 2027.
            </p>
          </div>
          <Reveal className="mt-10">
            <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
              {proofStats.map((stat, index) => (
                <div
                  key={stat.label}
                  className={`border-t-4 pt-5 ${
                    index % 2 === 1 ? "border-accent-strong" : "border-ink"
                  }`}
                >
                  <p className="font-display text-5xl font-bold sm:text-6xl">{stat.value}</p>
                  <p className="mt-2 font-display text-base font-bold">{stat.label}</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink/70">{stat.detail}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Illustrative journey chart — pattern only, never presented as results */}
      <section aria-labelledby="growth-heading" className="bg-cream">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <h2
                id="growth-heading"
                className="font-display text-3xl font-bold text-balance sm:text-4xl"
              >
                From firefighting to covered
              </h2>
              <p className="mt-4 leading-relaxed text-ink/80">
                Most engagements follow this shape: unknowns and recurring issues
                are highest at the start; coverage climbs as systems get
                documented, patched and backed up. Your own baseline is measured
                in the Discover step — in writing, before work starts.
              </p>
            </div>
            <span className="rounded-full border border-ink/20 px-3.5 py-1.5 font-display text-xs font-bold tracking-wide text-ink uppercase">
              Illustrative example
            </span>
          </div>
          <Reveal className="mt-10">
            <figure className="rounded-sm border border-sand bg-paper p-5 sm:p-8">
              <svg
                viewBox="0 0 640 300"
                role="img"
                aria-labelledby="growth-chart-title growth-chart-desc"
                className="w-full"
              >
                <title id="growth-chart-title">Illustrative engagement curve</title>
                <desc id="growth-chart-desc">
                  Two illustrative curves over twelve months: time lost to IT
                  issues falls, while systems covered and documented rises.
                </desc>
                {[60, 120, 180, 240].map((y) => (
                  <line key={y} x1="60" y1={y} x2="600" y2={y} stroke="#E3DCCB" strokeWidth="1" />
                ))}
                <line x1="60" y1="255" x2="600" y2="255" stroke="#11151A" strokeOpacity="0.35" strokeWidth="1.5" />
                <line x1="60" y1="30" x2="60" y2="255" stroke="#11151A" strokeOpacity="0.35" strokeWidth="1.5" />
                <path
                  d="M70,238 C190,224 270,158 370,108 C460,62 540,50 592,46"
                  fill="none"
                  stroke="#BB3723"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  className="growth-line"
                />
                <path
                  d="M70,52 C180,66 280,138 380,192 C470,228 545,240 592,242"
                  fill="none"
                  stroke="#525C66"
                  strokeWidth="2.5"
                  strokeDasharray="7 6"
                  strokeLinecap="round"
                />
                <circle cx="70" cy="238" r="5" fill="#BB3723" />
                <circle cx="592" cy="46" r="5" fill="#BB3723" />
                <circle cx="70" cy="52" r="4" fill="#525C66" />
                <circle cx="592" cy="242" r="4" fill="#525C66" />
                <text x="592" y="34" textAnchor="end" fontSize="14" fontWeight="700" fill="#BB3723">
                  Systems covered &amp; documented
                </text>
                <text x="592" y="216" textAnchor="end" fontSize="14" fill="#525C66">
                  Time lost to IT issues
                </text>
                {[
                  ["Start", 70],
                  ["Month 3", 195],
                  ["Month 6", 325],
                  ["Month 9", 455],
                  ["Month 12", 588],
                ].map(([label, x]) => (
                  <text
                    key={label}
                    x={x}
                    y="280"
                    textAnchor="middle"
                    fontSize="12"
                    fill="#525C66"
                  >
                    {label}
                  </text>
                ))}
              </svg>
              <figcaption className="mt-4 text-sm leading-relaxed text-ink/70">
                Illustrative pattern only — not client results, forecasts, or
                guarantees. Your baseline and targets are agreed in writing
                before work starts.
              </figcaption>
            </figure>
          </Reveal>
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
          <Reveal className="mt-10">
          <div className="grid gap-8 md:grid-cols-2">
            {engagementModels.map((model, index) => (
              <article
                key={model.title}
                className={`rounded-sm border p-6 sm:p-8 ${
                  index === 1
                    ? "border-ink bg-ink text-paper"
                    : "border-sand bg-cream/60"
                } ${index === 0 ? "md:col-span-2" : ""}`}
              >
                <span
                  aria-hidden="true"
                  className={`mb-5 block h-4 w-4 ${index === 1 ? "bg-accent-strong" : "bg-ink"}`}
                />
                <h3 className="font-display text-xl font-bold">{model.title}</h3>
                <p
                  className={`mt-3 leading-relaxed ${
                    index === 1 ? "text-mist" : "text-ink/80"
                  } ${index === 0 ? "max-w-3xl text-lg" : ""}`}
                >
                  {model.text}
                </p>
              </article>
            ))}
          </div>
          </Reveal>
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
          <Reveal>
            <Faq />
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section aria-labelledby="cta-heading" className="bg-ink text-paper">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <Reveal className="flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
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
          </Reveal>
        </div>
      </section>
    </>
  );
}
