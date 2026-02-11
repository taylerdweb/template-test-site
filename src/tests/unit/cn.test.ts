import { describe, it, expect } from "vitest";
import { cn } from "@/utils/cn";

describe("cn", () => {
  it("joins class names", () => {
    expect(cn("a", "b")).toBe("a b");
  });

  it("filters falsy values", () => {
    expect(cn("a", false, "b", null, undefined, 0, "c")).toBe("a b c");
  });

  it("handles conditional object", () => {
    expect(cn("base", { active: true, disabled: false })).toBe("base active");
  });
});
