/**
 * Prismic client and helpers. Repository name from env.
 */

import { createClient } from "@prismicio/client";

const repositoryName =
  process.env.NEXT_PUBLIC_PRISMIC_REPOSITORY ?? process.env.PRISMIC_REPOSITORY ?? "";

export { repositoryName };

export function hasPrismic(): boolean {
  return Boolean(repositoryName);
}

/** Create Prismic client for server-side queries. Throws if repo not set. */
export function getPrismicClient() {
  if (!repositoryName) {
    throw new Error(
      "Missing Prismic repository: set NEXT_PUBLIC_PRISMIC_REPOSITORY or PRISMIC_REPOSITORY"
    );
  }
  return createClient(repositoryName, {
    fetchOptions:
      process.env.NODE_ENV === "production"
        ? { next: { tags: ["prismic"] } }
        : undefined,
  });
}

/** Create client for preview/draft (with token). Used in preview route. */
export function getPrismicClientForPreview(previewToken: string) {
  if (!repositoryName) {
    throw new Error(
      "Missing Prismic repository: set NEXT_PUBLIC_PRISMIC_REPOSITORY or PRISMIC_REPOSITORY"
    );
  }
  return createClient(repositoryName, {
    ref: previewToken,
    fetchOptions: { next: { revalidate: 0 } },
  });
}
