import { describe, expect, it, beforeEach } from "vitest";
import {
  loadLearningProgress,
  markExerciseCompleted,
  markTourCompleted,
  recordQuizResult,
} from "@/lib/learning-storage";

describe("learning-storage persistence", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("tracks completed tours, exercises, and best quiz scores", () => {
    markTourCompleted("tour-femur-to-cell");
    markExerciseCompleted("ex-femur-cutaway");
    recordQuizResult("core-anatomy-quiz", 7, 10);
    recordQuizResult("core-anatomy-quiz", 5, 10); // lower score should not overwrite best
    const p = loadLearningProgress();
    expect(p.completedTourIds).toContain("tour-femur-to-cell");
    expect(p.completedExerciseIds).toContain("ex-femur-cutaway");
    expect(p.quizBestScores["core-anatomy-quiz"]?.score).toBe(7);
    expect(p.totalQuestionsAnswered).toBe(20);
  });
});
