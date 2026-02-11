import type { SectionConfig } from "./sectionTypes";

/** Features page: hero + features grid + CTA */
export const featuresPage: SectionConfig[] = [
  {
    type: "hero",
    props: {
      layout: "centered",
      title: "Features",
      subtitle: "Everything you need to build and scale.",
      theme: "base",
      paddingY: "normal",
      anchorId: "features-hero",
    },
  },
  {
    type: "featuresGrid",
    props: {
      title: "Core features",
      features: [
        { title: "Design tokens", description: "One theme file. Swap to rebrand." },
        { title: "Sections library", description: "Hero, pricing, FAQ, and more." },
        { title: "Typed page builder", description: "Config-driven rendering." },
      ],
      theme: "base",
      paddingY: "loose",
      primaryCta: { label: "Get started", href: "/#pricing" },
    },
  },
  {
    type: "ctaSection",
    props: {
      title: "Ready to try?",
      theme: "inverse",
      paddingY: "normal",
      primaryCta: { label: "Start free trial", href: "/" },
    },
  },
];

/** Pricing page: hero + pricing cards + FAQ */
export const pricingPage: SectionConfig[] = [
  {
    type: "hero",
    props: {
      layout: "centered",
      title: "Pricing",
      subtitle: "Simple, transparent pricing.",
      theme: "base",
      paddingY: "normal",
      anchorId: "pricing-hero",
    },
  },
  {
    type: "pricingCards",
    props: {
      title: "Choose your plan",
      showYearlyToggle: true,
      plans: [
        {
          name: "Starter",
          priceMonthly: "$9/mo",
          priceYearly: "$90/yr",
          features: ["Up to 5 users", "10 projects"],
        },
        {
          name: "Pro",
          priceMonthly: "$29/mo",
          priceYearly: "$290/yr",
          features: ["Unlimited users", "Unlimited projects"],
        },
      ],
      theme: "base",
      paddingY: "loose",
    },
  },
  {
    type: "faqSection",
    props: {
      title: "Pricing FAQ",
      items: [
        { question: "Can I change plans?", answer: "Yes, anytime." },
        { question: "Is there a free trial?", answer: "Yes, 14 days." },
      ],
      theme: "muted",
      paddingY: "normal",
    },
  },
];

/** About page: hero + feature highlight + stats + CTA */
export const aboutPage: SectionConfig[] = [
  {
    type: "hero",
    props: {
      layout: "centered",
      title: "About us",
      subtitle: "We help teams build better products.",
      theme: "base",
      paddingY: "normal",
    },
  },
  {
    type: "featureHighlight",
    props: {
      layout: "imageRight",
      title: "Our mission",
      body: "We built this template so agencies and product teams can ship B2B SaaS sites fast, with design tokens and a typed page builder.",
      image: { url: "/next.svg", alt: "Next.js" },
      theme: "muted",
      paddingY: "loose",
    },
  },
  {
    type: "stats",
    props: {
      stats: [
        { value: "10+", label: "Years" },
        { value: "500+", label: "Clients" },
        { value: "99%", label: "Satisfaction" },
      ],
      theme: "base",
      paddingY: "normal",
    },
  },
  {
    type: "ctaSection",
    props: {
      title: "Join us",
      theme: "inverse",
      paddingY: "normal",
      primaryCta: { label: "Contact", href: "/contact" },
    },
  },
];

/** Contact page: hero + contact section */
export const contactPage: SectionConfig[] = [
  {
    type: "hero",
    props: {
      layout: "centered",
      title: "Contact",
      subtitle: "Get in touch.",
      theme: "base",
      paddingY: "normal",
      anchorId: "contact-hero",
    },
  },
  {
    type: "contactSection",
    props: {
      title: "Get in touch",
      formTitle: "Send a message",
      details: [
        { label: "Email", value: "hello@example.com" },
        { label: "Office", value: "123 Main St" },
      ],
      theme: "muted",
      paddingY: "loose",
      anchorId: "contact-form",
    },
  },
];
