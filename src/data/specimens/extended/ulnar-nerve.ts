import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const ULNAR_NERVE_SPECIMEN: AnatomicalEntity = {
  id: "ulnar-nerve",
  canonicalName: "Ulnar Nerve",
  latinName: "Nervus ulnaris",
  synonyms: ["funny bone nerve"],
  system: "nervous",
  bodyRegion: "upper_limb",
  layerNumbers: [6],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Mixed peripheral nerve (C8\u2013T1)",
  location: "Medial arm behind medial epicondyle, medial forearm, Guyon's canal into hand.",
  description: "Motor supply to most intrinsic hand muscles controlling fine finger abduction/adduction and ulnar wrist flexion.",
  structuralComposition: "Unprotected superficially behind medial epicondyle.",
  biologicalFunction: "Fine intrinsic hand dexterity and medial hand sensation.",
  internalAnatomy: "Deep motor and superficial sensory branches.",
  relevantTissues: ["Peripheral myelinated axons"],
  bloodSupply: "Ulnar collateral and ulnar arteries.",
  innervation: "C8\u2013T1 spinal roots.",
  modelAssetRef: { proceduralKey: "neuron", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
  provenance: DEFAULT_PROCEDURAL_PROVENANCE,
  referenceIds: ["ta2-fipat", "grays-42"],
  validationStatus: "peer_reviewed_content_illustrative_mesh",
  subdivisions: [],
  explorationFeatures: {
    atlasSelectable: false,
    has3DSpecimen: true,
    hasCrossSection: false,
    hasMicroscopicHierarchy: false,
  },
};
