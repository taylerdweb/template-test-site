/**
 * Minimal Prismic type scaffolding (no Slice Machine). Align with content-model.
 */

import type { PrismicDocument } from "@prismicio/client";

/** Slice type IDs that map to our section configs. */
export const PRISMIC_SLICE_IDS = [
  "hero",
  "logo_cloud",
  "features_grid",
  "feature_highlight",
  "stats",
  "testimonials",
  "pricing_cards",
  "faq_section",
  "cta_section",
  "steps",
  "integrations_grid",
  "security_section",
  "contact_section",
] as const;

export type PrismicSliceId = (typeof PRISMIC_SLICE_IDS)[number];

/** Settings: nav, footer, SEO defaults, redirects. */
export interface SettingsDocument extends PrismicDocument {
  data: {
    site_title?: string;
    site_description?: string;
    og_image?: { url?: string };
    nav_links?: Array<{ label?: string; link?: { url?: string } }>;
    footer_links?: Array<{ label?: string; link?: { url?: string } }>;
    // optional: redirects, noindex defaults
  };
}

/** Page: slices only. */
export interface PageDocument extends PrismicDocument {
  data: {
    slices?: unknown; // SliceZone; mapped to SectionConfig[]
  };
}

/** Blog post: tags, category, author, seo, publish_date. */
export interface BlogPostDocument extends PrismicDocument {
  data: {
    title?: string;
    tags?: string[];
    category?: string;
    author?: string;
    seo_title?: string;
    seo_description?: string;
    og_image?: { url?: string };
    publish_date?: string;
    body?: unknown;
  };
}

/** Case study: taxonomy, highlights, gallery, testimonials, seo. */
export interface CaseStudyDocument extends PrismicDocument {
  data: {
    title?: string;
    taxonomy?: string[];
    highlights?: string[];
    gallery?: Array<{ image?: { url?: string; alt?: string } }>;
    testimonials?: Array<{ quote?: string; author?: string; role?: string }>;
    seo_title?: string;
    seo_description?: string;
    og_image?: { url?: string };
  };
}
