import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const ERYTHROCYTE_SPECIMEN: AnatomicalEntity = {
  id: "erythrocyte",
  canonicalName: "Erythrocyte (Red Blood Cell)",
  latinName: "Erythrocytus",
  synonyms: ["red blood cell", "rbc"],
  system: "cardiovascular",
  bodyRegion: "microscopic",
  layerNumbers: [10],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Anucleate biconcave blood cell",
  location: "Circulating throughout intravascular compartment.",
  description: "Transports oxygen and CO2 bound to hemoglobin (~270 million molecules/cell); ~120-day lifespan.",
  structuralComposition: "Flexible biconcave disc lacking nucleus and mitochondria.",
  biologicalFunction: "Oxygen delivery and acid-base buffering.",
  internalAnatomy: "7.5 \u00b5m diameter squeezing through 4 \u00b5m capillaries.",
  relevantTissues: ["Blood formed element"],
  bloodSupply: null,
  innervation: null,
  modelAssetRef: { proceduralKey: "alveolus", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
  provenance: DEFAULT_PROCEDURAL_PROVENANCE,
  referenceIds: ["ross-histology-8", "guyton-14"],
  validationStatus: "peer_reviewed_content_illustrative_mesh",
  subdivisions: [],
  explorationFeatures: {
    atlasSelectable: false,
    has3DSpecimen: true,
    hasCrossSection: false,
    hasMicroscopicHierarchy: false,
  },
};
