import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const TMJ_JOINT_SPECIMEN: AnatomicalEntity = {
  id: "tmj-joint",
  canonicalName: "Temporomandibular Joint (TMJ)",
  latinName: "Articulatio temporomandibularis",
  synonyms: ["jaw joint", "tmj"],
  system: "skeletal",
  bodyRegion: "head_neck",
  layerNumbers: [9],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Modified synovial hinge-gliding joint",
  location: "Articulation between mandibular condyle and temporal mandibular fossa.",
  description: "Combines initial hinge rotation with anterior translation separated by a biconcave fibrocartilage articular disc.",
  structuralComposition: "Dual upper and lower synovial compartments.",
  biologicalFunction: "Speech, mastication, and jaw excursion.",
  internalAnatomy: "Articular disc, lateral ligament, joint capsule.",
  relevantTissues: ["Fibrocartilage", "Synovial membrane"],
  bloodSupply: "Superficial temporal and maxillary arteries.",
  innervation: "Auriculotemporal branch of CN V3.",
  modelAssetRef: { proceduralKey: "skull", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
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
