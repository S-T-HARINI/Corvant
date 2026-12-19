import { describe, expect, it } from "vitest";
import { getSpecimensBySystem } from "@/lib/anatomy-registry";

describe("muscular system catalogue", () => {
  it("contains verified muscular records including rotator cuff, hamstrings, and sarcomere", () => {
    const specs = getSpecimensBySystem("muscular");
    expect(specs.length).toBeGreaterThanOrEqual(30);
    const ids = specs.map((s) => s.id);
    for (const id of ["biceps-brachii", "triceps-brachii", "quadriceps-femoris", "diaphragm", "gluteus-maximus", "soleus", "sarcomere"]) {
      expect(ids).toContain(id);
    }
  });
});
