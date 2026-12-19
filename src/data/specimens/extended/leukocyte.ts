import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const LEUKOCYTE_SPECIMEN: AnatomicalEntity = {
  id: "leukocyte",
  canonicalName: "Leukocyte (White Blood Cell)",
  latinName: "Leucocytus",
  synonyms: ["white blood cell", "wbc"],
  system: "lymphatic",
  bodyRegion: "microscopic",
  layerNumbers: [10],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Nucleated immune defense cell",
  location: "Bloodstream, lymphatics, and peripheral tissues.",
  description: "Encompasses neutrophils, lymphocytes, monocytes, eosinophils, and basophils coordinating innate/adaptive immunity.",
  structuralComposition: "Diverse nuclear lobes and cytoplasmic granules.",
  biologicalFunction: "Pathogen clearance, phagocytosis, and antibody synthesis.",
  internalAnatomy: "Capable of diapedesis across capillary walls.",
  relevantTissues: ["Immune cells"],
  bloodSupply: null,
  innervation: null,
  modelAssetRef: { proceduralKey: "spleen", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
  provenance: DEFAULT_PROCEDURAL_PROVENANCE,
  referenceIds: ["ross-histology-8", "openstax-ap2e"],
  validationStatus: "peer_reviewed_content_illustrative_mesh",
  subdivisions: [],
  explorationFeatures: {
    atlasSelectable: false,
    has3DSpecimen: true,
    hasCrossSection: false,
    hasMicroscopicHierarchy: false,
  },
};
