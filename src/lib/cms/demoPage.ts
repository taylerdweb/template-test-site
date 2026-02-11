import type { SectionConfig } from "./sectionTypes";

/**
 * Full homepage composed of sections (demo / Prismic-ready).
 */
export const demoPage: SectionConfig[] = [
  {
    type: "hero",
    props: {
      layout: "centered",
      title: "Build something great",
      subtitle: "The agency template for B2B SaaS. Tokens, sections, and a typed page builder.",
      theme: "base",
      paddingY: "loose",
      anchorId: "hero",
      primaryCta: { label: "Get started", href: "/#features" },
      secondaryCta: { label: "Contact", href: "/contact" },
    },
  },
  {
    type: "logoCloud",
    props: {
      title: "Trusted by teams everywhere",
      logos: [
        { src: "/next.svg", alt: "Next.js" },
        { src: "/vercel.svg", alt: "Vercel" },
        { src: "/file.svg", alt: "File" },
        { src: "/globe.svg", alt: "Globe" },
        { src: "/window.svg", alt: "Window" },
      ],
      theme: "muted",
      paddingY: "normal",
      anchorId: "logos",
    },
  },
  {
    type: "featuresGrid",
    props: {
      title: "Why choose us",
      subtitle: "Everything you need to ship fast and scale.",
      features: [
        { title: "Design tokens", description: "One theme file. Swap to rebrand." },
        { title: "Sections library", description: "Hero, pricing, FAQ, and more." },
        { title: "Typed page builder", description: "Config-driven rendering, Prismic-ready." },
      ],
      theme: "base",
      paddingY: "loose",
      anchorId: "features",
    },
  },
  {
    type: "featureHighlight",
    props: {
      layout: "imageLeft",
      title: "Built for agencies",
      body: "This template gives you a section library and a typed render layer. Add Prismic later and map slices to these sections.",
      image: { url: "/next.svg", alt: "Next.js" },
      theme: "muted",
      paddingY: "normal",
      primaryCta: { label: "Learn more", href: "/about" },
    },
  },
  {
    type: "stats",
    props: {
      title: "By the numbers",
      stats: [
        { value: "99%", label: "Uptime" },
        { value: "50+", label: "Integrations" },
        { value: "24/7", label: "Support" },
      ],
      theme: "base",
      paddingY: "normal",
      anchorId: "stats",
    },
  },
  {
    type: "testimonials",
    props: {
      title: "What customers say",
      items: [
        { quote: "Fast to build, easy to maintain.", author: "Jane Doe", role: "CTO" },
        { quote: "The token system is a game changer.", author: "John Smith", role: "Designer" },
      ],
      theme: "muted",
      paddingY: "loose",
    },
  },
  {
    type: "pricingCards",
    props: {
      title: "Simple pricing",
      subtitle: "Choose the plan that fits.",
      showYearlyToggle: true,
      plans: [
        {
          name: "Starter",
          priceMonthly: "$9/mo",
          priceYearly: "$90/yr",
          description: "For small teams",
          features: ["Up to 5 users", "10 projects", "Email support"],
        },
        {
          name: "Pro",
          priceMonthly: "$29/mo",
          priceYearly: "$290/yr",
          description: "For growing teams",
          features: ["Unlimited users", "Unlimited projects", "Priority support"],
        },
        {
          name: "Enterprise",
          priceMonthly: "Custom",
          priceYearly: "Custom",
          description: "For large orgs",
          features: ["Everything in Pro", "SSO", "Dedicated success manager"],
        },
      ],
      theme: "base",
      paddingY: "loose",
      anchorId: "pricing",
    },
  },
  {
    type: "faqSection",
    props: {
      title: "Frequently asked questions",
      items: [
        { question: "Can I change the theme?", answer: "Yes. Replace theme.css to rebrand." },
        { question: "Is Prismic required?", answer: "No. The render layer works from config; Prismic can feed it later." },
      ],
      theme: "muted",
      paddingY: "normal",
      anchorId: "faq",
    },
  },
  {
    type: "ctaSection",
    props: {
      title: "Ready to get started?",
      subtitle: "Join thousands of teams already building with us.",
      theme: "inverse",
      paddingY: "loose",
      primaryCta: { label: "Start free trial", href: "/#pricing" },
      secondaryCta: { label: "Contact sales", href: "/contact" },
    },
  },
  {
    type: "steps",
    props: {
      title: "How it works",
      steps: [
        { title: "Sign up", description: "Create your account in minutes." },
        { title: "Configure", description: "Set up your project and theme." },
        { title: "Launch", description: "Go live and iterate." },
      ],
      theme: "base",
      paddingY: "normal",
      anchorId: "how-it-works",
    },
  },
  {
    type: "integrationsGrid",
    props: {
      title: "Integrations",
      items: [
        { name: "Slack" },
        { name: "GitHub" },
        { name: "Notion" },
        { name: "Figma" },
      ],
      theme: "muted",
      paddingY: "normal",
    },
  },
  {
    type: "securitySection",
    props: {
      title: "Security & compliance",
      compliance: [
        "SOC 2 Type II",
        "GDPR compliant",
        "Data encrypted at rest and in transit",
      ],
      badges: ["SOC 2", "GDPR", "ISO 27001"],
      theme: "base",
      paddingY: "normal",
      anchorId: "security",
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
      anchorId: "contact",
    },
  },
];
