/**
 * Prismic queries: settings, page by UID, blog list/post, case list/case.
 */

import type { Locale } from "@/lib/i18n";
import { getPrismicClient, hasPrismic } from "./prismic";

const prismicLang = (locale: Locale): string => locale;

/** Fetch settings (single). Returns null if Prismic not configured or not found. */
export async function getSettings() {
  if (!hasPrismic()) return null;
  const client = getPrismicClient();
  return client.getSingle("settings").catch(() => null);
}

/** Fetch page by UID for locale. Returns null if not configured or not found. */
export async function getPageByUID(uid: string, locale: Locale) {
  if (!hasPrismic()) return null;
  const client = getPrismicClient();
  return client
    .getByUID("page", uid, { lang: prismicLang(locale) })
    .catch(() => null);
}

/** Fetch all blog posts for locale. Returns empty result if not configured. */
export async function getBlogPosts(locale: Locale, limit = 50) {
  if (!hasPrismic()) return { results: [], total_pages: 0, page: 1 };
  const client = getPrismicClient();
  return client.getByType("blog_post", {
    lang: prismicLang(locale),
    pageSize: limit,
    orderings: [{ field: "my.blog_post.publish_date", direction: "desc" }],
  });
}

/** Fetch blog post by UID for locale. */
export async function getBlogPostByUID(uid: string, locale: Locale) {
  if (!hasPrismic()) return null;
  const client = getPrismicClient();
  return client
    .getByUID("blog_post", uid, { lang: prismicLang(locale) })
    .catch(() => null);
}

/** Fetch all case studies for locale. */
export async function getCaseStudies(locale: Locale, limit = 50) {
  if (!hasPrismic()) return { results: [], total_pages: 0, page: 1 };
  const client = getPrismicClient();
  return client.getByType("case_study", {
    lang: prismicLang(locale),
    pageSize: limit,
  });
}

/** Fetch case study by UID for locale. */
export async function getCaseStudyByUID(uid: string, locale: Locale) {
  if (!hasPrismic()) return null;
  const client = getPrismicClient();
  return client
    .getByUID("case_study", uid, { lang: prismicLang(locale) })
    .catch(() => null);
}
