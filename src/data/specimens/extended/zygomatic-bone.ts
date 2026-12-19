import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const ZYGOMATIC_BONE_SPECIMEN: AnatomicalEntity = {
  id: "zygomatic-bone",
  canonicalName: "Zygomatic Bone",
  latinName: "Os zygomaticum",
  synonyms: ["cheekbone", "malar bone"],
  system: "skeletal",
  bodyRegion: "head_neck",
  layerNumbers: [8],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Paired irregular facial bone",
  location: "Prominence of cheek and lateral orbital rim.",
  description: "Forms the zygomatic arch anchoring the masseter muscle.",
  structuralComposition: "Dense cortical prominence.",
  biologicalFunction: "Midface contour and orbital protection.",
  internalAnatomy: "Temporal, frontal, and maxillary processes.",
  relevantTissues: ["Compact bone"],
  bloodSupply: "Maxillary and facial artery branches.",
  innervation: "Zygomaticotemporal/facial (CN V2).",
  modelAssetRef: { proceduralKey: "skull", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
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
