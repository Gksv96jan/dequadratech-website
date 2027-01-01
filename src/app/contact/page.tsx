import type { Metadata } from "next";
import { site } from "@/lib/site";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${site.name} about managed IT, cloud, cybersecurity or web development. Tell us what is slowing you down — two or three sentences is enough.`,
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: `Contact · ${site.name}`,
    description: `Tell ${site.name} what is slowing you down — managed IT, cloud, security or web development.`,
    url: "/contact",
  },
};

const nextSteps = [
  {
    title: "We read and reply",
    text: "Your message reaches us directly by email. We reply with questions where needed and honest next steps.",
  },
  {
    title: "A short discovery conversation",
    text: "A brief call or thread to understand what you run today and where it hurts. No obligation either way.",
  },
  {
    title: "A written scope and quote",
    text: "If we are a fit, you get the plan in writing — scope, timeline and cost — before anything starts.",
  },
] as const;

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;

  return (
    <>
      <section className="bg-ink text-paper">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <p className="font-display text-sm font-semibold tracking-widest text-accent uppercase">
            Contact
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold text-balance sm:text-5xl">
            Tell us what is slowing you down
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-mist">
            Is it the everyday IT pile-up, a cloud project, a security worry,
            or a website that needs building properly? Write it in your own
            words — that is genuinely enough to start.
          </p>
        </div>
      </section>

      <section aria-labelledby="contact-form-heading" className="bg-paper">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[3fr_2fr] lg:px-8">
          <div>
            <h2 id="contact-form-heading" className="font-display text-2xl font-bold">
              Send us a message
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-ink/80">
              Fill the form and press Send — your message goes straight to our
              inbox. Prefer your own email app? Use the buttons under the form,
              or write to{" "}
              <a
                href={`mailto:${site.email}`}
                className="font-semibold text-accent-strong underline decoration-2 underline-offset-4 hover:text-ink"
              >
                {site.email}
              </a>
              .
            </p>
            <div className="mt-8">
              <ContactForm defaultService={service} />
            </div>
          </div>

          <aside aria-labelledby="contact-details-heading" className="space-y-10">
            <div className="rounded-sm bg-cream p-6 sm:p-8">
              <h2 id="contact-details-heading" className="font-display text-xl font-bold">
                Prefer direct contact?
              </h2>
              <dl className="mt-5 space-y-4 text-[15px]">
                <div>
                  <dt className="font-semibold">Email</dt>
                  <dd className="mt-1">
                    <a
                      href={`mailto:${site.email}`}
                      className="text-accent-strong underline decoration-2 underline-offset-4 hover:text-ink"
                    >
                      {site.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold">Based</dt>
                  <dd className="mt-1 text-ink/80">{site.location}</dd>
                </div>
                <div>
                  <dt className="font-semibold">Hours</dt>
                  <dd className="mt-1 text-ink/80">{site.hours}</dd>
                </div>
              </dl>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold">What happens next</h2>
              <ol className="mt-5 space-y-6">
                {nextSteps.map((step, index) => (
                  <li key={step.title} className="flex gap-4">
                    <span
                      aria-hidden="true"
                      className={`mt-1 h-4 w-4 shrink-0 ${index === 1 ? "bg-accent-strong" : "bg-ink"}`}
                    />
                    <div>
                      <h3 className="font-display font-bold">{step.title}</h3>
                      <p className="mt-1 leading-relaxed text-ink/80">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
