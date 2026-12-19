import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const SARTORIUS_SPECIMEN: AnatomicalEntity = {
  id: "sartorius",
  canonicalName: "Sartorius",
  latinName: "Musculus sartorius",
  synonyms: ["tailor muscle"],
  system: "muscular",
  bodyRegion: "lower_limb",
  layerNumbers: [4],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Strap-like superficial muscle",
  location: "Diagonally crosses anterior thigh from ASIS to medial proximal tibia (pes anserinus).",
  description: "The longest muscle in the human body, uniquely flexing, abducting, and externally rotating the hip while flexing the knee.",
  structuralComposition: "Extremely long parallel muscle fibers optimized for range of motion.",
  biologicalFunction: "Cross-legged posture mechanics.",
  internalAnatomy: "Forms lateral border of femoral triangle.",
  relevantTissues: ["Skeletal muscle"],
  bloodSupply: "Femoral artery muscular branches.",
  innervation: "Femoral nerve (L2\u2013L3).",
  modelAssetRef: { proceduralKey: "biceps-brachii", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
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
