import { cn } from "@/utils/cn";
import { Button } from "@/components/ui";
import type { SectionTheme, SectionPaddingY, SectionCta } from "@/lib/cms/sectionTypes";
import styles from "./SectionWrapper.module.css";

export interface SectionWrapperProps {
  theme?: SectionTheme;
  paddingY?: SectionPaddingY;
  anchorId?: string;
  primaryCta?: SectionCta;
  secondaryCta?: SectionCta;
  children: React.ReactNode;
  className?: string;
}

export function SectionWrapper({
  theme = "base",
  paddingY = "normal",
  anchorId,
  primaryCta,
  secondaryCta,
  children,
  className,
}: SectionWrapperProps) {
  const hasCtas = primaryCta || secondaryCta;
  return (
    <section
      id={anchorId}
      className={cn(
        styles.section,
        styles[`theme-${theme}`],
        styles[`paddingY-${paddingY}`],
        className
      )}
    >
      <div className={styles.inner}>
        {children}
        {hasCtas && (
          <div className={styles.ctas}>
            {primaryCta && (
              <Button variant="primary" href={primaryCta.href}>
                {primaryCta.label}
              </Button>
            )}
            {secondaryCta && (
              <Button variant="secondary" href={secondaryCta.href}>
                {secondaryCta.label}
              </Button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

SectionWrapper.displayName = "SectionWrapper";
