import type { Metadata } from "next";
import Link from "next/link";
import { services, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description: `The four service quadrants at ${site.name}: managed IT and support, cloud and infrastructure, cybersecurity, and web, app and data development.`,
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: `Services · ${site.name}`,
    description: `Managed IT, cloud, cybersecurity and web development — the four quadrants at ${site.name}.`,
    url: "/services",
  },
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-ink text-paper">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <p className="font-display text-sm font-semibold tracking-widest text-accent uppercase">
            Services
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold text-balance sm:text-5xl">
            Four quadrants, one accountable partner
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-mist">
            Start with the quadrant that matches your problem. Most clients
            begin with one and add others over time — nothing is bundled unless
            you want it to be.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="space-y-14">
          {services.map((service, index) => (
            <article
              key={service.id}
              id={service.id}
              className="scroll-mt-24 border-t-4 border-ink pt-8"
              aria-labelledby={`${service.id}-heading`}
            >
              <div className="grid gap-8 lg:grid-cols-[2fr_3fr]">
                <div>
                  <p className="flex items-center gap-2.5 font-display text-sm font-semibold tracking-widest text-accent-strong uppercase">
                    <span
                      aria-hidden="true"
                      className={`inline-block h-3.5 w-3.5 ${index % 3 === 1 ? "bg-accent-strong" : "bg-ink"}`}
                    />
                    {service.quadrant} quadrant
                  </p>
                  <h2
                    id={`${service.id}-heading`}
                    className="mt-3 font-display text-3xl font-bold"
                  >
                    {service.title}
                  </h2>
                  <p className="mt-3 text-lg leading-relaxed text-ink/80">
                    {service.short}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2" aria-label="Related tools">
                    {service.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-sand bg-cream px-3 py-1 text-sm font-medium"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="leading-relaxed text-ink/85">{service.description}</p>
                  <h3 className="mt-6 font-display text-base font-bold">
                    What is included
                  </h3>
                  <ul className="mt-3 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex gap-3 text-[15px] leading-relaxed">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-2.5 w-2.5 shrink-0 bg-accent-strong"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/contact?service=${service.id}`}
                    className="mt-7 inline-block rounded-sm bg-ink px-5 py-3 font-display font-bold text-paper transition-colors hover:bg-accent-strong"
                  >
                    Enquire about {service.title.toLowerCase()}
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
