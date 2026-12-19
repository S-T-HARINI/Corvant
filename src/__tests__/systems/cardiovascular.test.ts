import { describe, expect, it } from "vitest";
import { getSpecimensBySystem } from "@/lib/anatomy-registry";

describe("cardiovascular system catalogue", () => {
  it("contains heart, great vessels, circle of Willis, and blood elements", () => {
    const specs = getSpecimensBySystem("cardiovascular");
    expect(specs.length).toBeGreaterThanOrEqual(18);
    const ids = specs.map((s) => s.id);
    for (const id of ["heart", "aorta", "coronary-arteries", "circle-of-willis", "erythrocyte", "platelet"]) {
      expect(ids).toContain(id);
    }
  });
});
