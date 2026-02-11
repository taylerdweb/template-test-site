"use client";

import type { SectionConfig } from "./sectionTypes";
import { guardSection } from "./guards";
import { Hero } from "@/components/sections/Hero/Hero";
import { LogoCloud } from "@/components/sections/LogoCloud/LogoCloud";
import { FeaturesGrid } from "@/components/sections/FeaturesGrid/FeaturesGrid";
import { FeatureHighlight } from "@/components/sections/FeatureHighlight/FeatureHighlight";
import { Stats } from "@/components/sections/Stats/Stats";
import { Testimonials } from "@/components/sections/Testimonials/Testimonials";
import { PricingCards } from "@/components/sections/PricingCards/PricingCards";
import { FAQSection } from "@/components/sections/FAQSection/FAQSection";
import { CTASection } from "@/components/sections/CTASection/CTASection";
import { Steps } from "@/components/sections/Steps/Steps";
import { IntegrationsGrid } from "@/components/sections/IntegrationsGrid/IntegrationsGrid";
import { SecuritySection } from "@/components/sections/SecuritySection/SecuritySection";
import { ContactSection } from "@/components/sections/ContactSection/ContactSection";

export function RenderSection(config: SectionConfig): React.ReactElement | null {
  guardSection(config);

  switch (config.type) {
    case "hero":
      return <Hero {...config.props} />;
    case "logoCloud":
      return <LogoCloud {...config.props} />;
    case "featuresGrid":
      return <FeaturesGrid {...config.props} />;
    case "featureHighlight":
      return <FeatureHighlight {...config.props} />;
    case "stats":
      return <Stats {...config.props} />;
    case "testimonials":
      return <Testimonials {...config.props} />;
    case "pricingCards":
      return <PricingCards {...config.props} />;
    case "faqSection":
      return <FAQSection {...config.props} />;
    case "ctaSection":
      return <CTASection {...config.props} />;
    case "steps":
      return <Steps {...config.props} />;
    case "integrationsGrid":
      return <IntegrationsGrid {...config.props} />;
    case "securitySection":
      return <SecuritySection {...config.props} />;
    case "contactSection":
      return <ContactSection {...config.props} />;
    default: {
      const _exhaust: never = config;
      void _exhaust;
      return null;
    }
  }
}
