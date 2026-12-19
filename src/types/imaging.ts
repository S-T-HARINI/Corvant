import type { AnatomicalSystemId } from "./anatomy";

export type ImagingPlane = "axial" | "coronal" | "sagittal";

export interface SliceStructureRegion {
  id: string;
  label: string;
  specimenId?: string;
  system: AnatomicalSystemId;
  description: string;
  shape: "ellipse" | "circle" | "polygon" | "path";
  coords: {
    cx?: number;
    cy?: number;
    rx?: number;
    ry?: number;
    r?: number;
    points?: string;
    d?: string;
  };
  fillTone: string;
  labelX: number;
  labelY: number;
}

export interface SchematicSlicePlate {
  id: string;
  plane: ImagingPlane;
  sliceIndex: number;
  anatomicalLevel: string;
  bodyPositionNormalized: number; // 0 = inferior/left, 1 = superior/right
  title: string;
  summary: string;
  modalityStyle: "schematic_ct" | "schematic_mri";
  outerContourPath: string;
  secondaryContours: Array<{ d: string; fill: string; stroke?: string; opacity?: number }>;
  structures: SliceStructureRegion[];
}

export interface ExternalDatasetManifest {
  id: string;
  name: string;
  source: string;
  license: string;
  plane: ImagingPlane;
  sliceCount: number;
  modality: "CT" | "MRI" | "Cryosection" | "Schematic";
  containsPHI: false;
  notes: string;
}
