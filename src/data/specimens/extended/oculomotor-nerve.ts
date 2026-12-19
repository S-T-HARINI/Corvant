import type { AnatomicalEntity } from "@/types/anatomy";
import { DEFAULT_PROCEDURAL_PROVENANCE } from "@/lib/assets/asset-registry";

export const OCULOMOTOR_NERVE_SPECIMEN: AnatomicalEntity = {
  id: "oculomotor-nerve",
  canonicalName: "Oculomotor Nerve (CN III)",
  latinName: "Nervus oculomotorius",
  synonyms: ["cranial nerve iii"],
  system: "nervous",
  bodyRegion: "head_neck",
  layerNumbers: [6],
  parentStructureId: null,
  childStructureIds: [],
  classification: "Motor & parasympathetic cranial nerve",
  location: "Midbrain exiting via superior orbital fissure.",
  description: "Controls four extraocular muscles, eyelid elevation, and pupillary constriction.",
  structuralComposition: "Somatic motor and Edinger-Westphal parasympathetic fibers.",
  biologicalFunction: "Eye tracking and pupillary light reflex.",
  internalAnatomy: "Travels in lateral wall of cavernous sinus.",
  relevantTissues: ["Mixed motor/autonomic axons"],
  bloodSupply: "Posterior cerebral perforators.",
  innervation: "Midbrain oculomotor nucleus.",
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
