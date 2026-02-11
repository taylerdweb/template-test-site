import { RenderSection } from "@/lib/cms/renderSection";
import { aboutPage } from "@/lib/cms/demoPages";

export default function AboutPage() {
  return (
    <>
      {aboutPage.map((section, i) => (
        <RenderSection key={`${section.type}-${i}`} {...section} />
      ))}
    </>
  );
}
