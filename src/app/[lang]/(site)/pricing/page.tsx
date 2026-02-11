import { RenderSection } from "@/lib/cms/renderSection";
import { pricingPage } from "@/lib/cms/demoPages";

export default function PricingPage() {
  return (
    <>
      {pricingPage.map((section, i) => (
        <RenderSection key={`${section.type}-${i}`} {...section} />
      ))}
    </>
  );
}
