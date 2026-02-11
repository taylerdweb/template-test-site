import { RenderSection } from "@/lib/cms/renderSection";
import { demoPage } from "@/lib/cms/demoPage";

export default function HomePage() {
  return (
    <>
      {demoPage.map((section, i) => (
        <RenderSection key={`${section.type}-${i}`} {...section} />
      ))}
    </>
  );
}
