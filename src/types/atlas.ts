import type { LayerNumber } from "./anatomy";

export type CameraPresetId =
  | "anterior"
  | "posterior"
  | "left_lateral"
  | "right_lateral"
  | "superior"
  | "inferior";

export type DissectionMode =
  | "normal"
  | "transparency"
  | "isolation"
  | "exploded"
  | "sectional"
  | "layer_transition"
  | "highlight";

export type ClippingAxis = "sagittal" | "coronal" | "transverse";

export interface LayerState {
  visible: boolean;
  opacity: number;
  highlighted: boolean;
  isolated: boolean;
}

export interface CameraTargetState {
  position: [number, number, number];
  target: [number, number, number];
  preset: CameraPresetId | null;
  revision: number;
}

export interface LayerPresetCombo {
  id: string;
  label: string;
  description: string;
  visibleLayers: LayerNumber[];
  opacityOverrides?: Partial<Record<LayerNumber, number>>;
}

export interface AtlasState {
  layers: Record<LayerNumber, LayerState>;
  selectedStructureId: string | null;
  selectedMeshName: string | null;
  hoveredStructureId: string | null;
  hoveredMeshName: string | null;
  isolatedStructureId: string | null;
  isolatedMeshName: string | null;
  dissectionMode: DissectionMode;
  explodeFactor: number;
  clippingAxis: ClippingAxis;
  clippingOffset: number;
  clippingInverted: boolean;
  layerTransitionValue: number;
  showLabels: boolean;
  isFullscreen: boolean;
  camera: CameraTargetState;
}
