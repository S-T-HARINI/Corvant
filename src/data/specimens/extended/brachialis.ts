import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const BRACHIALIS_SPECIMEN: AnatomicalEntity = {
  id: "brachialis",
  canonicalName: "Brachialis",
  latinName: "Musculus brachialis",
  synonyms: ["deep elbow flexor"],
  system: "muscular",
  bodyRegion: "upper_limb",
  layerNumbers: [4],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Fusiform skeletal muscle",
  location: "Deep anterior distal arm beneath biceps brachii.",
  description: "The workhorse pure flexor of the elbow regardless of forearm pronation or supination.",
  structuralComposition: "Broad origin on anterior humerus converging onto ulnar tuberosity.",
  biologicalFunction: "Elbow flexion in every forearm orientation.",
  internalAnatomy: "Single deep belly crossing solely the elbow.",
  relevantTissues: ["Skeletal muscle", "Tendon"],
  bloodSupply: "Brachial and radial recurrent arteries.",
  innervation: "Musculocutaneous nerve (C5\u2013C6).",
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
