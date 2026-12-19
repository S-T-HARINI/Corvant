import { describe, expect, it } from "vitest";
import { getSpecimensBySystem } from "@/lib/anatomy-registry";

describe("nervous system catalogue", () => {
  it("contains verified CNS, cranial nerves, plexuses, and neuron records", () => {
    const specs = getSpecimensBySystem("nervous");
    expect(specs.length).toBeGreaterThanOrEqual(25);
    const ids = specs.map((s) => s.id);
    for (const id of ["brain", "spinal-cord", "cerebellum", "brainstem", "optic-nerve", "vagus-nerve", "median-nerve", "neuron"]) {
      expect(ids).toContain(id);
    }
  });
});
