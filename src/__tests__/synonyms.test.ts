import { describe, expect, it } from "vitest";
import { ANATOMICAL_SYNONYMS } from "@/data/synonyms";
import { getSpecimenById } from "@/lib/anatomy-registry";

describe("anatomical synonyms integrity", () => {
  it("every synonym target maps to a real specimen ID in the registry", () => {
    const entries = Object.entries(ANATOMICAL_SYNONYMS);
    expect(entries.length).toBeGreaterThanOrEqual(40);
    for (const [synonym, targetId] of entries) {
      expect(getSpecimenById(targetId), `synonym "${synonym}" -> "${targetId}" missing`).toBeDefined();
    }
  });
});
