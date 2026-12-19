import { describe, expect, it } from "vitest";
import { getSpecimensBySystem } from "@/lib/anatomy-registry";

describe("endocrine system catalogue", () => {
  it("contains pituitary, thyroid, parathyroid, adrenal, pineal, and islets", () => {
    const specs = getSpecimensBySystem("endocrine");
    expect(specs.length).toBeGreaterThanOrEqual(6);
    const ids = specs.map((s) => s.id);
    for (const id of ["pituitary-gland", "thyroid-gland", "parathyroid-glands", "adrenal-gland", "pineal-gland", "islets-of-langerhans"]) {
      expect(ids).toContain(id);
    }
  });
});
