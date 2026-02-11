/**
 * Metadata builder: title template, description, OG image, canonical, robots/noindex.
 */

import type { Metadata } from "next";

export interface MetadataInput {
  title?: string | null;
  titleTemplate?: string | null;
  description?: string | null;
  ogImage?: string | null;
  canonical?: string | null;
  noindex?: boolean;
  robots?: Metadata["robots"];
}

const defaultTitle = "Agency Template";
const defaultDescription = "Production-ready B2B SaaS website template";
const defaultTitleTemplate = "%s | Agency Template";

/** Build base URL for canonical/OG (no trailing slash). */
export function getBaseUrl(): string {
  if (typeof process.env.NEXT_PUBLIC_BASE_URL === "string" && process.env.NEXT_PUBLIC_BASE_URL) {
    return process.env.NEXT_PUBLIC_BASE_URL.replace(/\/$/, "");
  }
  if (typeof process.env.VERCEL_URL === "string") {
    return `https://${process.env.VERCEL_URL}`;
  }
  return "https://example.com";
}

/** Build metadata for a page. */
export function buildMetadata(input: MetadataInput): Metadata {
  const baseUrl = getBaseUrl();
  const title = input.title?.trim() || defaultTitle;
  const titleTemplate = input.titleTemplate?.trim() || defaultTitleTemplate;
  const fullTitle = titleTemplate.includes("%s") ? titleTemplate.replace("%s", title) : title;
  const description = input.description?.trim() || defaultDescription;
  const ogImage = input.ogImage?.trim() ? (input.ogImage.startsWith("http") ? input.ogImage : `${baseUrl}${input.ogImage.startsWith("/") ? "" : "/"}${input.ogImage}`) : null;
  const canonical = input.canonical?.trim() ? (input.canonical.startsWith("http") ? input.canonical : `${baseUrl}${input.canonical.startsWith("/") ? "" : "/"}${input.canonical}`) : null;

  return {
    title: fullTitle,
    description,
    openGraph: {
      title: fullTitle,
      description,
      ...(ogImage && { images: [{ url: ogImage }] }),
    },
    ...(canonical && { alternates: { canonical } }),
    robots: input.noindex
      ? { index: false, follow: false }
      : input.robots ?? { index: true, follow: true },
  };
}
