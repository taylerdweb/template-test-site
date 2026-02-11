import { RenderSection } from "@/lib/cms/renderSection";
import { contactPage } from "@/lib/cms/demoPages";

export default function ContactPage() {
  return (
    <>
      {contactPage.map((section, i) => (
        <RenderSection key={`${section.type}-${i}`} {...section} />
      ))}
    </>
  );
}
