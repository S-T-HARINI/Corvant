export type AnatomicalSystemId =
  | "skeletal"
  | "muscular"
  | "nervous"
  | "cardiovascular"
  | "respiratory"
  | "digestive"
  | "urinary"
  | "endocrine"
  | "lymphatic"
  | "reproductive"
  | "integumentary";

export type BodyRegion =
  | "head_neck"
  | "thorax"
  | "abdomen"
  | "pelvis"
  | "upper_limb"
  | "lower_limb"
  | "back"
  | "systemic"
  | "microscopic";

export type LayerNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

export type AssetProvenanceKind =
  | "illustrative_procedural"
  | "authored_mesh"
  | "licensed_dataset"
  | "segmented_medical_imaging";

export type ValidationStatus =
  | "illustrative_unvalidated"
  | "peer_reviewed_content_illustrative_mesh"
  | "validated_scientific_dataset";

export interface AssetProvenance {
  kind: AssetProvenanceKind;
  source: string;
  license: string;
  notes: string;
  validated: boolean;
}

export interface ScientificReference {
  id: string;
  title: string;
  authorsOrOrganization: string;
  editionOrYear: string;
  publisher?: string;
  sectionHint?: string;
  url?: string;
}

export interface SpecimenSubdivision {
  id: string;
  name: string;
  latinName?: string;
  description: string;
  focusTarget: [number, number, number];
  cameraOffset?: [number, number, number];
}

export interface AnatomicalEntity {
  id: string;
  canonicalName: string;
  latinName?: string;
  synonyms: string[];
  system: AnatomicalSystemId;
  secondarySystems?: AnatomicalSystemId[];
  bodyRegion: BodyRegion;
  layerNumbers: LayerNumber[];
  parentStructureId: string | null;
  childStructureIds: string[];
  classification: string;
  location: string;
  description: string;
  structuralComposition: string;
  biologicalFunction: string;
  internalAnatomy: string;
  relevantTissues: string[];
  bloodSupply: string | null;
  innervation: string | null;
  microscopicChainId?: string;
  microscopicSummary?: string;
  modelAssetRef: {
    glbPath?: string;
    proceduralKey: string;
    defaultCameraPosition?: [number, number, number];
    defaultTarget?: [number, number, number];
    supportsCrossSection?: boolean;
  };
  provenance: AssetProvenance;
  referenceIds: string[];
  validationStatus: ValidationStatus;
  subdivisions: SpecimenSubdivision[];
  featured?: boolean;
  explorationFeatures: {
    atlasSelectable: boolean;
    has3DSpecimen: boolean;
    hasCrossSection: boolean;
    hasMicroscopicHierarchy: boolean;
  };
}

export interface AnatomicalSystemMeta {
  id: AnatomicalSystemId;
  slug: string;
  name: string;
  shortName: string;
  description: string;
  primaryFunctions: string[];
  majorStructures: string[];
  colorHex: string;
  accentClass: string;
  linkedLayerNumbers: LayerNumber[];
  overviewClinicalNote: string;
  referenceIds: string[];
}

export interface AnatomicalLayerMeta {
  number: LayerNumber;
  id: string;
  code: string;
  name: string;
  shortName: string;
  description: string;
  colorHex: string;
  defaultVisible: boolean;
  defaultOpacity: number;
  explodeVector: [number, number, number];
  structureIds: string[];
  provenanceKind: AssetProvenanceKind;
  availability: "implemented_procedural" | "implemented_markers";
}
