import { SectionWrapper } from "../SectionWrapper/SectionWrapper";
import { Heading, Text } from "@/components/ui";
import { Card } from "@/components/ui";
import type { TestimonialsProps as TestimonialsConfig } from "@/lib/cms/sectionTypes";
import styles from "./Testimonials.module.css";

export function Testimonials(props: TestimonialsConfig) {
  const {
    title,
    items,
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
      <div className={styles.grid}>
        {items.map((item, i) => (
          <Card key={i} variant="raised" padding="md" className={styles.card}>
            <blockquote className={styles.quote}>
              <Text size="base" className={styles.quoteText}>
                &ldquo;{item.quote}&rdquo;
              </Text>
              <footer className={styles.footer}>
                <cite className={styles.author}>{item.author}</cite>
                {item.role && (
                  <Text size="sm" tone="secondary" as="span" className={styles.role}>
                    {item.role}
                  </Text>
                )}
              </footer>
            </blockquote>
          </Card>
        ))}
      </div>
    </SectionWrapper>
  );
}
