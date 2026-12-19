import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const TRICEPS_BRACHII_SPECIMEN: AnatomicalEntity = {
  id: "triceps-brachii",
  canonicalName: "Triceps Brachii",
  latinName: "Musculus triceps brachii",
  synonyms: ["tricep", "triceps"],
  system: "muscular",
  bodyRegion: "upper_limb",
  layerNumbers: [4],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Three-headed skeletal muscle",
  location: "Posterior compartment of the upper arm.",
  description: "Primary antagonist to biceps brachii; long, lateral, and medial heads converge on the olecranon of the ulna.",
  structuralComposition: "Striated parallel/pennate fibers inserting via broad posterior aponeurotic tendon.",
  biologicalFunction: "Powerful elbow extension and shoulder stabilization.",
  internalAnatomy: "Long head (infraglenoid tubercle), lateral head, medial head.",
  relevantTissues: ["Skeletal muscle", "Dense regular tendon"],
  bloodSupply: "Profunda brachii artery.",
  innervation: "Radial nerve (C6\u2013C8).",
  modelAssetRef: { proceduralKey: "biceps-brachii", defaultCameraPosition: [0.22, 0.08, 0.62], defaultTarget: [0, 0, 0] },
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
