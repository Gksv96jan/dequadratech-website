"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks, site, whatsappUrl } from "@/lib/site";
import { Logo } from "@/components/Logo";

/**
 * Mobile menu uses a native <details>/<summary> dropdown (remounted closed
 * on every route change via key={pathname}) so it works even if JavaScript
 * fails to hydrate — navigation must never depend on JS. Desktop nav and
 * the header row are plain markup, unaffected by the details state.
 */
export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-sand bg-paper/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" aria-label={`${site.name} — home`} className="shrink-0">
          <Logo />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => {
            const current = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={current ? "page" : undefined}
                className={`text-sm font-medium transition-colors hover:text-accent-strong ${
                  current ? "text-accent-strong underline underline-offset-4" : "text-ink"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href={whatsappUrl ?? "/contact"}
            {...(whatsappUrl
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
            className="rounded-sm bg-ink px-4 py-2 text-sm font-semibold text-paper transition-colors hover:bg-accent-strong"
          >
            Start a conversation
          </Link>
        </nav>

        {/* summary must be the first child of details for native behaviour */}
        <details key={pathname} className="group relative md:hidden">
          <summary
            aria-label="Menu"
            className="flex h-11 w-11 cursor-pointer touch-manipulation list-none items-center justify-center rounded-sm border border-sand [&::-webkit-details-marker]:hidden"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-6 w-6 group-open:hidden"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
            </svg>
            <svg
              viewBox="0 0 24 24"
              className="hidden h-6 w-6 group-open:block"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
            </svg>
          </summary>
          <nav
            aria-label="Mobile"
            className="absolute top-[calc(100%+10px)] right-0 w-60 rounded-sm border border-sand bg-paper p-2 shadow-[0_16px_40px_rgba(17,21,26,0.18)]"
          >
            <ul className="flex flex-col">
              {navLinks.map((link) => {
                const current = pathname === link.href;
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={current ? "page" : undefined}
                      className={`block rounded-sm px-3 py-3 text-base font-medium ${
                        current ? "text-accent-strong" : "text-ink"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="px-1 pt-3 pb-1">
              <Link
                href={whatsappUrl ?? "/contact"}
                {...(whatsappUrl
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="block touch-manipulation rounded-sm bg-accent-strong px-4 py-3 text-center font-display text-base font-bold text-white transition-colors hover:bg-ink"
              >
                {whatsappUrl ? "Start a conversation on WhatsApp" : "Start a conversation"}
              </Link>
            </div>
          </nav>
        </details>
      </div>
    </header>
  );
}
