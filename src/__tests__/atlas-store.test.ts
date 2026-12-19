import { describe, expect, it } from "vitest";
import {
  createInitialAtlasState,
  isolateLayerReducer,
  setLayerOpacityReducer,
  toggleLayerHighlightReducer,
  toggleLayerVisibilityReducer,
} from "@/store/atlas-store";

describe("atlas-store reducers", () => {
  it("toggles layer visibility independently", () => {
    const initial = createInitialAtlasState();
    const next = toggleLayerVisibilityReducer(initial, 8);
    expect(next.layers[8].visible).toBe(!initial.layers[8].visible);
    expect(next.layers[5].visible).toBe(initial.layers[5].visible);
  });

  it("clamps opacity between 0.05 and 1.0", () => {
    const initial = createInitialAtlasState();
    expect(setLayerOpacityReducer(initial, 4, 2.5).layers[4].opacity).toBe(1);
    expect(setLayerOpacityReducer(initial, 4, -1).layers[4].opacity).toBe(0.05);
    expect(setLayerOpacityReducer(initial, 4, 0.42).layers[4].opacity).toBeCloseTo(0.42);
  });

  it("isolates a single layer and restores default visibility on second call", () => {
    const initial = createInitialAtlasState();
    const isolated = isolateLayerReducer(initial, 8);
    expect(isolated.layers[8].visible).toBe(true);
    expect(isolated.layers[8].isolated).toBe(true);
    expect(isolated.layers[7].visible).toBe(false);
    expect(isolated.dissectionMode).toBe("isolation");

    const restored = isolateLayerReducer(isolated, 8);
    expect(restored.layers[8].isolated).toBe(false);
    expect(restored.dissectionMode).toBe("normal");
  });

  it("toggles highlight state without altering visibility", () => {
    const initial = createInitialAtlasState();
    const hi = toggleLayerHighlightReducer(initial, 5);
    expect(hi.layers[5].highlighted).toBe(true);
    expect(hi.layers[5].visible).toBe(initial.layers[5].visible);
  });
});
