import { SectionWrapper } from "../SectionWrapper/SectionWrapper";
import { Heading, Text } from "@/components/ui";
import type { CTASectionProps as CTASectionConfig } from "@/lib/cms/sectionTypes";
import styles from "./CTASection.module.css";

export function CTASection(props: CTASectionConfig) {
  const {
    title,
    subtitle,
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
      <div className={styles.content}>
        <Heading level={2} size="3xl" align="center" className={styles.title}>
          {title}
        </Heading>
        {subtitle && (
          <Text size="xl" tone="secondary" align="center" className={styles.subtitle}>
            {subtitle}
          </Text>
        )}
      </div>
    </SectionWrapper>
  );
}
