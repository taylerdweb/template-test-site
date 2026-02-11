import { SectionWrapper } from "../SectionWrapper/SectionWrapper";
import { Heading, Text } from "@/components/ui";
import { Grid } from "@/components/ui";
import type { StatsProps as StatsConfig } from "@/lib/cms/sectionTypes";
import styles from "./Stats.module.css";

export function Stats(props: StatsConfig) {
  const {
    title,
    stats,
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
      {title && (
        <Heading level={2} size="2xl" align="center" className={styles.title}>
          {title}
        </Heading>
      )}
      <Grid columns={2} columnsMd={4} gap="lg" className={styles.grid}>
        {stats.map((stat, i) => (
          <div key={i} className={styles.stat}>
            <span className={styles.value}>{stat.value}</span>
            <Text size="sm" tone="secondary" className={styles.label}>
              {stat.label}
            </Text>
          </div>
        ))}
      </Grid>
    </SectionWrapper>
  );
}
