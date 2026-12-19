import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const BRACHIORADIALIS_SPECIMEN: AnatomicalEntity = {
  id: "brachioradialis",
  canonicalName: "Brachioradialis",
  latinName: "Musculus brachioradialis",
  synonyms: ["forearm flexor"],
  system: "muscular",
  bodyRegion: "upper_limb",
  layerNumbers: [4],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Fusiform forearm skeletal muscle",
  location: "Lateral superficial forearm spanning from distal humerus to radial styloid.",
  description: "Acts maximally as an elbow flexor when the forearm is in neutral mid-pronation.",
  structuralComposition: "Proximal fleshy belly tapering into long distal tendon.",
  biologicalFunction: "Elbow flexion and mid-position forearm stability.",
  internalAnatomy: "Single superficial ridge belly.",
  relevantTissues: ["Skeletal muscle", "Tendon"],
  bloodSupply: "Radial recurrent artery.",
  innervation: "Radial nerve (C5\u2013C6).",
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
