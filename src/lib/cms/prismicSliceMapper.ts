/**
 * Map Prismic slice zone to SectionConfig[]. Enforces allowed slice list; guardSection handles max CTAs and required fields.
 */

import { asText } from "@prismicio/client";
import type { SectionConfig, SectionCommon } from "./sectionTypes";
import { PRISMIC_SLICE_IDS, type PrismicSliceId } from "./prismicTypes";

export const ALLOWED_SLICE_IDS: readonly string[] = PRISMIC_SLICE_IDS as unknown as string[];

/** Minimal slice shape from Prismic (slice_type, primary, items). */
export interface PrismicSliceLike {
  slice_type: string;
  primary: Record<string, unknown>;
  items?: unknown[];
}

function text(val: unknown): string {
  if (val == null) return "";
  if (typeof val === "string") return val;
  if (typeof val === "object" && "text" in (val as { text?: string })) return String((val as { text: string }).text ?? "");
  try {
    return asText(val as Parameters<typeof asText>[0]) ?? "";
  } catch {
    return String(val);
  }
}

function linkUrl(link: unknown): string {
  if (!link || typeof link !== "object") return "";
  const l = link as { url?: string };
  return l.url ?? "";
}

function imageObj(img: unknown): { url: string; alt: string } | undefined {
  if (!img || typeof img !== "object") return undefined;
  const i = img as { url?: string; alt?: string };
  if (!i.url) return undefined;
  return { url: i.url, alt: i.alt ?? "" };
}

function commonFromPrimary(primary: Record<string, unknown>): SectionCommon {
  const theme = primary.theme as string | undefined;
  const paddingY = primary.padding_y as string | undefined;
  const anchorId = primary.anchor_id as string | undefined;
  const primaryCta =
    primary.primary_cta_label && primary.primary_cta_href
      ? { label: text(primary.primary_cta_label), href: linkUrl(primary.primary_cta_href) || text(primary.primary_cta_href) }
      : undefined;
  const secondaryCta =
    primary.secondary_cta_label && primary.secondary_cta_href
      ? { label: text(primary.secondary_cta_label), href: linkUrl(primary.secondary_cta_href) || text(primary.secondary_cta_href) }
      : undefined;
  return {
    theme: (theme === "base" || theme === "muted" || theme === "inverse" ? theme : undefined) as SectionCommon["theme"],
    paddingY: (paddingY === "tight" || paddingY === "normal" || paddingY === "loose" ? paddingY : undefined) as SectionCommon["paddingY"],
    anchorId: anchorId ? String(anchorId) : undefined,
    primaryCta: primaryCta?.href ? primaryCta : undefined,
    secondaryCta: secondaryCta?.href ? secondaryCta : undefined,
  };
}

