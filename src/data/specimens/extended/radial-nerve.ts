import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const RADIAL_NERVE_SPECIMEN: AnatomicalEntity = {
  id: "radial-nerve",
  canonicalName: "Radial Nerve",
  latinName: "Nervus radialis",
  synonyms: ["posterior arm nerve"],
  system: "nervous",
  bodyRegion: "upper_limb",
  layerNumbers: [6],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Mixed peripheral nerve (C5\u2013T1)",
  location: "Wraps spirally along posterior humerus (radial groove) into lateral forearm.",
  description: "Sole motor nerve for posterior arm (triceps) and forearm wrist/finger extensors.",
  structuralComposition: "Posterior cord continuation splitting into deep PIN and superficial sensory branch.",
  biologicalFunction: "Elbow, wrist, and digit extension.",
  internalAnatomy: "Curves tightly inside radial groove of mid-humerus.",
  relevantTissues: ["Peripheral myelinated axons"],
  bloodSupply: "Profunda brachii artery.",
  innervation: "C5\u2013T1 spinal roots.",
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
