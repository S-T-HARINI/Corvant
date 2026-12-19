import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const GRACILIS_SPECIMEN: AnatomicalEntity = {
  id: "gracilis",
  canonicalName: "Gracilis",
  latinName: "Musculus gracilis",
  synonyms: ["slender inner thigh"],
  system: "muscular",
  bodyRegion: "lower_limb",
  layerNumbers: [4],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Strap-like medial thigh muscle",
  location: "Superficial medial thigh to pes anserinus.",
  description: "Weakly adducts hip and flexes/medially rotates knee; commonly harvested for ligament grafts.",
  structuralComposition: "Thin ribbon-like belly.",
  biologicalFunction: "Hip adduction and medial knee flexion.",
  internalAnatomy: "Crosses both hip and knee.",
  relevantTissues: ["Skeletal muscle"],
  bloodSupply: "Medial circumflex femoral and obturator arteries.",
  innervation: "Obturator nerve (L2\u2013L3).",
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
