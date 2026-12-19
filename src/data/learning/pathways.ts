import type { LearningPathway } from "@/types/learning";

export const LEARNING_PATHWAYS: LearningPathway[] = [
  {
    id: "path-foundations",
    title: "Anatomical Foundations",
    description: "Master anatomical position, planes, directional terminology, and the 10-layer human atlas stack.",
    level: "Foundations",
    modulesCount: 4,
    estimatedMinutes: 20,
    linkedHref: "/atlas",
    systemColor: "#22d3ee",
  },
  {
    id: "path-femur-deep",
    title: "Deep Osteology: The Femur",
    description: "Step through all 8 structural scales from full skeleton and bone landmarks to hydroxyapatite nanocrystals.",
    level: "Microscopic",
    modulesCount: 8,
    estimatedMinutes: 25,
    linkedHref: "/specimens/femur",
    systemColor: "#e2ddd0",
  },
  {
    id: "path-cardiopulmonary",
    title: "Cardiopulmonary Physiology",
    description: "Connect heart chambers, aortic recoil, diaphragm mechanics, and alveolar diffusion through live animations.",
    level: "Systems",
    modulesCount: 5,
    estimatedMinutes: 18,
    linkedHref: "/labs/physiology",
    systemColor: "#dc4a4a",
  },
  {
    id: "path-biomechanics",
    title: "Applied Joint Biomechanics",
    description: "Study flexion, extension, abduction, agonist-antagonist muscles, and anatomical range-of-motion limits.",
    level: "Clinical",
    modulesCount: 3,
    estimatedMinutes: 15,
    linkedHref: "/labs/biomechanics",
    systemColor: "#14b8a6",
  },
];
