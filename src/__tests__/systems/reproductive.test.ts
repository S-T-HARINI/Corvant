import { describe, expect, it } from "vitest";
import { getSpecimensBySystem } from "@/lib/anatomy-registry";

describe("reproductive system catalogue", () => {
  it("contains male and female reproductive overview records", () => {
    const specs = getSpecimensBySystem("reproductive");
    expect(specs.length).toBeGreaterThanOrEqual(2);
    const ids = specs.map((s) => s.id);
    expect(ids).toContain("male-reproductive");
    expect(ids).toContain("female-reproductive");
  });
});
