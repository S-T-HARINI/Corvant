import { describe, expect, it } from "vitest";
import { getSpecimensBySystem } from "@/lib/anatomy-registry";

describe("integumentary system catalogue", () => {
  it("contains skin, appendages, receptors, keratinocyte, and melanocyte", () => {
    const specs = getSpecimensBySystem("integumentary");
    expect(specs.length).toBeGreaterThanOrEqual(7);
    const ids = specs.map((s) => s.id);
    for (const id of ["skin", "sensory-receptors", "hair-follicle", "nail-unit", "sweat-gland", "keratinocyte", "melanocyte"]) {
      expect(ids).toContain(id);
    }
  });
});
