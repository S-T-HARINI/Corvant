import { describe, expect, it } from "vitest";
import { answerWithDeterministicKB } from "@/lib/assistant-engine";

describe("contextual AI assistant deterministic KB", () => {
  it("answers femur function questions with grounded references and disclaimer", () => {
    const res = answerWithDeterministicKB("What is the function of the femur?");
    expect(res.mode).toBe("deterministic_kb");
    expect(res.answer.toLowerCase()).toContain("femur");
    expect(res.citations.length).toBeGreaterThan(0);
    expect(res.relatedSpecimenIds).toContain("femur");
    expect(res.disclaimer.toLowerCase()).toContain("not a medical diagnosis");
  });

  it("answers compact bone questions with osteon grounding", () => {
    const res = answerWithDeterministicKB("What is compact bone?");
    expect(res.answer.toLowerCase()).toContain("osteon");
    expect(res.relatedSpecimenIds).toContain("osteon");
  });

  it("answers heart pump questions", () => {
    const res = answerWithDeterministicKB("How does the heart pump blood?");
    expect(res.answer.toLowerCase()).toContain("systole");
    expect(res.answer.toLowerCase()).toContain("diastole");
    expect(res.relatedSpecimenIds).toContain("heart");
  });

  it("explains lung and diaphragm relationship", () => {
    const res = answerWithDeterministicKB("What is the relationship between the lungs and diaphragm?");
    expect(res.answer.toLowerCase()).toContain("phrenic");
    expect(res.relatedSpecimenIds).toContain("lungs");
    expect(res.relatedSpecimenIds).toContain("diaphragm");
  });

  it("uses active context when question omits specimen name", () => {
    const res = answerWithDeterministicKB("What is its blood supply?", {
      selectedSpecimenId: "kidney",
      selectedSpecimenName: "Kidney",
      activeSystem: "urinary",
    });
    expect(res.answer.toLowerCase()).toContain("renal arter");
  });
});
