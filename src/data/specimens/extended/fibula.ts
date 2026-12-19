import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const FIBULA_SPECIMEN: AnatomicalEntity = {
  id: "fibula",
  canonicalName: "Fibula",
  latinName: "Fibula",
  synonyms: ["calf bone", "lateral leg bone"],
  system: "skeletal",
  bodyRegion: "lower_limb",
  layerNumbers: [8],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Long slender bone (appendicular skeleton)",
  location: "Posterolateral lower leg parallel to the tibia.",
  description: "Carries minimal axial weight (~10\u201317%) while stabilizing the lateral ankle mortise and anchoring leg muscles.",
  structuralComposition: "Slender cortical strut with expanded proximal head and distal lateral malleolus.",
  biologicalFunction: "Ankle stability and muscular attachment.",
  internalAnatomy: "Apex, head, neck, shaft, lateral malleolus.",
  relevantTissues: ["Compact bone", "Trabecular ends"],
  bloodSupply: "Peroneal (fibular) artery nutrient branch.",
  innervation: "Common and superficial fibular nerves.",
  modelAssetRef: { proceduralKey: "tibia", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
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
