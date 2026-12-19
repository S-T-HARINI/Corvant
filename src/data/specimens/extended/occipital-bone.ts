import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const OCCIPITAL_BONE_SPECIMEN: AnatomicalEntity = {
  id: "occipital-bone",
  canonicalName: "Occipital Bone",
  latinName: "Os occipitale",
  synonyms: ["back skull bone"],
  system: "skeletal",
  bodyRegion: "head_neck",
  layerNumbers: [8],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Flat curved cranial base bone",
  location: "Posterior inferior neurocranium.",
  description: "Surrounds the foramen magnum transmitting the brainstem/spinal cord and articulates with C1 via paired occipital condyles.",
  structuralComposition: "Thickened external occipital protuberance and internal cruciform eminence.",
  biologicalFunction: "Protects occipital lobes and cerebellum; anchors nuchal muscles.",
  internalAnatomy: "Foramen magnum, occipital condyles, hypoglossal canals.",
  relevantTissues: ["Compact bone", "Diplo\u00eb"],
  bloodSupply: "Occipital and vertebral arteries.",
  innervation: "Greater occipital nerve (C2).",
  modelAssetRef: { proceduralKey: "skull", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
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
