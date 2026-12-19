import { describe, expect, it } from "vitest";
import {
  DEFAULT_PROCEDURAL_PROVENANCE,
  resolveSpecimenAsset,
} from "@/lib/assets/asset-registry";

describe("asset-registry provenance resolution", () => {
  it("falls back cleanly to illustrative procedural provenance", () => {
    const asset = resolveSpecimenAsset("femur", "skeletal", "femur-detailed");
    expect(asset.specimenId).toBe("femur");
    expect(asset.provenance.kind).toBe("illustrative_procedural");
    expect(asset.provenance.validated).toBe(false);
    expect(DEFAULT_PROCEDURAL_PROVENANCE.source).toContain("CORVANT");
  });
});
