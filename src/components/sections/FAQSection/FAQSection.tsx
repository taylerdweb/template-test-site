import { SectionWrapper } from "../SectionWrapper/SectionWrapper";
import { Heading } from "@/components/ui";
import { Accordion } from "@/components/ui";
import type { FAQSectionProps as FAQSectionConfig } from "@/lib/cms/sectionTypes";
import styles from "./FAQSection.module.css";

export function FAQSection(props: FAQSectionConfig) {
  const {
    title,
    items,
    theme,
    paddingY,
    anchorId,
    primaryCta,
    secondaryCta,
  } = props;

  const accordionItems = items.map((item) => ({
    title: item.question,
    children: <p className={styles.answer}>{item.answer}</p>,
  }));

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
      <div className={styles.accordionWrap}>
        <Accordion items={accordionItems} allowMultiple={false} />
      </div>
    </SectionWrapper>
  );
}
