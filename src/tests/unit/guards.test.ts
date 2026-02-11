import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { guardSection } from "@/lib/cms/guards";
import type { SectionConfig } from "@/lib/cms/sectionTypes";

describe("guardSection", () => {
  let warn: ReturnType<typeof vi.spyOn>;
  let env: string | undefined;

  beforeEach(() => {
    warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    env = process.env.NODE_ENV;
    process.env.NODE_ENV = "development";
  });

  afterEach(() => {
    warn.mockRestore();
    process.env.NODE_ENV = env;
  });

  it("does not warn for valid hero section", () => {
    const config: SectionConfig = {
      type: "hero",
      props: {
        title: "Hello",
        layout: "centered",
      },
    };
    guardSection(config);
    expect(warn).not.toHaveBeenCalled();
  });

  it("warns when required field is missing (hero without title)", () => {
    const config = {
      type: "hero" as const,
      props: {
        layout: "centered" as const,
        title: "" as string,
      },
    };
    guardSection(config as SectionConfig);
    expect(warn).toHaveBeenCalled();
    const msg = String(warn.mock.calls[0][0]);
    expect(msg).toContain("Missing or empty required field");
    expect(msg).toContain("title");
  });

  it("warns when required array is empty (featuresGrid)", () => {
    const config = {
      type: "featuresGrid" as const,
      props: {
        features: [],
      },
    };
    guardSection(config);
    expect(warn).toHaveBeenCalled();
    expect(warn.mock.calls[0][0]).toContain("features");
  });
});
