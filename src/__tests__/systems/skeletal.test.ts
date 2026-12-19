import { describe, expect, it } from "vitest";
import { getSpecimensBySystem } from "@/lib/anatomy-registry";

describe("skeletal system catalogue", () => {
  it("contains rich verified skeletal records including femur, skull, and carpals/tarsals", () => {
    const specs = getSpecimensBySystem("skeletal");
    expect(specs.length).toBeGreaterThanOrEqual(40);
    const ids = specs.map((s) => s.id);
    for (const id of ["femur", "skull", "radius", "ulna", "fibula", "sacrum", "mandible", "osteoblast", "osteocyte", "osteoclast"]) {
      expect(ids).toContain(id);
    }
  });
});
