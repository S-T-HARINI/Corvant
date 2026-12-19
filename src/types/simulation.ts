import type { AnatomicalSystemId } from "./anatomy";

export interface SimulationPhase {
  id: string;
  name: string;
  startNormalized: number;
  endNormalized: number;
  description: string;
  keyMechanism: string;
  colorHex: string;
}

export interface PhysiologySimulation {
  id: string;
  title: string;
  subtitle: string;
  system: AnatomicalSystemId;
  sceneKey:
    | "cardiac_cycle"
    | "breathing_mechanics"
    | "muscle_contraction"
    | "neural_impulse"
    | "blood_circulation"
    | "kidney_filtration";
  cycleDurationSeconds: number;
  summary: string;
  educationalDisclaimer: string;
  waveformLabel: string;
  waveformUnit: string;
  linkedSpecimenIds: string[];
  phases: SimulationPhase[];
}

export type MovementPlane = "sagittal" | "coronal" | "transverse";

export interface JointAxisConfig {
  id: string;
  label: string;
  movementName: string;
  positiveLabel: string;
  negativeLabel: string;
  plane: MovementPlane;
  minDegrees: number;
  maxDegrees: number;
  defaultDegrees: number;
  agonistMuscles: string[];
  antagonistMuscles: string[];
}

export interface BiomechanicsJoint {
  id: string;
  name: string;
  jointType: string;
  linkedSpecimenId: string;
  summary: string;
  simplifiedModelNote: string;
  axes: JointAxisConfig[];
  bonesInvolved: string[];
  ligamentsHighlighted: string[];
}
