import type { MetadataRoute } from "next";
import { getBaseUrl } from "@/lib/seo/metadata";
import { SUPPORTED_LOCALES } from "@/lib/i18n";

const staticPaths = ["", "features", "pricing", "about", "contact", "blog", "cases"];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getBaseUrl();
  const lastModified = new Date().toISOString().split("T")[0];

  const entries: MetadataRoute.Sitemap = [];

  for (const lang of SUPPORTED_LOCALES) {
    for (const path of staticPaths) {
      const urlPath = path ? `/${lang}/${path}` : `/${lang}`;
      entries.push({
        url: `${baseUrl}${urlPath}`,
        lastModified,
        changeFrequency: "weekly" as const,
        priority: path === "" ? 1 : 0.8,
      });
    }
  }

  return entries;
}
