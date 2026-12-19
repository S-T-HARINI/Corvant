import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const MASSETER_SPECIMEN: AnatomicalEntity = {
  id: "masseter",
  canonicalName: "Masseter",
  latinName: "Musculus masseter",
  synonyms: ["jaw muscle"],
  system: "muscular",
  bodyRegion: "head_neck",
  layerNumbers: [4],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Powerful masticatory muscle",
  location: "Spans from zygomatic arch down to lateral mandibular angle/ramus.",
  description: "Generates the highest biting force per unit area among human skeletal muscles.",
  structuralComposition: "Superficial and deep pennate layers.",
  biologicalFunction: "Mandibular elevation (jaw closing).",
  internalAnatomy: "Dense internal tendinous septa.",
  relevantTissues: ["Skeletal muscle"],
  bloodSupply: "Masseteric artery (maxillary).",
  innervation: "Mandibular nerve (CN V3).",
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
