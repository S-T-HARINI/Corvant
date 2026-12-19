import type { AnatomicalSystemId, LayerNumber } from "./anatomy";

export interface TourStop {
  id: string;
  title: string;
  description: string;
  specimenId?: string;
  focusLayers?: LayerNumber[];
  keyTakeaway: string;
}

export interface GuidedTour {
  id: string;
  title: string;
  subtitle: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  estimatedMinutes: number;
  system: AnatomicalSystemId;
  stops: TourStop[];
}

export interface LearningPathway {
  id: string;
  title: string;
  description: string;
  level: "Foundations" | "Systems" | "Microscopic" | "Clinical";
  modulesCount: number;
  estimatedMinutes: number;
  linkedHref: string;
  systemColor: string;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  system: AnatomicalSystemId;
  specimenId?: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
}

export interface GlossaryTerm {
  id: string;
  term: string;
  pronunciation?: string;
  category: "Direction" | "Plane" | "Movement" | "Tissue" | "Osteology" | "General";
  definition: string;
  example?: string;
}

export interface DissectionExercise {
  id: string;
  title: string;
  objective: string;
  steps: string[];
  targetLayers: LayerNumber[];
  targetSpecimenId: string;
  verificationHint: string;
}

export interface LearningProgress {
  completedTourIds: string[];
  completedExerciseIds: string[];
  quizBestScores: Record<string, { score: number; total: number; date: string }>;
  totalQuestionsAnswered: number;
}
