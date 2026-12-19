import { describe, expect, it } from "vitest";
import { searchAnatomy } from "@/lib/search-engine";

describe("intelligent anatomical search", () => {
  it("resolves required common-name synonyms correctly", () => {
    expect(searchAnatomy("thigh bone").results[0]?.id).toBe("femur");
    expect(searchAnatomy("collarbone").results[0]?.id).toBe("clavicle");
    expect(searchAnatomy("shoulder blade").results[0]?.id).toBe("scapula");
    expect(searchAnatomy("windpipe").results[0]?.id).toBe("trachea");
    expect(searchAnatomy("kneecap").results[0]?.id).toBe("patella");
    expect(searchAnatomy("breastbone").results[0]?.id).toBe("rib-cage");
  });

  it("finds scientific names and categories cleanly", () => {
    const res = searchAnatomy("os femoris");
    expect(res.byCategory.specimens.some((s) => s.id === "femur")).toBe(true);
    const sysRes = searchAnatomy("cardiovascular");
    expect(sysRes.byCategory.systems.some((s) => s.id === "sys-cardiovascular")).toBe(true);
  });

  it("returns empty results for blank queries", () => {
    expect(searchAnatomy("   ").results).toEqual([]);
  });
});
