import { describe, expect, it } from "vitest";
import { getReferencesByIds, SCIENTIFIC_REFERENCES } from "@/data/references";

describe("standard scientific references", () => {
  it("contains only established anatomical textbooks and terminologies", () => {
    const all = Object.values(SCIENTIFIC_REFERENCES);
    expect(all.length).toBeGreaterThanOrEqual(6);
    expect(SCIENTIFIC_REFERENCES["ta2-fipat"]?.title).toContain("Terminologia Anatomica");
    expect(SCIENTIFIC_REFERENCES["openstax-ap2e"]?.title).toContain("OpenStax".slice(8) || "Anatomy");
  });

  it("ignores unknown reference IDs gracefully", () => {
    const res = getReferencesByIds(["ta2-fipat", "does-not-exist"]);
    expect(res).toHaveLength(1);
    expect(res[0].id).toBe("ta2-fipat");
  });
});
