import { describe, expect, it } from "vitest";
import { getSpecimensBySystem } from "@/lib/anatomy-registry";

describe("respiratory system catalogue", () => {
  it("contains conducting airways, pleura, lungs, and alveolus", () => {
    const specs = getSpecimensBySystem("respiratory");
    expect(specs.length).toBeGreaterThanOrEqual(9);
    const ids = specs.map((s) => s.id);
    for (const id of ["lungs", "trachea", "larynx", "pharynx", "pleura", "alveolus"]) {
      expect(ids).toContain(id);
    }
  });
});
