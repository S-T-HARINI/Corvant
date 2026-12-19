import type { AnatomicalSystemId, AssetProvenance } from "./anatomy";

export type ScaleUnit = "cm" | "mm" | "µm" | "nm";

export interface MicroscopicLabel {
  id: string;
  name: string;
  description: string;
  position: [number, number, number];
}

export interface MicroscopicScaleLevel {
  id: string;
  levelIndex: number;
  title: string;
  subtitle: string;
  scaleLabel: string;
  approximateSize: string;
  unit: ScaleUnit;
  sceneKey: string;
  description: string;
  keyFeatures: string[];
  linkedSpecimenId?: string;
  labels: MicroscopicLabel[];
  provenance: AssetProvenance;
}

export interface MicroscopicChain {
  id: string;
  name: string;
  system: AnatomicalSystemId;
  colorHex: string;
  summary: string;
  originSpecimenId: string;
  levels: MicroscopicScaleLevel[];
}
