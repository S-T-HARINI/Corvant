import { describe, expect, it } from "vitest";
import {
  getAllSpecimens,
  getSpecimenById,
  getSpecimenCountBySystem,
  validateSpecimenIntegrity,
} from "@/lib/anatomy-registry";
import { ANATOMICAL_SYSTEMS } from "@/data/systems";
import { SCIENTIFIC_REFERENCES } from "@/data/references";

describe("anatomy-registry integrity", () => {
  it("contains zero duplicate specimen IDs and zero broken parent/child links", () => {
    const report = validateSpecimenIntegrity();
    expect(report.total).toBeGreaterThanOrEqual(50);
    expect(report.duplicateIds).toEqual([]);
    expect(report.brokenParentIds).toEqual([]);
    expect(report.brokenChildIds).toEqual([]);
  });

  it("populates all 11 major anatomical systems with verified specimens", () => {
    const counts = getSpecimenCountBySystem();
    expect(ANATOMICAL_SYSTEMS).toHaveLength(11);
    for (const sys of ANATOMICAL_SYSTEMS) {
      expect(counts[sys.id]).toBeGreaterThan(0);
    }
  });

  it("every specimen referenceId resolves to a real standard anatomical reference", () => {
    for (const spec of getAllSpecimens()) {
      expect(spec.referenceIds.length).toBeGreaterThan(0);
      for (const refId of spec.referenceIds) {
        expect(SCIENTIFIC_REFERENCES[refId]).toBeDefined();
      }
    }
  });

  it("labels all built-in procedural specimens as illustrative and unvalidated", () => {
    for (const spec of getAllSpecimens()) {
      if (spec.provenance.kind === "illustrative_procedural") {
        expect(spec.provenance.validated).toBe(false);
      }
    }
  });

  it("retrieves key reference specimens accurately", () => {
    expect(getSpecimenById("femur")?.canonicalName).toBe("Femur");
    expect(getSpecimenById("heart")?.system).toBe("cardiovascular");
    expect(getSpecimenById("brain")?.system).toBe("nervous");
    expect(getSpecimenById("nonexistent-structure")).toBeUndefined();
  });
});
