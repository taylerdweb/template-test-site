import { SectionWrapper } from "../SectionWrapper/SectionWrapper";
import { Heading, Text } from "@/components/ui";
import type { StepsProps as StepsConfig } from "@/lib/cms/sectionTypes";
import styles from "./Steps.module.css";

export function Steps(props: StepsConfig) {
  const {
    title,
    steps,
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
      <ol className={styles.list}>
        {steps.map((step, i) => (
          <li key={i} className={styles.item}>
            <span className={styles.number} aria-hidden>
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className={styles.body}>
              <Heading level={3} size="lg" className={styles.stepTitle}>
                {step.title}
              </Heading>
              <Text size="base" tone="secondary" className={styles.stepDesc}>
                {step.description}
              </Text>
            </div>
          </li>
        ))}
      </ol>
    </SectionWrapper>
  );
}
