import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const TENDON_ACHILLES_SPECIMEN: AnatomicalEntity = {
  id: "tendon-achilles",
  canonicalName: "Calcaneal (Achilles) Tendon",
  latinName: "Tendo calcaneus",
  synonyms: ["achilles tendon"],
  system: "muscular",
  bodyRegion: "lower_limb",
  layerNumbers: [4, 9],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Largest dense regular tendon",
  location: "Posterior lower leg uniting gastrocnemius and soleus to calcaneal tuberosity.",
  description: "Stores and releases elastic strain energy during walking, running, and jumping \u2014 withstanding peak loads exceeding 8\u00d7 body weight.",
  structuralComposition: "Parallel crimped Type I collagen bundles driven by tenocytes.",
  biologicalFunction: "Force transmission and elastic energy recoil.",
  internalAnatomy: "Twists ~90\u00b0 descending to posterior heel.",
  relevantTissues: ["Dense regular collagenous connective tissue"],
  bloodSupply: "Posterior tibial & fibular branches (hypovascular mid-zone).",
  innervation: "Sural and tibial nerve proprioceptors.",
  modelAssetRef: { proceduralKey: "biceps-brachii", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
  provenance: DEFAULT_PROCEDURAL_PROVENANCE,
  referenceIds: ["ta2-fipat", "neumann-3"],
  validationStatus: "peer_reviewed_content_illustrative_mesh",
  subdivisions: [],
  explorationFeatures: {
    atlasSelectable: false,
    has3DSpecimen: true,
    hasCrossSection: false,
    hasMicroscopicHierarchy: false,
  },
};
