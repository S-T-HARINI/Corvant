import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const MEDIAN_NERVE_SPECIMEN: AnatomicalEntity = {
  id: "median-nerve",
  canonicalName: "Median Nerve",
  latinName: "Nervus medianus",
  synonyms: ["carpal tunnel nerve"],
  system: "nervous",
  bodyRegion: "upper_limb",
  layerNumbers: [6],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Mixed peripheral nerve (C5\u2013T1)",
  location: "Medial arm, cubital fossa, central forearm, traversing carpal tunnel into hand.",
  description: "Innervates most anterior forearm flexors and lateral thumb muscles; sensory to palmar thumb, index, middle, and radial ring finger.",
  structuralComposition: "Formed by medial and lateral cords of brachial plexus.",
  biologicalFunction: "Precision pinch grip and palmar sensory feedback.",
  internalAnatomy: "Travels beneath flexor retinaculum inside carpal tunnel.",
  relevantTissues: ["Peripheral myelinated axons"],
  bloodSupply: "Median artery / vasa nervorum.",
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
