import { cn } from "@/utils/cn";
import { SectionWrapper } from "../SectionWrapper/SectionWrapper";
import { Heading, Text } from "@/components/ui";
import { Grid } from "@/components/ui";
import type { FeaturesGridProps as FeaturesGridConfig } from "@/lib/cms/sectionTypes";
import styles from "./FeaturesGrid.module.css";

export function FeaturesGrid(props: FeaturesGridConfig) {
  const {
    title,
    subtitle,
    features,
    theme,
    paddingY,
    anchorId,
    primaryCta,
    secondaryCta,
  } = props;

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
            <Heading level={2} size="2xl" className={styles.title}>
              {title}
            </Heading>
          )}
          {subtitle && (
            <Text size="lg" tone="secondary" className={styles.subtitle}>
              {subtitle}
            </Text>
          )}
        </header>
      )}
      <Grid
        columns={1}
        columnsMd={2}
        columnsLg={3}
        gap="lg"
        className={cn(
          styles.grid,
          theme === "muted" && styles.themeMuted,
          theme === "base" && styles.themeBase,
          theme === "inverse" && styles.themeInverse
        )}
      >
        {features.map((feature, i) => (
          <article key={i} className={styles.card}>
            {feature.icon && (
              <span className={styles.icon} aria-hidden>
                {feature.icon}
              </span>
            )}
            <Heading level={3} size="lg" className={styles.cardTitle}>
              {feature.title}
            </Heading>
            <Text size="base" tone="secondary" className={styles.cardDesc}>
              {feature.description}
            </Text>
          </article>
        ))}
      </Grid>
    </SectionWrapper>
  );
}
