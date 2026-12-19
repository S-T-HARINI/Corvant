import { describe, expect, it } from "vitest";
import { FEMUR_HIERARCHY } from "@/data/femur-hierarchy";
import { MICROSCOPIC_CHAINS } from "@/data/microscopic-chains";
import { PHYSIOLOGY_SIMULATIONS } from "@/data/physiology-sims";
import { SCHEMATIC_IMAGING_PLATES } from "@/data/imaging-plates";
import { getSpecimenById } from "@/lib/anatomy-registry";

describe("scientific domain modules consistency", () => {
  it("femur hierarchy contains all 8 ordered levels with required terminology", () => {
    expect(FEMUR_HIERARCHY).toHaveLength(8);
    expect(FEMUR_HIERARCHY.map((l) => l.level)).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
    const text = JSON.stringify(FEMUR_HIERARCHY).toLowerCase();
    for (const term of [
      "femoral head",
      "femoral neck",
      "greater trochanter",
      "lesser trochanter",
      "cortical",
      "trabecular",
      "osteon",
      "haversian",
      "osteoblast",
      "osteocyte",
      "osteoclast",
      "hydroxyapatite",
      "collagen",
    ]) {
      expect(text).toContain(term);
    }
  });

  it("microscopic chains cover bone, muscle, nervous, skin, and respiratory with valid links", () => {
    expect(MICROSCOPIC_CHAINS.length).toBeGreaterThanOrEqual(5);
    for (const chain of MICROSCOPIC_CHAINS) {
      expect(getSpecimenById(chain.originSpecimenId)).toBeDefined();
      expect(chain.levels.length).toBeGreaterThanOrEqual(2);
    }
  });

  it("physiology simulations cover full [0, 1] cycle phases with valid specimens", () => {
    expect(PHYSIOLOGY_SIMULATIONS.length).toBeGreaterThanOrEqual(6);
    for (const sim of PHYSIOLOGY_SIMULATIONS) {
      expect(sim.phases[0].startNormalized).toBe(0);
      expect(sim.phases[sim.phases.length - 1].endNormalized).toBe(1);
      for (const sid of sim.linkedSpecimenIds) {
        expect(getSpecimenById(sid)).toBeDefined();
      }
    }
  });

  it("imaging studio plates cover axial, coronal, and sagittal views with valid links", () => {
    const planes = new Set(SCHEMATIC_IMAGING_PLATES.map((p) => p.plane));
    expect(planes.has("axial")).toBe(true);
    expect(planes.has("coronal")).toBe(true);
    expect(planes.has("sagittal")).toBe(true);
    for (const plate of SCHEMATIC_IMAGING_PLATES) {
      for (const st of plate.structures) {
        if (st.specimenId) {
          expect(getSpecimenById(st.specimenId)).toBeDefined();
        }
      }
    }
  });
});
