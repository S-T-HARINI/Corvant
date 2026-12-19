import { describe, expect, it } from "vitest";
import { ANATOMICAL_LANDMARKS_Y, HUMAN_HEIGHT_M } from "@/lib/assets/coordinate-system";

describe("shared metric anatomical coordinate system", () => {
  it("orders vertical anatomical landmarks monotonically from ground to crown", () => {
    expect(ANATOMICAL_LANDMARKS_Y.ground).toBe(0);
    expect(ANATOMICAL_LANDMARKS_Y.ankle).toBeLessThan(ANATOMICAL_LANDMARKS_Y.knee);
    expect(ANATOMICAL_LANDMARKS_Y.knee).toBeLessThan(ANATOMICAL_LANDMARKS_Y.hipJoint);
    expect(ANATOMICAL_LANDMARKS_Y.hipJoint).toBeLessThan(ANATOMICAL_LANDMARKS_Y.umbilicus);
    expect(ANATOMICAL_LANDMARKS_Y.umbilicus).toBeLessThan(ANATOMICAL_LANDMARKS_Y.shoulderJoint);
    expect(ANATOMICAL_LANDMARKS_Y.shoulderJoint).toBeLessThan(ANATOMICAL_LANDMARKS_Y.eyeLine);
    expect(ANATOMICAL_LANDMARKS_Y.eyeLine).toBeLessThan(ANATOMICAL_LANDMARKS_Y.crown);
    expect(ANATOMICAL_LANDMARKS_Y.crown).toBe(HUMAN_HEIGHT_M);
  });
});
