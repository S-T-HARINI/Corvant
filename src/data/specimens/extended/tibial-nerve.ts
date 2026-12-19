import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const TIBIAL_NERVE_SPECIMEN: AnatomicalEntity = {
  id: "tibial-nerve",
  canonicalName: "Tibial Nerve",
  latinName: "Nervus tibialis",
  synonyms: ["posterior leg nerve"],
  system: "nervous",
  bodyRegion: "lower_limb",
  layerNumbers: [6],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Mixed peripheral nerve (L4\u2013S3)",
  location: "Larger medial division of sciatic nerve descending deep posterior leg through tarsal tunnel.",
  description: "Powers ankle plantarflexion (gastrocnemius, soleus) and intrinsic plantar foot muscles.",
  structuralComposition: "Terminates as medial and lateral plantar nerves.",
  biologicalFunction: "Walking push-off and plantar sensation.",
  internalAnatomy: "Passes behind medial malleolus.",
  relevantTissues: ["Peripheral myelinated axons"],
  bloodSupply: "Posterior tibial artery.",
  innervation: "L4\u2013S3 spinal roots.",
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
