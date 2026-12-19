import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const ACCESSORY_NERVE_SPECIMEN: AnatomicalEntity = {
  id: "accessory-nerve",
  canonicalName: "Spinal Accessory Nerve (CN XI)",
  latinName: "Nervus accessorius",
  synonyms: ["cranial nerve xi"],
  system: "nervous",
  bodyRegion: "head_neck",
  layerNumbers: [6],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Pure motor cranial nerve",
  location: "Upper cervical cord (C1\u2013C5) exiting jugular foramen to SCM & trapezius.",
  description: "Drives head rotation and shoulder shrugging.",
  structuralComposition: "Ascends through foramen magnum before exiting skull.",
  biologicalFunction: "SCM and trapezius motor innervation.",
  internalAnatomy: "Crosses posterior triangle of neck superficially.",
  relevantTissues: ["Myelinated somatic motor axons"],
  bloodSupply: "Occipital and vertebral branches.",
  innervation: "Spinal accessory nucleus.",
  modelAssetRef: { proceduralKey: "neuron", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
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
