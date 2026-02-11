import Image from "next/image";
import Link from "next/link";
import { cn } from "@/utils/cn";
import { SectionWrapper } from "../SectionWrapper/SectionWrapper";
import { Text } from "@/components/ui";
import type { LogoCloudProps as LogoCloudConfig } from "@/lib/cms/sectionTypes";
import styles from "./LogoCloud.module.css";

export function LogoCloud(props: LogoCloudConfig) {
  const {
    title,
    logos,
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
        <Text size="sm" tone="secondary" align="center" className={styles.title}>
          {title}
        </Text>
      )}
      <ul
        className={cn(styles.list, theme === "inverse" && styles.themeInverse)}
        aria-label="Logo cloud"
      >
        {logos.map((logo, i) => (
          <li key={i} className={styles.item}>
            {logo.href ? (
              <Link
                href={logo.href}
                className={styles.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={120}
                  height={40}
                  className={styles.logo}
                />
              </Link>
            ) : (
              <Image
                src={logo.src}
                alt={logo.alt}
                width={120}
                height={40}
                className={styles.logo}
              />
            )}
          </li>
        ))}
      </ul>
    </SectionWrapper>
  );
}
