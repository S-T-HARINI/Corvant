import { describe, expect, it } from "vitest";
import { getSpecimensBySystem } from "@/lib/anatomy-registry";

describe("digestive system catalogue", () => {
  it("contains GI tract segments, accessory glands, and hepatocyte", () => {
    const specs = getSpecimensBySystem("digestive");
    expect(specs.length).toBeGreaterThanOrEqual(14);
    const ids = specs.map((s) => s.id);
    for (const id of ["liver", "stomach", "duodenum", "jejunum", "ileum", "appendix", "hepatocyte"]) {
      expect(ids).toContain(id);
    }
  });
});
