import { describe, expect, it } from "vitest";
import { cn } from "@/lib/cn";

describe("cn utility", () => {
  it("filters falsy values and joins truthy class names", () => {
    expect(cn("base", false && "skip", null, undefined, "active")).toBe("base active");
  });
});
