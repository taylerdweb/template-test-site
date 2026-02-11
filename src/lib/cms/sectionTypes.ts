/**
 * Typed section configs for page builder (Prismic slices–ready).
 * Discriminated union: { type, props }.
 * Common options: theme, paddingY, anchorId, primaryCta, secondaryCta (0–2 CTAs total).
 */

export type SectionTheme = "base" | "muted" | "inverse";
export type SectionPaddingY = "tight" | "normal" | "loose";

export interface SectionCta {
  label: string;
  href: string;
}

export interface SectionCommon {
  theme?: SectionTheme;
  paddingY?: SectionPaddingY;
  anchorId?: string;
  primaryCta?: SectionCta;
  secondaryCta?: SectionCta;
}

// ─── Hero ───
export interface HeroProps extends SectionCommon {
  layout: "split" | "centered";
  title: string;
  subtitle?: string;
  image?: { url: string; alt: string };
}

// ─── LogoCloud ───
export interface LogoCloudLogo {
  src: string;
  alt: string;
  href?: string;
}
export interface LogoCloudProps extends SectionCommon {
  title?: string;
  logos: LogoCloudLogo[];
}

// ─── FeaturesGrid ───
export interface FeatureItem {
  title: string;
  description: string;
  icon?: string;
}
export interface FeaturesGridProps extends SectionCommon {
  title?: string;
  subtitle?: string;
  features: FeatureItem[];
}

// ─── FeatureHighlight ───
export interface FeatureHighlightProps extends SectionCommon {
  layout: "imageLeft" | "imageRight";
  title: string;
  body: string;
  image: { url: string; alt: string };
}

// ─── Stats ───
export interface StatItem {
  value: string;
  label: string;
}
export interface StatsProps extends SectionCommon {
  title?: string;
  stats: StatItem[];
}

// ─── Testimonials ───
export interface TestimonialItem {
  quote: string;
  author: string;
  role?: string;
}
export interface TestimonialsProps extends SectionCommon {
  title?: string;
  items: TestimonialItem[];
}

// ─── PricingCards ───
export interface PricingPlan {
  name: string;
  priceMonthly: string;
  priceYearly?: string;
  description?: string;
  features: string[];
}
export interface PricingCardsProps extends SectionCommon {
  title?: string;
  subtitle?: string;
  plans: PricingPlan[];
  showYearlyToggle?: boolean;
}

// ─── FAQSection ───
export interface FAQItem {
  question: string;
  answer: string;
}
export interface FAQSectionProps extends SectionCommon {
  title?: string;
  items: FAQItem[];
}

// ─── CTASection ───
export interface CTASectionProps extends SectionCommon {
  title: string;
  subtitle?: string;
}

// ─── Steps / HowItWorks ───
export interface StepItem {
  title: string;
  description: string;
}
export interface StepsProps extends SectionCommon {
  title?: string;
  steps: StepItem[];
}

// ─── IntegrationsGrid ───
export interface IntegrationItem {
  name: string;
  logo?: string;
  href?: string;
}
export interface IntegrationsGridProps extends SectionCommon {
  title?: string;
  items: IntegrationItem[];
}

// ─── SecuritySection ───
export interface SecuritySectionProps extends SectionCommon {
  title?: string;
  compliance: string[];
  badges?: string[];
}

// ─── ContactSection ───
export interface ContactDetail {
  label: string;
  value: string;
}
export interface ContactSectionProps extends SectionCommon {
  title?: string;
  formTitle?: string;
  details?: ContactDetail[];
}

// ─── Discriminated union ───
export type SectionConfig =
  | { type: "hero"; props: HeroProps }
  | { type: "logoCloud"; props: LogoCloudProps }
  | { type: "featuresGrid"; props: FeaturesGridProps }
  | { type: "featureHighlight"; props: FeatureHighlightProps }
  | { type: "stats"; props: StatsProps }
  | { type: "testimonials"; props: TestimonialsProps }
  | { type: "pricingCards"; props: PricingCardsProps }
  | { type: "faqSection"; props: FAQSectionProps }
  | { type: "ctaSection"; props: CTASectionProps }
  | { type: "steps"; props: StepsProps }
  | { type: "integrationsGrid"; props: IntegrationsGridProps }
  | { type: "securitySection"; props: SecuritySectionProps }
  | { type: "contactSection"; props: ContactSectionProps };
