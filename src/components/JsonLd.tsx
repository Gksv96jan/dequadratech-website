import { site } from "@/lib/site";

/**
 * Renders a JSON-LD structured-data script. The `<` escaping prevents a
 * value containing "</script>" from breaking out of the script tag.
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

/** Home → current-page breadcrumb trail for subpages (seo-schema skill). */
export function BreadcrumbJsonLd({ path, label }: { path: string; label: string }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
          { "@type": "ListItem", position: 2, name: label, item: `${site.url}${path}` },
        ],
      }}
    />
  );
}
