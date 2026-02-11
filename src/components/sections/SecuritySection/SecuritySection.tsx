import { SectionWrapper } from "../SectionWrapper/SectionWrapper";
import { Heading, Text } from "@/components/ui";
import { Badge } from "@/components/ui";
import type { SecuritySectionProps as SecuritySectionConfig } from "@/lib/cms/sectionTypes";
import styles from "./SecuritySection.module.css";

const BADGE_VARIANTS = ["neutral", "brand", "success", "warning", "danger"] as const;

export function SecuritySection(props: SecuritySectionConfig) {
  const {
    title,
    compliance,
    badges = [],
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
      <div className={styles.split}>
        <div className={styles.content}>
          {title && (
            <Heading level={2} size="2xl" className={styles.title}>
              {title}
            </Heading>
          )}
          <ul className={styles.list}>
            {compliance.map((item, i) => (
              <li key={i} className={styles.item}>
                <Text size="base" as="span">
                  {item}
                </Text>
              </li>
            ))}
          </ul>
        </div>
        {badges.length > 0 && (
          <div className={styles.badges}>
            {badges.map((label, i) => (
              <Badge
                key={i}
                variant={
                  BADGE_VARIANTS[i % BADGE_VARIANTS.length] ?? "neutral"
                }
              >
                {label}
              </Badge>
            ))}
          </div>
        )}
      </div>
    </SectionWrapper>
  );
}
