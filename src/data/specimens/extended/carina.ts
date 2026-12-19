import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const CARINA_SPECIMEN: AnatomicalEntity = {
  id: "carina",
  canonicalName: "Carina of Trachea",
  latinName: "Carina tracheae",
  synonyms: ["tracheal split"],
  system: "respiratory",
  bodyRegion: "thorax",
  layerNumbers: [7],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Cartilaginous airway bifurcation ridge",
  location: "T4\u2013T5 sternal angle level where trachea divides.",
  description: "Exceptionally sensitive vagal cough-reflex ridge directing airflow into right (wider/more vertical) and left main bronchi.",
  structuralComposition: "Keel-shaped hyaline cartilage ridge.",
  biologicalFunction: "Airflow splitting and powerful protective cough reflex.",
  internalAnatomy: "High density of irritant sensory nerve endings.",
  relevantTissues: ["Hyaline cartilage", "Ciliated respiratory mucosa"],
  bloodSupply: "Bronchial arteries.",
  innervation: "Vagus nerve (CN X).",
  modelAssetRef: { proceduralKey: "lungs-detailed", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
  provenance: DEFAULT_PROCEDURAL_PROVENANCE,
  referenceIds: ["ta2-fipat", "openstax-ap2e"],
  validationStatus: "peer_reviewed_content_illustrative_mesh",
  subdivisions: [],
  explorationFeatures: {
    atlasSelectable: false,
    has3DSpecimen: true,
    hasCrossSection: false,
    hasMicroscopicHierarchy: false,
  },
};
