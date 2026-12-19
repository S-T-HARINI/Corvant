import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const BICEPS_FEMORIS_SPECIMEN: AnatomicalEntity = {
  id: "biceps-femoris",
  canonicalName: "Biceps Femoris",
  latinName: "Musculus biceps femoris",
  synonyms: ["lateral hamstring"],
  system: "muscular",
  bodyRegion: "lower_limb",
  layerNumbers: [4],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Two-headed hamstring muscle",
  location: "Posterolateral thigh inserting onto the fibular head.",
  description: "Lateral component of the hamstring triad extending the hip and flexing/externally rotating the knee.",
  structuralComposition: "Long head (ischial tuberosity) and short head (linea aspera).",
  biologicalFunction: "Knee flexion and hip extension during deceleration.",
  internalAnatomy: "Shared distal tendon wrapping lateral knee.",
  relevantTissues: ["Skeletal muscle", "Tendon"],
  bloodSupply: "Perforating branches of profunda femoris.",
  innervation: "Tibial (long head) & common fibular (short head) divisions of sciatic.",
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
