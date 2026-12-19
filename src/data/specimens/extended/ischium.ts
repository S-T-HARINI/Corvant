import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const ISCHIUM_SPECIMEN: AnatomicalEntity = {
  id: "ischium",
  canonicalName: "Ischium",
  latinName: "Os ischii",
  synonyms: ["sit bone"],
  system: "skeletal",
  bodyRegion: "pelvis",
  layerNumbers: [8],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Inferoposterior pelvic component",
  location: "Lower posterior aspect of each hip bone.",
  description: "Bears seated body weight through the robust ischial tuberosity and serves as the proximal origin for the hamstrings.",
  structuralComposition: "Dense cortical tuberosity over cancellous bone.",
  biologicalFunction: "Seated support and hamstring muscle origin.",
  internalAnatomy: "Ischial spine, ischial tuberosity, ramus.",
  relevantTissues: ["Compact bone", "Trabecular bone"],
  bloodSupply: "Internal pudendal and inferior gluteal arteries.",
  innervation: "Sciatic and pudendal nerve proximity.",
  modelAssetRef: { proceduralKey: "pelvis", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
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
