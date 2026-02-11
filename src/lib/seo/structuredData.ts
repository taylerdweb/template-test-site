/**
 * Structured data helpers: Organization, WebSite; Article (blog); Breadcrumb.
 */

import { getBaseUrl } from "./metadata";

export interface OrganizationInput {
  name: string;
  url: string;
  logo?: string;
}

export function buildOrganizationJsonLd(input: OrganizationInput): string {
  const baseUrl = getBaseUrl();
  const obj = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: input.name,
    url: input.url.startsWith("http") ? input.url : `${baseUrl}${input.url.startsWith("/") ? input.url : `/${input.url}`}`,
    ...(input.logo && { logo: input.logo.startsWith("http") ? input.logo : `${baseUrl}${input.logo.startsWith("/") ? input.logo : `/${input.logo}`}` }),
  };
  return JSON.stringify(obj);
}

export interface WebSiteInput {
  name: string;
  url: string;
}

export function buildWebSiteJsonLd(input: WebSiteInput): string {
  const baseUrl = getBaseUrl();
  const url = input.url.startsWith("http") ? input.url : `${baseUrl}${input.url.startsWith("/") ? input.url : `/${input.url}`}`;
  const obj = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: input.name,
    url,
  };
  return JSON.stringify(obj);
}

export interface ArticleInput {
  title: string;
  description?: string;
  image?: string;
  datePublished?: string;
  dateModified?: string;
  author?: string;
  url: string;
}

export function buildArticleJsonLd(input: ArticleInput): string {
  const baseUrl = getBaseUrl();
  const url = input.url.startsWith("http") ? input.url : `${baseUrl}${input.url.startsWith("/") ? input.url : `/${input.url}`}`;
  const obj = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: input.title,
    ...(input.description && { description: input.description }),
    ...(input.image && { image: input.image.startsWith("http") ? input.image : `${baseUrl}${input.image.startsWith("/") ? input.image : `/${input.image}`}` }),
    ...(input.datePublished && { datePublished: input.datePublished }),
    ...(input.dateModified && { dateModified: input.dateModified }),
    ...(input.author && { author: { "@type": "Person", name: input.author } }),
    url,
  };
  return JSON.stringify(obj);
}

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]): string {
  const baseUrl = getBaseUrl();
  const list = items.map((item, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: item.name,
    item: item.url.startsWith("http") ? item.url : `${baseUrl}${item.url.startsWith("/") ? item.url : `/${item.url}`}`,
  }));
  const obj = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: list,
  };
  return JSON.stringify(obj);
}
