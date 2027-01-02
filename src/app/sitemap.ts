import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

/**
 * Per-route last-modified dates. Update the relevant date when that page's
 * content changes — do not use `new Date()` here, or every rebuild would
 * falsely signal that every page changed.
 */
const lastModified = {
  home: new Date("2027-01-02"),
  services: new Date("2027-01-02"),
  about: new Date("2027-01-02"),
  contact: new Date("2027-01-02"),
};

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.url,
      lastModified: lastModified.home,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${site.url}/services`,
      lastModified: lastModified.services,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${site.url}/about`,
      lastModified: lastModified.about,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${site.url}/contact`,
      lastModified: lastModified.contact,
      changeFrequency: "yearly",
      priority: 0.8,
    },
  ];
}
