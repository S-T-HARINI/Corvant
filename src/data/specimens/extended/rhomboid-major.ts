import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const RHOMBOID_MAJOR_SPECIMEN: AnatomicalEntity = {
  id: "rhomboid-major",
  canonicalName: "Rhomboid Major",
  latinName: "Musculus rhomboideus major",
  synonyms: ["retractor muscle"],
  system: "muscular",
  bodyRegion: "back",
  layerNumbers: [4],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Rhomboidal upper-back muscle",
  location: "T2\u2013T5 spinous processes to medial border of scapula.",
  description: "Retracts and downwardly rotates scapula, keeping it anchored against the rib cage.",
  structuralComposition: "Parallel oblique sheet deep to trapezius.",
  biologicalFunction: "Postural scapular retraction.",
  internalAnatomy: "Forms medial scapular stabilizer pair with rhomboid minor.",
  relevantTissues: ["Skeletal muscle"],
  bloodSupply: "Dorsal scapular artery.",
  innervation: "Dorsal scapular nerve (C4\u2013C5).",
  modelAssetRef: { proceduralKey: "quadriceps", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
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
