import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const SEMITENDINOSUS_SPECIMEN: AnatomicalEntity = {
  id: "semitendinosus",
  canonicalName: "Semitendinosus",
  latinName: "Musculus semitendinosus",
  synonyms: ["medial hamstring"],
  system: "muscular",
  bodyRegion: "lower_limb",
  layerNumbers: [4],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Fusiform medial hamstring muscle",
  location: "Posteromedial thigh descending to the pes anserinus on the medial tibia.",
  description: "Characterized by an exceptionally long distal cord-like tendon serving knee flexion and medial rotation.",
  structuralComposition: "Fleshy upper belly transitioning to elongated medial tendon.",
  biologicalFunction: "Hip extension and medial knee rotation.",
  internalAnatomy: "Pes anserinus distal attachment.",
  relevantTissues: ["Skeletal muscle", "Long tendon"],
  bloodSupply: "Profunda femoris perforators.",
  innervation: "Tibial division of sciatic nerve.",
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
