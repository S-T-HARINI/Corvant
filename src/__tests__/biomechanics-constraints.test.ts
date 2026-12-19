import { describe, expect, it } from "vitest";
import { BIOMECHANICS_JOINTS, clampJointAngle } from "@/data/biomechanics-joints";

describe("biomechanics ROM constraints", () => {
  it("clamps impossible flexion/extension angles strictly within physiological range", () => {
    expect(clampJointAngle(-30, 0, 145)).toBe(0);
    expect(clampJointAngle(220, 0, 145)).toBe(145);
    expect(clampJointAngle(90, 0, 145)).toBe(90);
  });

  it("defines valid min < default < max bounds across all joint rigs", () => {
    expect(BIOMECHANICS_JOINTS.length).toBeGreaterThanOrEqual(3);
    for (const joint of BIOMECHANICS_JOINTS) {
      for (const axis of joint.axes) {
        expect(axis.minDegrees).toBeLessThan(axis.maxDegrees);
        expect(axis.defaultDegrees).toBeGreaterThanOrEqual(axis.minDegrees);
        expect(axis.defaultDegrees).toBeLessThanOrEqual(axis.maxDegrees);
        expect(axis.agonistMuscles.length).toBeGreaterThan(0);
        expect(axis.antagonistMuscles.length).toBeGreaterThan(0);
      }
    }
  });
});
