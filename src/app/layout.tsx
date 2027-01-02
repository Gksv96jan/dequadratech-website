import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import type { ReactNode } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { services, site } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Web Development & IT Services Company`,
    template: `%s · ${site.name}`,
  },
  description: site.metaDescription,
  applicationName: site.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: site.url,
    siteName: site.name,
    title: `${site.name} — ${site.tagline}`,
    description: site.metaDescription,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${site.name} — ${site.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.tagline}`,
    description: site.metaDescription,
    images: ["/opengraph-image"],
    ...(site.socials.twitter ? { site: site.socials.twitter } : {}),
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-paper font-sans text-ink antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60] focus:rounded-sm focus:bg-ink focus:px-4 focus:py-2 focus:font-semibold focus:text-paper"
        >
          Skip to main content
        </a>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebSite",
                "@id": `${site.url}/#website`,
                name: site.name,
                url: site.url,
                inLanguage: "en-IN",
                publisher: { "@id": `${site.url}/#business` },
              },
              {
                "@type": "ProfessionalService",
                "@id": `${site.url}/#business`,
                name: site.name,
                url: site.url,
                email: site.email,
                description: site.metaDescription,
                logo: `${site.url}/logo.png`,
                contactPoint: {
                  "@type": "ContactPoint",
                  email: site.email,
                  contactType: "customer support",
                  areaServed: "Worldwide",
                },
                ...(site.socials.linkedin
                  ? { sameAs: [site.socials.linkedin] }
                  : {}),
                hasOfferCatalog: {
                  "@type": "OfferCatalog",
                  name: "DeQuadraTech services",
                  itemListElement: services.map((service) => ({
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: service.title,
                      url: `${site.url}/services#${service.id}`,
                    },
                  })),
                },
                areaServed: "Worldwide",
                address: {
                  "@type": "PostalAddress",
                  addressCountry: "IN",
                },
              },
            ],
          }}
        />
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
