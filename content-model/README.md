# Prismic content model

Minimal document types and slice IDs for the page builder. Create these in your Prismic repository to match the app.

## Document types

### `page`

- **UID**: required, used in URL (e.g. `home`, `about`).
- **Slices**: Repeatable slice zone. Only the slice IDs listed in **Allowed slices** below are supported; others are ignored and guardrails apply (max 2 CTAs per section, required fields).

### `blog_post`

- **UID**: required.
- **Fields**: `title` (Title), `tags` (Text, repeatable or multi-select), `category` (Select or Text), `author` (Text), `publish_date` (Date), `body` (Rich Text or Group/Repeat).
- **SEO**: `seo_title`, `seo_description`, `og_image` (Image).

### `case_study`

- **UID**: required.
- **Fields**: `title` (Title), `taxonomy` (repeatable/keywords), `highlights` (Rich Text or repeatable Text), `gallery` (Repeatable group: `image` with Image), `testimonials` (Repeatable group: `quote`, `author`, `role`).
- **SEO**: `seo_title`, `seo_description`, `og_image` (Image).

### `settings`

- **Single** (one document).
- **Nav/footer**: `nav_links`, `footer_links` (Repeatable group or Link & Text: `label`, `link`).
- **SEO defaults**: `site_title`, `site_description`, `og_image` (Image).
- **Redirects** (optional): e.g. repeatable key/value for redirect rules.

## Allowed slices (page slice zone)

Slice IDs must match exactly. Mapping to app sections:

| Prismic slice ID      | Section config type   |
|-----------------------|------------------------|
| `hero`                | hero                   |
| `logo_cloud`          | logoCloud              |
| `features_grid`       | featuresGrid           |
| `feature_highlight`   | featureHighlight       |
| `stats`               | stats                  |
| `testimonials`        | testimonials           |
| `pricing_cards`       | pricingCards           |
| `faq_section`         | faqSection             |
| `cta_section`         | ctaSection             |
| `steps`               | steps                  |
| `integrations_grid`   | integrationsGrid       |
| `security_section`    | securitySection        |
| `contact_section`     | contactSection         |

## Guardrails

- **Max 2 CTAs** per slice: only `primaryCta` and `secondaryCta` are rendered; extra CTA fields are ignored (dev warning).
- **Required fields** per slice type: see `src/lib/cms/guards.ts` (e.g. hero requires `title`). Missing required fields log a dev warning.

## Preview / draft

See project README for Prismic preview and exit-preview route setup (App Router).
