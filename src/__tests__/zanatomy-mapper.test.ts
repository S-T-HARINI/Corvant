import { describe, expect, it } from "vitest";
import {
  getZAnatomySystemForSpecimen,
  matchZAnatomyToSpecimenId,
  parseZAnatomyName,
} from "@/lib/assets/zanatomy-mapper";

describe("Z-Anatomy name parser and CORVANT specimen mapper", () => {
  it("parses laterality suffixes and prefixes cleanly", () => {
    expect(parseZAnatomyName("Femur.l")).toEqual({
      rawName: "Femur.l",
      label: "Femur",
      side: "Left",
      normalized: "femur",
    });
    expect(parseZAnatomyName("Sciatic nerve.r")).toEqual({
      rawName: "Sciatic nerve.r",
      label: "Sciatic nerve",
      side: "Right",
      normalized: "sciatic nerve",
    });
    expect(parseZAnatomyName("Left lobe of thymus").side).toBe("Left");
    expect(parseZAnatomyName("Sternum").side).toBe("Midline");
  });

  it("maps real Z-Anatomy mesh names to CORVANT specimen IDs", () => {
    expect(matchZAnatomyToSpecimenId("Femur.l")).toBe("femur");
    expect(matchZAnatomyToSpecimenId("Sciatic nerve.r")).toBe("sciatic-nerve");
    expect(matchZAnatomyToSpecimenId("Vagus nerve.l")).toBe("vagus-nerve");
    expect(matchZAnatomyToSpecimenId("Anterior interventricular artery")).toBe("coronary-arteries");
    expect(matchZAnatomyToSpecimenId("Medulla oblongata.l")).toBe("brainstem");
    expect(matchZAnatomyToSpecimenId("Right lobe of thymus")).toBe("thymus");
    expect(matchZAnatomyToSpecimenId("Brachial plexus.r")).toBe("brachial-plexus");
  });

  it("resolves source GLB URLs for macroscopic specimens and excludes microscopic units", () => {
    expect(getZAnatomySystemForSpecimen("nervous", "brain")?.url).toBe("/models/nervous.glb");
    expect(getZAnatomySystemForSpecimen("skeletal", "femur")?.url).toBe("/models/skeletal.glb");
    expect(getZAnatomySystemForSpecimen("cardiovascular", "heart")?.url).toBe("/models/cardiovascular.glb");
    expect(getZAnatomySystemForSpecimen("skeletal", "osteon")).toBeNull();
  });
});
