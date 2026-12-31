import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { processSteps, services, site } from "@/lib/site";
import { LogoMark } from "@/components/Logo";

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
      <section className="bg-ink text-paper">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <p className="font-display text-sm font-semibold tracking-widest text-accent uppercase">
            About {site.name}
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold text-balance sm:text-5xl">
            Why “Quadra”?
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-mist">
            Because solid IT rests on four things done well: supporting people
            day to day, running reliable infrastructure, keeping it secure, and
            building the tools that move the business forward. We cover all
            four, so you deal with one partner instead of four finger-pointing
            vendors.
          </p>
        </div>
      </section>

      <section aria-label="Working together" className="bg-paper">
        <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 lg:px-8">
          <figure>
            <Image
              src="/images/about-team-table.jpg"
              alt="Overhead view of a team working around a wooden table with laptops, notebooks and phones"
              width={1600}
              height={1067}
              priority
              sizes="(max-width: 768px) 100vw, 1152px"
              className="aspect-[21/9] w-full rounded-sm object-cover"
            />
            <figcaption className="mt-2 text-right text-xs text-smoke">
              Stock photo by Marvin Meyer via Unsplash
            </figcaption>
          </figure>
        </div>
      </section>

      <section aria-labelledby="principles-heading" className="bg-paper">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
            <div>
              <LogoMark className="h-16 w-auto" alt={`${site.name} logo`} />
              <h2
                id="principles-heading"
                className="mt-6 font-display text-3xl font-bold text-balance"
              >
                How we work, in four principles
              </h2>
              <p className="mt-4 leading-relaxed text-ink/80">
                {site.name} is an independent IT services company based in{" "}
                {site.location}. These principles are how every engagement —
                a one-off project or ongoing managed cover — is run.
              </p>
              <nav aria-label="Service quadrants" className="mt-8">
                <h3 className="font-display text-sm font-bold tracking-wide uppercase">
                  Explore the four quadrants
                </h3>
                <ul className="mt-3 space-y-2">
                  {services.map((service) => (
                    <li key={service.id}>
                      <Link
                        href={`/services#${service.id}`}
                        className="font-medium text-accent-strong underline decoration-2 underline-offset-4 hover:text-ink"
                      >
                        {service.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <figure className="mt-10">
                <Image
                  src="/images/about-office.jpg"
                  alt="Colleagues talking together in a bright modern office, one holding a laptop"
                  width={1600}
                  height={1200}
                  sizes="(max-width: 1024px) 100vw, 384px"
                  className="aspect-[4/3] w-full rounded-sm object-cover"
                />
                <figcaption className="mt-2 text-xs text-smoke">
                  Stock photo by Mimi Thian via Unsplash
                </figcaption>
              </figure>
            </div>
            <ul className="grid gap-8 sm:grid-cols-2">
              {principles.map((principle) => (
                <li key={principle.title} className="border-t-4 border-ink pt-5">
                  <h3 className="font-display text-lg font-bold">{principle.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink/80">{principle.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="about-process-heading" className="bg-cream">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <h2
            id="about-process-heading"
            className="max-w-2xl font-display text-3xl font-bold"
          >
            The same four steps, every time
          </h2>
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step) => (
              <li key={step.title} className="border-t-4 border-ink pt-5">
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
