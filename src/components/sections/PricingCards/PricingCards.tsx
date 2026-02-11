"use client";

import { useState } from "react";
import { SectionWrapper } from "../SectionWrapper/SectionWrapper";
import { Heading, Text } from "@/components/ui";
import { Card } from "@/components/ui";
import { Button } from "@/components/ui";
import type { PricingCardsProps as PricingCardsConfig } from "@/lib/cms/sectionTypes";
import styles from "./PricingCards.module.css";

export function PricingCards(props: PricingCardsConfig) {
  const {
    title,
    subtitle,
    plans,
    showYearlyToggle = false,
    theme,
    paddingY,
    anchorId,
    primaryCta,
    secondaryCta,
  } = props;

  const [yearly, setYearly] = useState(false);

  return (
    <SectionWrapper
      theme={theme}
      paddingY={paddingY}
      anchorId={anchorId}
      primaryCta={primaryCta}
      secondaryCta={secondaryCta}
    >
      {(title || subtitle) && (
        <header className={styles.header}>
          {title && (
            <Heading level={2} size="2xl" align="center" className={styles.title}>
              {title}
            </Heading>
          )}
          {subtitle && (
            <Text size="lg" tone="secondary" align="center" className={styles.subtitle}>
              {subtitle}
            </Text>
          )}
        </header>
      )}
      {showYearlyToggle && (
        <div className={styles.toggleWrap}>
          <button
            type="button"
            role="switch"
            aria-checked={yearly}
            aria-label="Toggle monthly or yearly billing"
            className={styles.toggle}
            onClick={() => setYearly((y) => !y)}
          >
            <span className={!yearly ? styles.active : undefined}>Monthly</span>
            <span className={styles.sep}>/</span>
            <span className={yearly ? styles.active : undefined}>Yearly</span>
          </button>
        </div>
      )}
      <div className={styles.grid}>
        {plans.map((plan, i) => (
          <Card key={i} variant="raised" padding="lg" className={styles.card}>
            <Heading level={3} size="xl" className={styles.planName}>
              {plan.name}
            </Heading>
            <div className={styles.price}>
              {yearly && plan.priceYearly != null
                ? plan.priceYearly
                : plan.priceMonthly}
            </div>
            {plan.description && (
              <Text size="sm" tone="secondary" className={styles.planDesc}>
                {plan.description}
              </Text>
            )}
            <ul className={styles.features}>
              {plan.features.map((f, j) => (
                <li key={j} className={styles.feature}>
                  <Text size="sm" as="span">
                    {f}
                  </Text>
                </li>
              ))}
            </ul>
            <Button variant="primary" fullWidth className={styles.cta}>
              Get started
            </Button>
          </Card>
        ))}
      </div>
    </SectionWrapper>
  );
}
