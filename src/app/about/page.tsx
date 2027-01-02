import type { Metadata } from "next";
import Link from "next/link";
import { processSteps, services, site } from "@/lib/site";
import { SeamCompare } from "@/components/SeamCompare";
import { BreadcrumbJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "About",
  description: `Why ${site.name} is built around four quadrants — and how we work: written scope, plain pricing, and no overselling.`,
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: `About · ${site.name}`,
    description: `Why ${site.name} is built around four quadrants — written scope, plain pricing, and no overselling.`,
    url: "/about",
  },
};

const principles = [
  {
    title: "Written scope, agreed costs",
    text: "Before work starts you get a short written plan: what we will do, what we will not do, what it costs, and how long it takes. No surprise invoices.",
  },
  {
    title: "Your accounts stay yours",
    text: "Domains, cloud accounts, email and data are always in your name. If you ever move on, everything moves with you — including documentation.",
  },
  {
    title: "Mainstream tools, no lock-in",
    text: "We build on proven platforms (Next.js, Microsoft 365, the major clouds) that any competent provider can support after us.",
  },
  {
    title: "Honest fit, first",
    text: "If a large or highly specialised need is beyond us, we say so early and point you to the right help. A good referral beats a bad engagement.",
  },
] as const;

export default function AboutPage() {
  return (
    <>
      <BreadcrumbJsonLd path="/about" label="About" />
      {/* Afterimage opening (design-taste-frontend): title at the seam,
          context + action on solid ink, before/after demo below. */}
      <section className="bg-ink text-paper">
        <div className="mx-auto max-w-6xl px-4 pt-14 pb-16 sm:px-6 sm:pt-20 lg:px-8">
          <div className="grid items-end gap-10 lg:grid-cols-[2fr_3fr]">
            <div>
              <p className="font-display text-sm font-semibold tracking-widest text-accent uppercase">
                About {site.name}
              </p>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-mist">
                DeQuadraTech is an independent web development and IT services
                company. Solid IT rests on four things done well: supporting
                people day to day, running reliable infrastructure, keeping it
                secure, and building the tools that move the business forward.
                We cover all four — so you deal with one partner, not four
                finger-pointing vendors.
              </p>
              <Link
                href="/contact"
                className="mt-7 inline-block rounded-sm bg-accent-strong px-6 py-3.5 font-display font-bold text-white transition-colors hover:bg-ink"
              >
                Talk to {site.name}
              </Link>
            </div>
            <h1 className="font-display text-6xl leading-[0.95] font-bold tracking-tight text-balance sm:text-8xl">
              Why “Quadra”?
            </h1>
          </div>

          <div className="mt-14">
            <SeamCompare />
          </div>
        </div>
      </section>

      {/* Principles as editorial rows — no card grid, no stock imagery. */}
      <section id="principles" aria-labelledby="principles-heading" className="scroll-mt-24 bg-paper">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="principles-heading" className="max-w-xl font-display text-3xl font-bold text-balance sm:text-5xl">
              How we work, in four principles
            </h2>
            <p className="max-w-sm leading-relaxed text-ink/80">
              {site.name} is an independent IT services company based in{" "}
              {site.location}. These same principles run every engagement —
              a one-off project or ongoing managed cover.
            </p>
          </div>

          <ul className="mt-12 border-b border-sand">
            {principles.map((principle, index) => (
              <li
                key={principle.title}
                className="grid gap-2 border-t border-sand py-7 sm:py-8 md:grid-cols-[72px_1fr_2fr] md:items-baseline md:gap-8"
              >
                <span
                  aria-hidden="true"
                  className={`hidden h-5 w-5 md:block ${index % 2 === 1 ? "bg-accent-strong" : "bg-ink"}`}
                />
                <h3 className="font-display text-xl font-bold sm:text-2xl">
                  {principle.title}
                </h3>
                <p className="max-w-2xl leading-relaxed text-ink/80">{principle.text}</p>
              </li>
            ))}
          </ul>

          <p className="mt-8 text-[15px] leading-relaxed text-ink/80">
            <span className="font-semibold text-ink">See each quadrant in detail:</span>{" "}
            {services.map((service, index) => (
              <span key={service.id}>
                {index > 0 && <span aria-hidden="true"> · </span>}
                <Link
                  href={`/services#${service.id}`}
                  className="font-medium text-accent-strong underline decoration-2 underline-offset-4 hover:text-ink"
                >
                  {service.title}
                </Link>
              </span>
            ))}
          </p>
        </div>
      </section>

      {/* Process as a timeline segments row (different treatment from Home). */}
      <section aria-labelledby="about-process-heading" className="bg-cream">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <h2
            id="about-process-heading"
            className="max-w-2xl font-display text-3xl font-bold sm:text-4xl"
          >
            The same four steps, every time
          </h2>
          <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, index) => (
              <li key={step.title} className="relative border-t-2 border-ink pt-7">
                <span
                  aria-hidden="true"
                  className={`absolute -top-[9px] left-0 h-4 w-4 ${index === 1 ? "bg-accent-strong" : "bg-ink"}`}
                />
                <h3 className="font-display text-xl font-bold">{step.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink/80">{step.text}</p>
              </li>
            ))}
          </ol>
          <Link
            href="/contact"
            className="mt-12 inline-block rounded-sm bg-accent-strong px-6 py-3.5 font-display font-bold text-white transition-colors hover:bg-ink"
          >
            Talk to {site.name}
          </Link>
        </div>
      </section>
    </>
  );
}
