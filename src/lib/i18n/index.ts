/**
 * Minimal i18n for nav and shared labels. Locales: sv (default), en.
 */

export type Locale = "sv" | "en";

export const SUPPORTED_LOCALES: readonly Locale[] = ["sv", "en"] as const;

export const DEFAULT_LOCALE: Locale = "sv";

export function isLocale(value: string): value is Locale {
  return SUPPORTED_LOCALES.includes(value as Locale);
}

/** Nav label keys used by Header and Footer */
export type NavKey =
  | "home"
  | "features"
  | "pricing"
  | "blog"
  | "cases"
  | "about"
  | "contact";

const strings: Record<Locale, Record<NavKey, string>> = {
  sv: {
    home: "Hem",
    features: "Funktioner",
    pricing: "Priser",
    blog: "Blogg",
    cases: "Case Studies",
    about: "Om oss",
    contact: "Kontakt",
  },
  en: {
    home: "Home",
    features: "Features",
    pricing: "Pricing",
    blog: "Blog",
    cases: "Case Studies",
    about: "About",
    contact: "Contact",
  },
};

export function t(locale: Locale, key: NavKey): string {
  return strings[locale][key] ?? strings[DEFAULT_LOCALE][key];
}
