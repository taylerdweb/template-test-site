import { RenderSection } from "@/lib/cms/renderSection";
import { featuresPage } from "@/lib/cms/demoPages";

export default function FeaturesPage() {
  return (
    <>
      {featuresPage.map((section, i) => (
        <RenderSection key={`${section.type}-${i}`} {...section} />
      ))}
    </>
  );
}
