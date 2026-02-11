# Agency Template Platform

Production-ready B2B SaaS website template: Next.js App Router, TypeScript, CSS Modules, design tokens, Prismic-ready.

## How to run

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm build
pnpm start
```

## Scripts

| Script        | Description                    |
| ------------- | ------------------------------ |
| `pnpm dev`    | Start dev server               |
| `pnpm build`  | Production build               |
| `pnpm start`  | Start production server        |
| `pnpm lint`   | Run ESLint                     |
| `pnpm format` | Format with Prettier           |
| `pnpm test`   | Run Vitest unit tests          |
| `pnpm test:e2e` | Run Playwright E2E tests (run `pnpm exec playwright install` once to install browsers) |
| `pnpm typecheck` | TypeScript check (no emit)  |

## How tokens work

- **Token names** live in `/src/styles/tokens.css` (CSS custom property names; values are `initial`).
- **Token values** live in `/src/styles/theme.css`. Replace this file per client to rebrand. A second theme example is `/src/styles/theme-alt.css` — swap the import in `app/layout.tsx` to use it.
- Tokens cover: **colors** (surface, text, border, focus, overlay, status, button), **typography** (font families, sizes in rem, line-heights, letter-spacing, weights), **spacing**, **radii**, **shadows** (3), **z-index**, **motion** (durations/easing), **breakpoints** (360 / 768 / 1024) and **layout** (container widths, section paddings).
- Components use **only** these variables in their CSS Modules. No hardcoded colors, spacing, or typography.

Swapping the theme file (e.g. `theme.css` → `theme-alt.css`) changes the look site-wide without touching component code.

## How to add a section or component

1. **UI primitive** (button, input, card): add under `/src/components/ui/<Name>/` with `Name.tsx` and `Name.module.css`. Use only token variables in the CSS. Existing primitives: **Container** (narrow/default/wide, breakpoint-aware padding), **Typography** (Heading + Text, sizes xs–4xl, muted), **Button** (primary/secondary, sm/md/lg; supports `href` for link styling).
2. **Section** (hero, features, CTA): add under `/src/components/sections/<SectionName>/` with `SectionName.tsx` and `SectionName.module.css`. Compose from UI primitives where possible.
3. **Layout** (header, footer, nav): add under `/src/components/layout/` if shared across pages.
4. Use the `cn()` helper from `/src/utils/cn.ts` for conditional class names.

## How to toggle debug mode

- **Query param:** open any page with `?debug=1` (e.g. `http://localhost:3000/?debug=1`).
- **Env:** set `NEXT_PUBLIC_DEBUG_UI=1` in `.env.local` to enable debug on every load.

When enabled, debug mode shows: a **12-column grid overlay** aligned to the container, **outlines** for sections/containers/cards/buttons, and a **breakpoint indicator badge** (sm / md / lg) in the bottom-left. Styles are in `/src/styles/debug.css` and apply when `[data-debug-ui="true"]` is set on `<html>`.

## Folder structure

```
src/
  app/           # App Router: (site) route group, layout, globals
  components/
    ui/          # Primitives (SkipLink, buttons, etc.)
    sections/    # Page sections (hero, features, etc.)
    layout/      # Header, Footer
  styles/        # tokens.css, theme.css, debug.css
  lib/            # Shared utilities, helpers
  cms/            # Prismic client, queries, types
  seo/            # Metadata, sitemap, robots
  i18n/           # Locales, routing
  utils/          # cn, etc.
  types/          # Shared TypeScript types
  tests/
    unit/         # Vitest
    e2e/          # Playwright
```

## Prismic

- **Repository:** set `NEXT_PUBLIC_PRISMIC_REPOSITORY` or `PRISMIC_REPOSITORY` in `.env.local`.
- **Content model:** see `/content-model/README.md` for document types (page, blog_post, case_study, settings) and allowed slices.
- **Slice mapping:** Prismic slice zone is mapped to section configs in `src/lib/cms/prismicSliceMapper.ts`. Only allowed slice IDs are rendered; `guardSection()` enforces max 2 CTAs and required fields (dev warnings).

### Preview / draft mode (App Router)

1. **Preview route:** `GET /api/preview?token=<preview-token>` — sets preview cookie, enables Next.js draft mode, redirects to the previewed document URL. Token comes from Prismic when opening a document in preview.
2. **Exit preview:** `GET /api/exit-preview` — disables draft mode and clears preview cookie.
3. **Toolbar:** The root layout wraps the app with `<PrismicPreview repositoryName={...} />` when a repository is set, so the Prismic Toolbar can trigger preview updates and exit.
4. **Link resolver:** In `src/app/api/preview/route.ts`, `linkResolver` maps document type/uid to app URLs (e.g. page → `/[lang]/[uid]`, blog_post → `/[lang]/blog/[uid]`). Adjust if your routes differ.
5. **Draft content:** When draft mode is enabled, Prismic client requests use the preview ref so unpublished changes are visible.

## SEO

- **Metadata:** `src/lib/seo/metadata.ts` — `buildMetadata()` for title template, description, OG image, canonical, robots/noindex. Use `NEXT_PUBLIC_BASE_URL` or `VERCEL_URL` for canonical/OG base URL.
- **Sitemap:** `src/app/sitemap.ts` — generates `/sitemap.xml` with sv/en and static paths (home, features, pricing, about, contact, blog, cases).
- **Robots:** `src/app/robots.ts` — generates `/robots.txt` (allow `/`, disallow `/api/`, sitemap URL).
- **Structured data:** `src/lib/seo/structuredData.ts` — helpers for Organization, WebSite, Article (blog), Breadcrumb. Root layout injects Organization + WebSite JSON-LD.

## HubSpot contact form

- **Default:** ContactSection uses a native form (React Hook Form) that POSTs to `/api/contact`. The route handler accepts `name`, `email`, `message` and returns 200 (no email sending by default; integrate with your backend as needed).
- **HubSpot embed:** set `NEXT_PUBLIC_USE_HUBSPOT_CONTACT_FORM=1`, `NEXT_PUBLIC_HUBSPOT_PORTAL_ID`, and `NEXT_PUBLIC_HUBSPOT_FORM_ID` in `.env.local`. The section then shows a “Load contact form” button; on click the HubSpot form script is loaded and the form is embedded (lazy load). An a11y note explains the form is provided by HubSpot.

## Tech stack

- **Framework:** Next.js App Router, TypeScript
- **Styling:** CSS Modules only; design tokens in `theme.css`
- **CMS:** Prismic (optional; `@prismicio/client`, `@prismicio/next`)
- **Tooling:** pnpm, ESLint + Prettier + eslint-config-prettier, eslint-plugin-jsx-a11y, Vitest + Testing Library, Playwright, clsx
