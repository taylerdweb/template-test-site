import Image from "next/image";
import Link from "next/link";
import { SectionWrapper } from "../SectionWrapper/SectionWrapper";
import { Heading, Text } from "@/components/ui";
import { Grid } from "@/components/ui";
import { Card } from "@/components/ui";
import type { IntegrationsGridProps as IntegrationsGridConfig } from "@/lib/cms/sectionTypes";
import styles from "./IntegrationsGrid.module.css";

export function IntegrationsGrid(props: IntegrationsGridConfig) {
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
      <Grid columns={2} columnsMd={3} columnsLg={4} gap="md" className={styles.grid}>
        {items.map((item, i) => (
          <Card key={i} variant="outline" padding="md" className={styles.card}>
            {item.href ? (
              <Link
                href={item.href}
                className={styles.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                {item.logo ? (
                  <Image
                    src={item.logo}
                    alt={item.name}
                    width={80}
                    height={40}
                    className={styles.logo}
                  />
                ) : (
                  <Text size="sm" as="span" className={styles.name}>
                    {item.name}
                  </Text>
                )}
              </Link>
            ) : (
              <>
                {item.logo ? (
                  <Image
                    src={item.logo}
                    alt={item.name}
                    width={80}
                    height={40}
                    className={styles.logo}
                  />
                ) : (
                  <Text size="sm" as="span" className={styles.name}>
                    {item.name}
                  </Text>
                )}
              </>
            )}
          </Card>
        ))}
      </Grid>
    </SectionWrapper>
  );
}
