import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const SACRUM_SPECIMEN: AnatomicalEntity = {
  id: "sacrum",
  canonicalName: "Sacrum",
  latinName: "Os sacrum",
  synonyms: ["sacral bone"],
  system: "skeletal",
  bodyRegion: "pelvis",
  layerNumbers: [8],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Irregular triangular fused bone (axial skeleton)",
  location: "Posterior pelvic wall between the paired iliac bones, inferior to L5.",
  description: "Five fused sacral vertebrae forming a keystone wedge transferring spinal loads into the pelvic ring.",
  structuralComposition: "Cancellous interior rich in red marrow encased by thin cortical plates.",
  biologicalFunction: "Bipedal axial load transmission and protection of cauda equina roots.",
  internalAnatomy: "Promontory, anterior/posterior sacral foramina, sacral canal, auricular surfaces.",
  relevantTissues: ["Compact bone", "Trabecular bone", "Red bone marrow"],
  bloodSupply: "Median and lateral sacral arteries.",
  innervation: "Sacral spinal nerves (S1\u2013S5).",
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
