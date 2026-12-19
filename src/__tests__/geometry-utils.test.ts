import { describe, expect, it } from "vitest";
import { getEffectiveMaterialProps } from "@/lib/assets/geometry-utils";

describe("geometry-utils non-destructive highlight props", () => {
  it("applies cyan emissive highlight when selected without mutating base opacity", () => {
    const props = getEffectiveMaterialProps({
      baseColor: "#e2ddd0",
      opacity: 0.85,
      selected: true,
    });
    expect(props.emissive).toBe("#22d3ee");
    expect(props.emissiveIntensity).toBeGreaterThan(0);
    expect(props.opacity).toBeCloseTo(0.85);
    expect(props.transparent).toBe(true);
  });

  it("clamps opacity safely to visible minimum", () => {
    const props = getEffectiveMaterialProps({ baseColor: "#ffffff", opacity: 0 });
    expect(props.opacity).toBeGreaterThanOrEqual(0.04);
  });
});
