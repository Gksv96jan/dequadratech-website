import Link from "next/link";
import { navLinks, services, site } from "@/lib/site";
import { Logo } from "@/components/Logo";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Logo dark />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-mist">
              {site.tagline} Managed IT, cloud, security and web development for
              growing businesses.
            </p>
            <p className="mt-4 text-sm text-mist">
              <a
                href={`mailto:${site.email}`}
                className="font-medium text-paper underline decoration-accent decoration-2 underline-offset-4 hover:text-accent"
              >
                {site.email}
              </a>
            </p>
            {(site.socials.twitter || site.socials.linkedin) && (
              <nav aria-label="Social media" className="mt-5">
                <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
                  {site.socials.twitter && (
                    <li>
                      <a
                        href={site.socials.twitter}
                        target="_blank"
                        rel="noreferrer"
                        className="text-mist transition-colors hover:text-paper"
                      >
                        Twitter / X
                      </a>
                    </li>
                  )}
                  {site.socials.linkedin && (
                    <li>
                      <a
                        href={site.socials.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="text-mist transition-colors hover:text-paper"
                      >
                        LinkedIn
                      </a>
                    </li>
                  )}
                </ul>
              </nav>
            )}
          </div>

          <nav aria-label="Footer">
            <h2 className="font-display text-sm font-semibold tracking-wide text-paper">
              Explore
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-mist transition-colors hover:text-paper">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services">
            <h2 className="font-display text-sm font-semibold tracking-wide text-paper">
              Services
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {services.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.id}`}
                    className="text-mist transition-colors hover:text-paper"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-coal pt-6 text-sm text-mist sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.legalName}. {site.location} · {site.hours}
          </p>
          <p>Your accounts and data stay yours — always.</p>
        </div>
      </div>
    </footer>
  );
}
