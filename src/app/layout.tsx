import type { Metadata } from "next";
import { PrismicPreview } from "@prismicio/next";
import { SkipLink } from "@/components/ui/SkipLink/SkipLink";
import { DebugGate } from "@/components/DebugGate";
import { JsonLd } from "@/components/seo/JsonLd";
import { repositoryName } from "@/lib/cms/prismic";
import { getBaseUrl } from "@/lib/seo/metadata";
import { buildOrganizationJsonLd, buildWebSiteJsonLd } from "@/lib/seo/structuredData";
import "@/styles/tokens.css";
import "@/styles/theme.css";
import "@/styles/debug.css";
import "./globals.css";

const baseUrl = getBaseUrl();
const orgJsonLd = buildOrganizationJsonLd({ name: "Agency Template", url: baseUrl });
const siteJsonLd = buildWebSiteJsonLd({ name: "Agency Template", url: baseUrl });

const isDebugEnv = process.env.NEXT_PUBLIC_DEBUG_UI === "1";

export const metadata: Metadata = {
  title: "Agency Template",
  description: "Production-ready B2B SaaS website template",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sv" data-debug-ui={isDebugEnv ? "true" : undefined}>
      <body>
        <JsonLd data={orgJsonLd} />
        <JsonLd data={siteJsonLd} />
        <SkipLink />
        <DebugGate />
        <div className="bodyContent">{children}</div>
        {repositoryName ? (
          <PrismicPreview
            repositoryName={repositoryName}
            updatePreviewURL="/api/preview"
            exitPreviewURL="/api/exit-preview"
          />
        ) : null}
      </body>
    </html>
  );
}
