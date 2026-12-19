import { describe, expect, it } from "vitest";
import { ANATOMICAL_LAYERS, LAYER_PRESET_COMBOS } from "@/data/layers";

describe("10-layer atlas stack metadata", () => {
  it("defines exactly 10 ordered layers with valid defaults and explode vectors", () => {
    expect(ANATOMICAL_LAYERS).toHaveLength(10);
    expect(ANATOMICAL_LAYERS.map((l) => l.number)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    for (const layer of ANATOMICAL_LAYERS) {
      expect(layer.defaultOpacity).toBeGreaterThan(0);
      expect(layer.defaultOpacity).toBeLessThanOrEqual(1);
      expect(layer.explodeVector).toHaveLength(3);
    }
  });

  it("defines valid layer preset combos referencing only layers 1-10", () => {
    expect(LAYER_PRESET_COMBOS.length).toBeGreaterThanOrEqual(4);
    for (const combo of LAYER_PRESET_COMBOS) {
      for (const n of combo.visibleLayers) {
        expect(n).toBeGreaterThanOrEqual(1);
        expect(n).toBeLessThanOrEqual(10);
      }
    }
  });
});
