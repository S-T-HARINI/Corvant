import { describe, expect, it } from "vitest";
import { QUIZ_QUESTIONS } from "@/data/learning/quizzes";
import { GUIDED_TOURS } from "@/data/learning/tours";
import { DISSECTION_EXERCISES } from "@/data/learning/exercises";
import { GLOSSARY_TERMS } from "@/data/learning/glossary";
import { getSpecimenById } from "@/lib/anatomy-registry";

describe("learning center content integrity", () => {
  it("every quiz question has valid answer bounds and real specimen link", () => {
    expect(QUIZ_QUESTIONS.length).toBeGreaterThanOrEqual(10);
    for (const q of QUIZ_QUESTIONS) {
      expect(q.options.length).toBeGreaterThanOrEqual(4);
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThan(q.options.length);
      if (q.specimenId) {
        expect(getSpecimenById(q.specimenId)).toBeDefined();
      }
    }
  });

  it("guided tours and dissection exercises link to real specimens", () => {
    for (const tour of GUIDED_TOURS) {
      for (const stop of tour.stops) {
        if (stop.specimenId) {
          expect(getSpecimenById(stop.specimenId)).toBeDefined();
        }
      }
    }
    for (const ex of DISSECTION_EXERCISES) {
      expect(getSpecimenById(ex.targetSpecimenId)).toBeDefined();
    }
  });

  it("glossary contains unique terms with definitions", () => {
    const terms = new Set(GLOSSARY_TERMS.map((g) => g.term));
    expect(terms.size).toBe(GLOSSARY_TERMS.length);
    for (const g of GLOSSARY_TERMS) {
      expect(g.definition.length).toBeGreaterThan(10);
    }
  });
});
