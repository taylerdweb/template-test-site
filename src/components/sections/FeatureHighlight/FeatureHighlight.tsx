import Image from "next/image";
import { SectionWrapper } from "../SectionWrapper/SectionWrapper";
import { Heading, Text } from "@/components/ui";
import type { FeatureHighlightProps as FeatureHighlightConfig } from "@/lib/cms/sectionTypes";
import styles from "./FeatureHighlight.module.css";

export function FeatureHighlight(props: FeatureHighlightConfig) {
  const {
    layout = "imageLeft",
    title,
    body,
    image,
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
      <div className={styles[layout]}>
        <div className={styles.content}>
          <Heading level={2} size="2xl" className={styles.title}>
            {title}
          </Heading>
          <Text size="lg" tone="secondary" className={styles.body}>
            {body}
          </Text>
        </div>
        <div className={styles.imageWrap}>
          <Image
            src={image.url}
            alt={image.alt}
            width={560}
            height={360}
            className={styles.image}
          />
        </div>
      </div>
    </SectionWrapper>
  );
}