/** Map one Prismic slice to SectionConfig or null if unknown/disabled. */
export function mapSliceToSectionConfig(slice: PrismicSliceLike): SectionConfig | null {
  const id = slice.slice_type;
  if (!ALLOWED_SLICE_IDS.includes(id)) return null;

  const primary = slice.primary ?? {};
  const items = slice.items ?? [];
  const common = commonFromPrimary(primary);

  switch (id as PrismicSliceId) {
    case "hero": {
      const title = text(primary.title);
      return { type: "hero", props: { ...common, layout: (primary.layout as "split" | "centered") ?? "centered", title, subtitle: text(primary.subtitle), image: imageObj(primary.image) } };
    }
    case "logo_cloud": {
      const logos = Array.isArray(items)
        ? (items as Array<{ logo_image?: unknown; logo_alt?: unknown; logo_link?: unknown }>).map((item) => ({
            src: imageObj(item.logo_image)?.url ?? "",
            alt: text(item.logo_alt ?? item.logo_image),
            href: linkUrl(item.logo_link),
          }))
        : [];
      return { type: "logoCloud", props: { ...common, title: text(primary.title), logos } };
    }
    case "features_grid": {
      const features = Array.isArray(items)
        ? (items as Array<{ feature_title?: unknown; feature_description?: unknown }>).map((item) => ({ title: text(item.feature_title), description: text(item.feature_description) }))
        : [];
      return { type: "featuresGrid", props: { ...common, title: text(primary.title), subtitle: text(primary.subtitle), features } };
    }
    case "feature_highlight":
      return {
        type: "featureHighlight",
        props: {
          ...common,
          layout: (primary.layout as "imageLeft" | "imageRight") ?? "imageRight",
          title: text(primary.title),
          body: text(primary.body),
          image: imageObj(primary.image) ?? { url: "", alt: "" },
        },
      };
    case "stats": {
      const stats = Array.isArray(items)
        ? (items as Array<{ stat_value?: unknown; stat_label?: unknown }>).map((item) => ({ value: text(item.stat_value), label: text(item.stat_label) }))
        : [];
      return { type: "stats", props: { ...common, title: text(primary.title), stats } };
    }
    case "testimonials": {
      const testimonialItems = Array.isArray(items)
        ? (items as Array<{ quote?: unknown; author?: unknown; role?: unknown }>).map((item) => ({ quote: text(item.quote), author: text(item.author), role: text(item.role) }))
        : [];
      return { type: "testimonials", props: { ...common, title: text(primary.title), items: testimonialItems } };
    }
    case "pricing_cards": {
      const plans = Array.isArray(items)
        ? (items as Array<{ name?: unknown; price_monthly?: unknown; price_yearly?: unknown; description?: unknown; features?: unknown }>).map((item) => ({
            name: text(item.name),
            priceMonthly: text(item.price_monthly),
            priceYearly: text(item.price_yearly),
            description: text(item.description),
            features: Array.isArray(item.features) ? (item.features as unknown[]).map((f) => text(f)) : [],
          }))
        : [];
      return { type: "pricingCards", props: { ...common, title: text(primary.title), subtitle: text(primary.subtitle), showYearlyToggle: Boolean(primary.show_yearly_toggle), plans } };
    }
    case "faq_section": {
      const faqItems = Array.isArray(items)
        ? (items as Array<{ question?: unknown; answer?: unknown }>).map((item) => ({ question: text(item.question), answer: text(item.answer) }))
        : [];
      return { type: "faqSection", props: { ...common, title: text(primary.title), items: faqItems } };
    }
    case "cta_section":
      return { type: "ctaSection", props: { ...common, title: text(primary.title), subtitle: text(primary.subtitle) } };
    case "steps": {
      const steps = Array.isArray(items)
        ? (items as Array<{ step_title?: unknown; step_description?: unknown }>).map((item) => ({ title: text(item.step_title), description: text(item.step_description) }))
        : [];
      return { type: "steps", props: { ...common, title: text(primary.title), steps } };
    }
    case "integrations_grid": {
      const integrationItems = Array.isArray(items)
        ? (items as Array<{ name?: unknown; logo?: unknown; link?: unknown }>).map((item) => ({ name: text(item.name), logo: imageObj(item.logo)?.url, href: linkUrl(item.link) }))
        : [];
      return { type: "integrationsGrid", props: { ...common, title: text(primary.title), items: integrationItems } };
    }
    case "security_section": {
      const compliance = Array.isArray(primary.compliance) ? (primary.compliance as unknown[]).map((c) => text(c)) : [];
      const badges = Array.isArray(primary.badges) ? (primary.badges as unknown[]).map((b) => text(b)) : [];
      return { type: "securitySection", props: { ...common, title: text(primary.title), compliance, badges } };
    }
    case "contact_section": {
      const details = Array.isArray(items)
        ? (items as Array<{ label?: unknown; value?: unknown }>).map((item) => ({ label: text(item.label), value: text(item.value) }))
        : [];
      return { type: "contactSection", props: { ...common, title: text(primary.title), formTitle: text(primary.form_title), details } };
    }
    default:
      return null;
  }
}

/** Map full slice zone to SectionConfig[]. Only allowed slice IDs are included. */
export function mapSliceZoneToSectionConfigs(slices: PrismicSliceLike[]): SectionConfig[] {
  const configs: SectionConfig[] = [];
  for (const slice of slices ?? []) {
    const config = mapSliceToSectionConfig(slice);
    if (config) configs.push(config);
  }
  return configs;
}
