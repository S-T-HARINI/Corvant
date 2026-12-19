import { describe, expect, it } from "vitest";
import { getSpecimensBySystem } from "@/lib/anatomy-registry";

describe("lymphatic system catalogue", () => {
  it("contains spleen, thymus, lymph node, thoracic duct, bone marrow, and leukocyte", () => {
    const specs = getSpecimensBySystem("lymphatic");
    expect(specs.length).toBeGreaterThanOrEqual(6);
    const ids = specs.map((s) => s.id);
    for (const id of ["spleen", "thymus", "lymph-node", "thoracic-duct", "bone-marrow", "leukocyte"]) {
      expect(ids).toContain(id);
    }
  });
});
