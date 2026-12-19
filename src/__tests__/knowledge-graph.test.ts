import { describe, expect, it } from "vitest";
import {
  buildKnowledgeGraphSubgraph,
  getRelationshipsForSpecimen,
  validateRelationshipLinks,
} from "@/lib/knowledge-graph";

describe("anatomical knowledge graph", () => {
  it("contains zero broken sources, zero broken targets, and zero self-loops", () => {
    const report = validateRelationshipLinks();
    expect(report.total).toBeGreaterThanOrEqual(45);
    expect(report.brokenSources).toEqual([]);
    expect(report.brokenTargets).toEqual([]);
    expect(report.selfLoops).toEqual([]);
  });

  it("connects the femur to hip joint, pelvis, quadriceps, knee joint, and osteon", () => {
    const rels = getRelationshipsForSpecimen("femur");
    const ids = rels.map((r) => r.otherSpecimenId);
    expect(ids).toContain("hip-joint");
    expect(ids).toContain("pelvis");
    expect(ids).toContain("quadriceps-femoris");
    expect(ids).toContain("knee-joint");
    expect(ids).toContain("osteon");
  });

  it("builds a cycle-safe subgraph centered on heart", () => {
    const sub = buildKnowledgeGraphSubgraph("heart", 2);
    expect(sub.centerId).toBe("heart");
    expect(sub.nodes.some((n) => n.id === "heart" && n.isCenter)).toBe(true);
    expect(sub.nodes.some((n) => n.id === "aorta")).toBe(true);
    expect(sub.edges.length).toBeGreaterThan(2);
  });
});
