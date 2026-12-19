import type { LearningProgress } from "@/types/learning";

const STORAGE_KEY = "corvant_learning_progress_v1";

export function getDefaultLearningProgress(): LearningProgress {
  return {
    completedTourIds: [],
    completedExerciseIds: [],
    quizBestScores: {},
    totalQuestionsAnswered: 0,
  };
}

export function loadLearningProgress(): LearningProgress {
  if (typeof window === "undefined") return getDefaultLearningProgress();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultLearningProgress();
    const parsed = JSON.parse(raw) as Partial<LearningProgress>;
    return {
      completedTourIds: Array.isArray(parsed.completedTourIds) ? parsed.completedTourIds : [],
      completedExerciseIds: Array.isArray(parsed.completedExerciseIds) ? parsed.completedExerciseIds : [],
      quizBestScores: parsed.quizBestScores ?? {},
      totalQuestionsAnswered: Number(parsed.totalQuestionsAnswered ?? 0),
    };
  } catch {
    return getDefaultLearningProgress();
  }
}

export function saveLearningProgress(progress: LearningProgress): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function recordQuizResult(
  quizId: string,
  score: number,
  total: number
): LearningProgress {
  const current = loadLearningProgress();
  const prevBest = current.quizBestScores[quizId]?.score ?? -1;
  const next: LearningProgress = {
    ...current,
    totalQuestionsAnswered: current.totalQuestionsAnswered + total,
    quizBestScores: {
      ...current.quizBestScores,
      [quizId]:
        score >= prevBest
          ? { score, total, date: new Date().toISOString().slice(0, 10) }
          : current.quizBestScores[quizId],
    },
  };
  saveLearningProgress(next);
  return next;
}

export function markTourCompleted(tourId: string): LearningProgress {
  const current = loadLearningProgress();
  if (current.completedTourIds.includes(tourId)) return current;
  const next = {
    ...current,
    completedTourIds: [...current.completedTourIds, tourId],
  };
  saveLearningProgress(next);
  return next;
}

export function markExerciseCompleted(exerciseId: string): LearningProgress {
  const current = loadLearningProgress();
  if (current.completedExerciseIds.includes(exerciseId)) return current;
  const next = {
    ...current,
    completedExerciseIds: [...current.completedExerciseIds, exerciseId],
  };
  saveLearningProgress(next);
  return next;
}
