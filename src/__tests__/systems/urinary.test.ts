import { describe, expect, it } from "vitest";
import { getSpecimensBySystem } from "@/lib/anatomy-registry";

describe("urinary system catalogue", () => {
  it("contains kidney, renal cortex, nephron, ureter, bladder, and urethra", () => {
    const specs = getSpecimensBySystem("urinary");
    expect(specs.length).toBeGreaterThanOrEqual(6);
    const ids = specs.map((s) => s.id);
    for (const id of ["kidney", "renal-cortex", "nephron", "ureter", "urinary-bladder", "urethra"]) {
      expect(ids).toContain(id);
    }
  });
});
