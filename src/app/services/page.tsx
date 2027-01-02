import type { Metadata } from "next";
import Link from "next/link";
import { services, site, whatsappUrl } from "@/lib/site";
import { BreadcrumbJsonLd } from "@/components/JsonLd";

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
      <BreadcrumbJsonLd path="/services" label="Services" />
      <section className="bg-ink text-paper">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-2 lg:px-8">
          <div>
            <h1 className="font-display text-4xl font-bold text-balance sm:text-5xl">
              Web development &amp; IT, in four quadrants
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-mist">
              Start with the quadrant that matches your problem. Most clients
              begin with one and add others over time — nothing is bundled unless
              you want it to be.
            </p>
          </div>
          <ul aria-label="The four service quadrants" className="grid grid-cols-2 gap-3">
            {services.map((service, index) => (
              <li key={service.id} className="min-w-0">
                <a
                  href={`#${service.id}`}
                  className={`flex aspect-square w-full min-w-0 flex-col justify-between overflow-hidden rounded-sm p-5 transition-transform duration-200 hover:-translate-y-1 sm:p-6 ${
                    [
                      "bg-paper text-ink",
                      "bg-accent-strong text-paper",
                      "bg-coal text-paper",
                      "bg-sand text-ink",
                    ][index]
                  }`}
                >
                  <span className="font-display text-[10px] font-semibold tracking-[0.14em] uppercase sm:text-xs sm:tracking-widest">
                    {service.quadrant}
                  </span>
                  <span className="font-display text-lg leading-tight font-bold [overflow-wrap:anywhere] sm:text-2xl">
                    {service.title}
                  </span>
                </a>
              </li>
            ))}
          </ul>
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

      <section aria-labelledby="services-cta-heading" className="bg-cream">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <h2
            id="services-cta-heading"
            className="max-w-2xl font-display text-3xl font-bold text-balance sm:text-4xl"
          >
            Not sure which quadrant you need?
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-ink/80">
            Most problems span more than one — a slow website might be hosting,
            security, or both. Tell us the symptom; we’ll work out the quadrant
            and give you a written scope before any work starts.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={whatsappUrl ?? "/contact"}
              {...(whatsappUrl
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="rounded-sm border-2 border-accent-strong bg-accent-strong px-6 py-3.5 font-display font-bold text-white transition-colors duration-300 hover:bg-transparent"
            >
              Start a conversation
            </Link>
            <Link
              href="/contact"
              className="rounded-sm border-2 border-ink px-6 py-3.5 font-display font-bold text-ink transition-colors hover:bg-ink hover:text-paper"
            >
              Send the detail form
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
