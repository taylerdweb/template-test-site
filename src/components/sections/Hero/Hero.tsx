import Image from "next/image";
import { SectionWrapper } from "../SectionWrapper/SectionWrapper";
import { Heading, Text } from "@/components/ui";
import type { HeroProps as HeroConfig } from "@/lib/cms/sectionTypes";
import styles from "./Hero.module.css";

export function Hero(props: HeroConfig) {
  const {
    layout = "centered",
    title,
    subtitle,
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
          <Heading level={1} size="4xl" className={styles.title}>
            {title}
          </Heading>
          {subtitle && (
            <Text size="xl" tone="secondary" className={styles.subtitle}>
              {subtitle}
            </Text>
          )}
        </div>
        {image && (
          <div className={styles.imageWrap}>
            <Image
              src={image.url}
              alt={image.alt}
              width={600}
              height={400}
              className={styles.image}
              priority
            />
          </div>
        )}
      </div>
    </SectionWrapper>
  );
}
