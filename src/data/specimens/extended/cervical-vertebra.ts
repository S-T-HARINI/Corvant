import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const CERVICAL_VERTEBRA_SPECIMEN: AnatomicalEntity = {
  id: "cervical-vertebra",
  canonicalName: "Typical Cervical Vertebra",
  latinName: "Vertebra cervicalis",
  synonyms: ["c3-c6 vertebra"],
  system: "skeletal",
  bodyRegion: "head_neck",
  layerNumbers: [8],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Irregular axial vertebra",
  location: "Mid-neck C3\u2013C6.",
  description: "Distinguished by transverse foramina transmitting vertebral arteries and small oval bodies.",
  structuralComposition: "Bifid spinous process and large triangular canal.",
  biologicalFunction: "Cervical mobility and vertebral artery protection.",
  internalAnatomy: "Uncinate processes form uncovertebral joints.",
  relevantTissues: ["Compact & trabecular bone"],
  bloodSupply: "Vertebral artery branches.",
  innervation: "Cervical dorsal rami.",
  modelAssetRef: { proceduralKey: "vertebra", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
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
