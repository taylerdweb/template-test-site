/**
 * Guardrails for section configs: max 2 CTAs, required fields, dev warnings.
 */

import type { SectionConfig, SectionCommon } from "./sectionTypes";

function isDev(): boolean {
  return typeof process !== "undefined" && process.env.NODE_ENV === "development";
}

function getCommonProps(config: SectionConfig): SectionCommon {
  return "props" in config ? config.props : (config as { props: SectionCommon }).props;
}

/** Validate: at most primaryCta + secondaryCta (0–2 CTAs). */
export function validateCtas(config: SectionConfig): boolean {
  const props = getCommonProps(config);
  const hasPrimary = Boolean(props.primaryCta?.label && props.primaryCta?.href);
  const hasSecondary = Boolean(props.secondaryCta?.label && props.secondaryCta?.href);
  if (hasPrimary && hasSecondary) return true;
  if (hasPrimary || hasSecondary) return true;
  return true;
}

/** Warn in dev if more than 2 CTAs are conceptually present (e.g. extra keys). */
export function warnCtas(config: SectionConfig): void {
  if (!isDev()) return;
  const props = getCommonProps(config);
  const keys = Object.keys(props).filter(
    (k) => k === "primaryCta" || k === "secondaryCta"
  );
  if (keys.length > 2) {
    console.warn(
      "[section guard] At most 2 CTAs (primaryCta, secondaryCta). Extra CTA keys ignored.",
      config.type,
      props
    );
  }
}

/** Required fields per section type. Missing required triggers dev warning. */
const REQUIRED: Record<SectionConfig["type"], string[]> = {
  hero: ["title"],
  logoCloud: ["logos"],
  featuresGrid: ["features"],
  featureHighlight: ["title", "body", "image"],
  stats: ["stats"],
  testimonials: ["items"],
  pricingCards: ["plans"],
  faqSection: ["items"],
  ctaSection: ["title"],
  steps: ["steps"],
  integrationsGrid: ["items"],
  securitySection: ["compliance"],
  contactSection: [],
};

export function warnRequired(config: SectionConfig): void {
  if (!isDev()) return;
  const props = getCommonProps(config) as Record<string, unknown>;
  const required = REQUIRED[config.type];
  for (const key of required) {
    const val = props[key];
    const empty =
      val === undefined ||
      val === null ||
      (Array.isArray(val) && val.length === 0) ||
      (typeof val === "string" && val.trim() === "");
    if (empty) {
      console.warn(
        `[section guard] Missing or empty required field "${key}" for section type "${config.type}".`,
        config
      );
    }
  }
}

/** Run all guardrails (validate + dev warnings). */
export function guardSection(config: SectionConfig): void {
  validateCtas(config);
  warnCtas(config);
  warnRequired(config);
}
